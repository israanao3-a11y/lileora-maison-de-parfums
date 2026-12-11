# LILÉORA — Maison de Parfums

> *"We don't create perfumes. We create worlds you can wear."*

A luxury Moroccan artistic perfume house digital experience uniting modern Moroccan architectural heritage with contemporary editorial haute parfumerie.

## Architecture Overview

- `src/data/fragrances.ts` — Data-driven configuration for the three signature universes (*The Lost Garden*, *Desert Whisper*, *Midnight in Fez*), including chromatic palettes, bottle specifications, editable pre-launch olfactory note slots, and optional `.glb` 3D model paths.
- `src/data/maison.ts` — Navigation schema, Moroccan Heritage pillars, Art of Perfumery principles, and clearly marked sample Maison coordinates.
- `src/components/three/` — Real-time Three.js / React Three Fiber sculptural crystal flacons (`FlaconMesh.tsx` & `PerfumeScene3D.tsx`) featuring optical glass transmission, liquid volumes, metallic caps, studio Lightformer HDRI reflections, preset inspection angles, lighting moods, and interactive hotspots.
- `src/components/brand/` — Bespoke stylized lilac & Moroccan 8-point geometric medallion (`LileoraMark.tsx`).
- `src/components/design-system/` — Architectural arch frames, zellige hairline separators, luxury buttons, and motion-safe reveal wrappers.
- `src/pages/` — Dedicated pages for Home (7 sections), Our Story, The Collection, individual Fragrance Universes (`/fragrance/:slug`), Moroccan Heritage, The Art of Perfumery, and validated Contact correspondence.
- `src/context/AtelierContext.tsx` — Persistent Discovery Coffret selection drawer (pre-launch preview; no fake payment processing).

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Integrating Production Assets

- **3D `.glb` Models**: Place `.glb` assets in `public/models/` and set `glbModelUrl: '/models/<filename>.glb'` on any entry in `src/data/fragrances.ts`.
- **Finalized Fragrance Notes**: Populate `finalizedNotes: [...]` inside `notesArchitecture` in `src/data/fragrances.ts`.
