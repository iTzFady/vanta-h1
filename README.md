# VANTA H1 — Hear Beyond Limits

VANTA H1 is a cinematic product showcase for a fictional premium audio brand. The project pairs studio renders of an original Blender headphone model with an interactive breakdown of its right earcup, taking visitors from the exterior finish to the components inside.

## Showcase

- **Product presentation** with a full-screen hero, studio-lit renders, and editorial lifestyle imagery.
- **Scroll-driven 3D teardown** with nine earcup layers and chapter controls for the cushion, driver, and electronics.
- **Interactive feature explorer** covering acoustics, fit, materials, and physical controls.
- **ANC audio comparison** using a browser-generated ambient sound to illustrate the on/off states.
- **Responsive layout** with reduced-motion support, keyboard-accessible controls, and image fallbacks when WebGL is unavailable.

## Run locally

Use Node.js 22.12 or later.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

| Command | Output |
| --- | --- |
| `npm run build` | Builds the static production site in `dist/`. |
| `npm run preview` | Serves the production build locally for review. |
| `npm run build:preview` | Generates `VANTA H1 Preview.html`, a standalone file that opens directly in a browser. |

## Stack and assets

The site uses **React** and **Vite**. **Three.js** renders the earcup, **GSAP ScrollTrigger** maps scroll progress to the animation, and the **Web Audio API** powers the ANC comparison.

| Path | Role |
| --- | --- |
| [`src/main.jsx`](src/main.jsx) | Page sections, scroll choreography, feature controls, and ANC demo. |
| [`src/earcup.js`](src/earcup.js) | Lazy-loaded WebGL viewer, lighting, camera framing, and animation playback. |
| [`src/styles.css`](src/styles.css) | Visual system, responsive layouts, and reduced-motion styles. |
| [`public/models/`](public/models/) | Optimized Blender exports with embedded textures. The earcup GLB contains the `EarcupExplode` animation. |
| [`public/media/`](public/media/) | Studio renders, editorial photography, and WebGL fallbacks. |

The assembled headphones and animated earcup are separate GLB files. The hero uses a Blender render, and the 3D viewer loads as visitors approach the teardown section.

## Concept scope

VANTA H1 is a fictional product. The specifications describe the design concept, the ANC demo is illustrative, and the purchase CTA opens a concept dialog.
