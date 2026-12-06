import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles.css";

const base = import.meta.env.BASE_URL;
const asset = (path) =>
  window.__VANTA_PREVIEW_ASSETS__?.[path] ?? `${base}${path}`;
const media = (name) => asset(`media/${name}.webp`);
gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    title: "Cushion & mesh",
    copy: "A leather-wrapped memory-foam cushion surrounds the woven acoustic screen.",
    progress: 0,
  },
  {
    title: "Driver & mount",
    copy: "A fluted diaphragm, copper winding and molded frame make up the 40 mm dynamic driver assembly.",
    progress: 0.53,
  },
  {
    title: "Electronics & housing",
    copy: "The control board and battery fit inside a ribbed housing behind the anodized faceplate.",
    progress: 1,
  },
];

const specs = [
  ["Driver", "40 mm dynamic"],
  ["Connectivity", "Bluetooth · 3.5 mm wired"],
  ["Charging", "USB-C"],
  ["Controls", "Power · Volume + / −"],
  ["Materials", "Matte polymer · Synthetic leather · Aluminum"],
  ["Reference dimensions", "185 × 200 × 85 mm"],
];

const features = [
  {
    name: "Acoustics",
    title: "Depth in every detail.",
    copy: "A 40 mm dynamic driver sits behind a woven acoustic screen. The fluted diaphragm, copper winding and molded frame are all visible in the teardown.",
  },
  {
    name: "Comfort",
    title: "A softer kind of focus.",
    copy: "Leather-wrapped memory foam surrounds the ear, while a cushioned headband and sliding adjusters let you find your fit.",
  },
  {
    name: "Control",
    title: "Right where you reach.",
    copy: "Dedicated power and volume controls sit alongside a discreet status light. USB-C charging and a 3.5 mm input are tucked into the lower edges.",
  },
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="VANTA home">
      VANTA<span>.</span>
    </a>
  );
}

