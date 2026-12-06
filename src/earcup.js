import {
  ACESFilmicToneMapping,
  AmbientLight,
  AnimationMixer,
  Box3,
  DirectionalLight,
  LoopOnce,
  MathUtils,
  OrthographicCamera,
  PMREMGenerator,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const viewDirection = new Vector3(-4.9, 7.9, 15).normalize();

export async function loadEarcup(canvas, url, signal, onContextLost) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.01, 10);
  let model;
  let environment;
  let mixer;
  let resizeObserver;
  let progress = 0;
  let queued = 0;
  let lost = false;

  function contextLost(event) {
    event.preventDefault();
    lost = true;
    onContextLost();
  }

  function dispose() {
    cancelAnimationFrame(queued);
    resizeObserver?.disconnect();
    canvas.removeEventListener("webglcontextlost", contextLost);
    const disposables = new Set();
    scene.traverse((object) => {
      if (!object.isMesh) return;
      disposables.add(object.geometry);
      for (const material of [].concat(object.material)) {
        disposables.add(material);
        for (const value of Object.values(material)) {
          if (value?.isTexture) disposables.add(value);
        }
      }
    });
    for (const value of disposables) value.dispose();
    if (model) mixer?.uncacheRoot(model);
    environment?.dispose();
    renderer.dispose();
  }

  canvas.addEventListener("webglcontextlost", contextLost);
  try {
    const response = await fetch(url, { signal });
    if (!response.ok)
      throw new Error(`Earcup model request failed (${response.status})`);
    const payload = await response.arrayBuffer();
    signal.throwIfAborted();
    const gltf = await new GLTFLoader().parseAsync(payload, "");
    model = gltf.scene;
    scene.add(model);
    signal.throwIfAborted();
    const clip = gltf.animations.find(
      (animation) => animation.name === "EarcupExplode",
    );
    if (!clip) throw new Error("The earcup animation is unavailable");

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;

    const room = new RoomEnvironment();
    const pmrem = new PMREMGenerator(renderer);
    try {
      environment = pmrem.fromScene(room, 0.05);
      scene.environment = environment.texture;
      scene.environmentIntensity = 0.49;
    } finally {
      room.dispose();
      pmrem.dispose();
    }
    const key = new DirectionalLight(0xf0f4ff, 2.85);
    key.position.set(-1, 2, 2);
    const rim = new DirectionalLight(0xc6d5ff, 2.7);
    rim.position.set(2, 1.4, -1);
    scene.add(key, rim, new AmbientLight(0xedefef, 0.14));

    mixer = new AnimationMixer(model);
    const action = mixer.clipAction(clip);
    action.setLoop(LoopOnce, 1);
    action.clampWhenFinished = true;
    action.play();
    action.paused = true;

    function draw() {
      queued = 0;
      if (lost) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      action.time = progress * clip.duration;
      mixer.update(0);
      model.updateWorldMatrix(true, true);
      const bounds = new Box3().setFromObject(model);
      const center = bounds.getCenter(new Vector3());
      camera.position.copy(center).addScaledVector(viewDirection, 1);
      camera.lookAt(center);
      camera.updateMatrixWorld();

      let extentX = 0;
      let extentY = 0;
      for (const x of [bounds.min.x, bounds.max.x]) {
        for (const y of [bounds.min.y, bounds.max.y]) {
          for (const z of [bounds.min.z, bounds.max.z]) {
            const point = new Vector3(x, y, z).applyMatrix4(
              camera.matrixWorldInverse,
            );
            extentX = Math.max(extentX, Math.abs(point.x));
            extentY = Math.max(extentY, Math.abs(point.y));
          }
        }
      }
      const ratio = width / height;
      const halfHeight = Math.max(extentY, extentX / ratio) * 1.18;
      camera.left = -halfHeight * ratio;
      camera.right = halfHeight * ratio;
      camera.top = halfHeight;
      camera.bottom = -halfHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    }

    function schedule() {
      if (!queued) queued = requestAnimationFrame(draw);
    }
    resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(canvas);
    draw();

    return {
      render(value) {
        progress = MathUtils.clamp(value, 0, 1);
        schedule();
      },
      dispose,
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