function App() {
  const page = useRef(null);
  const dialog = useRef(null);
  const purchaseButton = useRef(null);

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.to(".hero-image", {
          yPercent: 12,
          rotate: -4,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(".hero-title", {
          yPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.utils.toArray(".section-rule").forEach((line) => {
          gsap.from(line, {
            scaleX: 0,
            transformOrigin: "left",
            duration: 0.7,
            scrollTrigger: { trigger: line, start: "top 92%", once: true },
          });
        });
      },
      page,
    );
    return () => motion.revert();
  }, []);

  return (
    <div ref={page} id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap header-content">
          <Brand />
          <nav aria-label="Main navigation">
            <a href="#top">Products</a>
            <a href="#technology">Technology</a>
            <a href="#story">Story</a>
          </nav>
          <a className="header-cta" href="#purchase">
            Discover VANTA
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-halo" aria-hidden="true" />
          <p className="hero-model-name">
            VANTA H1 <span /> Wireless over-ear
          </p>
          <h1 className="hero-title" id="hero-title">
            HEAR BEYOND
            <br />
            LIMITS<span>.</span>
          </h1>
          <figure className="hero-visual">
            <img
              className="hero-image"
              src={media("cinema-hero")}
              width="1440"
              height="1360"
              fetchPriority="high"
              alt="Obsidian Black VANTA H1 headphones floating in silver studio light"
            />
          </figure>
          <div className="hero-bottom wrap">
            <div className="hero-copy">
              <p>
                Rich detail. Space to focus. Meet the wireless over-ear
                headphones designed to draw you deeper into the sound.
              </p>
              <a className="button button-primary" href="#technology">
                Discover VANTA
              </a>
            </div>
            <a className="scroll-cue" href="#technology">
              <span />
              Scroll to explore
            </a>
            <span className="hero-finish">H1 / Obsidian Black</span>
          </div>
        </section>

        <Construction />
        <FeatureShowcase />
        <NoiseDemo />

        <section
          className="spec-section wrap"
          id="specifications"
          aria-labelledby="spec-title"
        >
          <div className="section-rule" />
          <div className="spec-grid">
            <div>
              <p className="eyebrow">VANTA H1 reference</p>
              <h2 id="spec-title">
                The essentials<span>.</span>
              </h2>
              <div className="driver-mark">
                <strong>40</strong>
                <span>
                  mm
                  <br />
                  dynamic driver
                </span>
              </div>
            </div>
            <dl className="spec-list">
              {specs.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="story" id="story" aria-labelledby="story-title">
          <img
            src={asset("media/cinema-life.jpg")}
            width="1500"
            height="844"
            alt="A listener in a charcoal coat wears VANTA headphones in a concrete corridor"
            loading="lazy"
            decoding="async"
          />
          <div className="wrap story-copy">
            <p className="eyebrow">The VANTA story</p>
            <h2 id="story-title">
              A space
              <br />
              of your own<span>.</span>
            </h2>
            <p>
              VANTA is a study in how quiet can feel. Less visual noise, tactile
              details, and sound that gives you room to listen.
            </p>
          </div>
        </section>

        <section
          className="purchase"
          id="purchase"
          aria-labelledby="purchase-title"
        >
          <div className="wrap purchase-inner">
            <div>
              <p className="eyebrow">VANTA H1 · Obsidian Black</p>
              <h2 id="purchase-title">
                Make it
                <br />
                your sound<span>.</span>
              </h2>
              <button
                ref={purchaseButton}
                type="button"
                className="button button-primary"
                onClick={() => dialog.current.showModal()}
              >
                Purchase VANTA
              </button>
            </div>
            <img
              className="purchase-image"
              src={media("cinema-purchase")}
              width="1380"
              height="1250"
              alt="VANTA H1 headphones with illuminated metal trim and black leather cushions"
              loading="lazy"
              decoding="async"
            />
          </div>
        </section>

        <dialog
          className="purchase-dialog"
          ref={dialog}
          onClose={() => purchaseButton.current.focus()}
          aria-labelledby="purchase-dialog-title"
        >
          <h2 id="purchase-dialog-title">VANTA H1</h2>
          <p>
            VANTA is a fictional audio brand, and H1 is a design concept. Orders
            are currently unavailable.
          </p>
          <form method="dialog">
            <button className="button button-primary">Close</button>
          </form>
        </dialog>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-content">
          <Brand />
          <p>VANTA H1 · An audio design concept</p>
          <a className="text-link" href="#top">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}

function FeatureShowcase() {
  const [feature, setFeature] = useState(0);
  return (
    <section className="finish wrap" aria-labelledby="finish-title">
      <div className="section-rule" />
      <div className="finish-grid">
        <figure className="detail-visual" data-feature={feature}>
          <img
            src={media("cinema-detail")}
            width="1040"
            height="900"
            loading="lazy"
            decoding="async"
            alt="Studio close-up of the VANTA H1 earcups and physical controls"
          />
          <span className="feature-marker" aria-hidden="true" />
        </figure>
        <div className="feature-copy">
          <p className="eyebrow">Designed to be felt</p>
          <h2 id="finish-title">
            Intent in
            <br />
            every detail<span>.</span>
          </h2>
          <div
            className="feature-controls"
            role="group"
            aria-label="Explore product features"
          >
            {features.map((item, index) => (
              <button
                type="button"
                key={item.name}
                aria-pressed={feature === index}
                onClick={() => setFeature(index)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="feature-description" aria-live="polite">
            <h3>{features[feature].title}</h3>
            <p>{features[feature].copy}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function NoiseDemo() {
  const [mode, setMode] = useState("off");
  const [playing, setPlaying] = useState(false);
  const [message, setMessage] = useState("");
  const audio = useRef(null);

  useEffect(
    () => () => {
      if (audio.current) {
        audio.current.source.stop();
        audio.current.context.close();
      }
    },
    [],
  );

  function changeMode(next) {
    setMode(next);
    if (!audio.current) return;
    const { context, filter, volume } = audio.current;
    filter.frequency.setTargetAtTime(
      next === "on" ? 390 : 1600,
      context.currentTime,
      0.12,
    );
    volume.gain.setTargetAtTime(
      next === "on" ? 0.045 : 0.17,
      context.currentTime,
      0.12,
    );
  }

  async function toggle() {
    try {
      if (playing && audio.current) {
        await audio.current.context.suspend();
        setPlaying(false);
        return;
      }
      if (!audio.current) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) throw new Error("Web Audio unavailable");
        const context = new Audio();
        const buffer = context.createBuffer(
          1,
          context.sampleRate * 2,
          context.sampleRate,
        );
        const samples = buffer.getChannelData(0);
        let sample = 0;
        for (let index = 0; index < samples.length; index++) {
          sample = 0.89 * sample + 0.11 * (Math.random() * 2 - 1);
          samples[index] = sample;
        }
        const source = context.createBufferSource();
        const filter = context.createBiquadFilter();
        const volume = context.createGain();
        source.buffer = buffer;
        source.loop = true;
        filter.type = "lowpass";
        filter.frequency.value = mode === "on" ? 390 : 1600;
        volume.gain.value = mode === "on" ? 0.045 : 0.17;
        source.connect(filter).connect(volume).connect(context.destination);
        source.start();
        audio.current = { context, source, filter, volume };
      }
      await audio.current.context.resume();
      setMessage("");
      setPlaying(true);
    } catch {
      setMessage("Audio playback is unavailable in this browser.");
    }
  }

  return (
    <section className="noise" aria-labelledby="noise-title">
      <div className="wrap noise-grid">
        <div>
          <p className="eyebrow">Noise cancellation</p>
          <h2 id="noise-title">
            Turn down
            <br />
            the world<span>.</span>
          </h2>
          <p className="noise-copy">
            Compare ambient sound with noise cancellation on and off. This is an
            illustrative audio simulation.
          </p>
        </div>
        <div className="noise-demo">
          <div
            className="noise-wave"
            data-mode={mode}
            data-playing={playing}
            aria-hidden="true"
          >
            {Array.from({ length: 43 }, (_, index) => (
              <i
                key={index}
                style={{
                  "--bar": `${16 + ((index * 31) % 74)}%`,
                  "--delay": `${index * -0.043}s`,
                }}
              />
            ))}
          </div>
          <div className="noise-actions">
            <div
              className="noise-modes"
              role="group"
              aria-label="Noise cancellation simulation"
            >
              <button
                type="button"
                aria-pressed={mode === "off"}
                onClick={() => changeMode("off")}
              >
                ANC off
              </button>
              <button
                type="button"
                aria-pressed={mode === "on"}
                onClick={() => changeMode("on")}
              >
                ANC on
              </button>
            </div>
            <button
              type="button"
              className="button button-outline"
              onClick={toggle}
            >
              {playing ? "Pause demo" : "Play sound demo"}
            </button>
          </div>
          {message && <p role="status">{message}</p>}
        </div>
      </div>
    </section>
  );
}

function Construction() {
  const section = useRef(null);
  const viewport = useRef(null);
  const canvas = useRef(null);
  const viewer = useRef(null);
  const scrollTrack = useRef(null);
  const progress = useRef(0);
  const trigger = useRef(null);
  const [chapter, setChapter] = useState(0);
  const [isReady, setReady] = useState(false);

  function update(value) {
    progress.current = value;
    viewer.current?.render(value);
    viewport.current?.style.setProperty("--progress", value.toFixed(3));
    setChapter((previous) => {
      const next = value < 0.26 ? 0 : value < 0.76 ? 1 : 2;
      return next === previous ? previous : next;
    });
  }

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const track = scrollTrack.current;
      trigger.current = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: () =>
          `+=${Math.max(1, track.offsetHeight - track.firstElementChild.offsetHeight)}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => update(self.progress),
        onRefresh: (self) => update(self.progress),
      });
      return () => {
        trigger.current?.kill();
        trigger.current = null;
      };
    });
    return () => motion.revert();
  }, []);

  useEffect(() => {
    let disposed = false;
    let instance;
    const abort = new AbortController();

    async function load() {
      try {
        const { loadEarcup } = await import("./earcup.js");
        if (disposed) return;
        instance = await loadEarcup(
          canvas.current,
          asset("models/vanta-h1-earcup.glb"),
          abort.signal,
          () => {
            if (!disposed) setReady(false);
          },
        );
        if (disposed) {
          instance.dispose();
          return;
        }
        viewer.current = instance;
        instance.render(progress.current);
        setReady(true);
      } catch {
        // The matching product renders remain available when WebGL or the model is unavailable.
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        load();
      },
      { rootMargin: "350px" },
    );
    observer.observe(section.current);
    return () => {
      disposed = true;
      abort.abort();
      observer.disconnect();
      viewer.current = null;
      instance?.dispose();
    };
  }, []);

  function goTo(index) {
    const value = chapters[index].progress;
    const current = trigger.current;
    if (!current) {
      update(value);
      return;
    }
    const y = current.start + (current.end - current.start) * value;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  return (
    <section
      className="construction"
      id="technology"
      ref={section}
      aria-labelledby="build-title"
    >
      <div className="wrap build-intro">
        <div className="section-rule" />
        <p className="eyebrow">Inside the earcup</p>
        <div className="build-heading">
          <h2 id="build-title">
            Every layer.
            <br />A purpose<span>.</span>
          </h2>
          <p>
            Scroll through the right earcup, from the cushion against your ear
            to the electronics under the shell.
          </p>
        </div>
      </div>
      <div className="scroll-track" ref={scrollTrack}>
        <div className="sticky-build wrap">
          <div className="viewer" ref={viewport} data-ready={isReady}>
            <div className="viewer-grid" aria-hidden="true" />
            <div className="viewer-label">
              <span />
              Right earcup assembly
            </div>
            <img
              className="viewer-fallback fallback-closed"
              src={media("earcup-assembled")}
              alt=""
              width="1410"
              height="820"
              loading="lazy"
              decoding="async"
            />
            <img
              className="viewer-fallback fallback-open"
              src={media("earcup-exploded")}
              alt=""
              width="1410"
              height="820"
              loading="lazy"
              decoding="async"
            />
            <canvas ref={canvas} aria-hidden="true" />
            <div className="viewer-meter" aria-hidden="true">
              <span />
            </div>
          </div>
          <div className="chapter-area">
            <div className="chapter-copy" aria-live="polite">
              <h3>{chapters[chapter].title}</h3>
              <p>{chapters[chapter].copy}</p>
            </div>
            <div
              className="chapter-controls"
              role="group"
              aria-label="Earcup layers"
            >
              {chapters.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-pressed={chapter === index}
                  onClick={() => goTo(index)}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

createRoot(document.getElementById("root")).render(<App />);
