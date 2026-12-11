# Technical & Design Specification (`SPEC.md`) — Temenin

## 1. Architecture Overview & ADRs
- **ADR-001 (Hybrid 3D + 2D Shell)**: Pure `Three.js` scene controller (`src/scene/ThreeTabletopEngine.ts`) mounted on a fixed `z-0` `<canvas>`, decoupled from React 19 UI (`z-10` `TabletopShell`) via Zustand store subscriptions and imperative prop triggers. Avoids `@react-three/fiber` bundle overhead and React reconciler frame jitter.
- **ADR-002 (Zero-Texture Low-Poly `.glb` Pipeline)**: All 3D models (`lounge_table.glb`, `revolver_prop.glb`, `fate_die.glb`, `card_deck.glb`, `lounge_accents.glb`) are authored in Blender (`rust-blender-mcp`) using flat/matte named material slots (`MeshStandardMaterial`) with **zero** raster textures (`< 250 KB` total). Procedural Three.js fallbacks ensure instant boot resilience.
- **ADR-003 (Code-Split Offline-Precached Decks)**: Card datasets (`>= 1,000` bilingual cards) are split by game/category under `src/content/decks/` and precached by Workbox (`vite-plugin-pwa`) for 100% offline play.
- **ADR-004 (Pure Web Audio Procedural SFX)**: `src/audio/sfxEngine.ts` synthesizes tactile UI/card/die/revolver sounds via `AudioContext` oscillators and filtered noise buffers — zero `.mp3`/`.wav` network requests.
- **ADR-005 (Strict Moral Brake & Universal 60/40 Carryover Mixer)**:
  - `deckMixer.ts` enforces default `60%` primary / `40%` carryover (adaptive `40%–60%` carryover window) with Fisher-Yates shuffle and no-repeat tracking.
  - `gunToYourHead.ts` enforces `card.tags.every(t => enabled.has(t))` and `(!card.isInsanity || insanityEnabled)`.

## 2. Core Data Contracts
- `Locale`: `'id' | 'en'`
- `ThemeMode`: `'light' | 'dark'` (`Senja Hangat` / `Senja Malam`)
- `GraphicsTier`: `'full' | 'lite' | '2d'`
- `ConfirmMode`: `'hold' | 'double_tap'`
- `ReadabilityScale`: `'standard' | 'large' | 'xlarge'`
- `CameraPovId`: `'menu' | 'spill' | 'gun' | 'talkative' | 'modal'`
- `PlayerEntry`: `{ id: string; name: string; romanceStatus?: RomanceStatus; familyRole?: FamilyRole }` (max 20)

## 3. Verified Soft Dusk Palette (WCAG 2.1 AA >= 5.2:1, Zero Neon)
- **Senja Hangat (Light)**: Canvas `#F5ECE2`, Surface `#FCF8F2`, Subtle `#EFE3D4`, Text `#2B221D`, Muted `#63554C`, Primary `#A84A35`, Secondary `#35635A`, Warm `#8F5E24`, Danger `#99383F`, Insanity `#6B426E`.
- **Senja Malam (Dark)**: Canvas `#1E1917`, Surface `#29221F`, Subtle `#352C28`, Text `#F2E9DF`, Muted `#BFB1A4`, Primary `#DC937B`, Secondary `#86B5AA`, Warm `#D5A86E`, Danger `#D88488`, Insanity `#BC94C0`.
- **Color-Blind Soft Dusk**: Muted Okabe-Ito (`#2B5C87`, `#9E5322`, `#2B6959`, `#873F68` light; `#82B3D9`, `#D9A16C`, `#7EBBA8`, `#CFA0BE` dark) + unique SVG icons + CSS border patterns.
- **Radii (No Pill)**: `4px` chip · `6px` control · `10px` card · `12px` modal.

## 4. Verification Gates
- `pnpm run verify`: `tsc --noEmit` + `eslint` + `vitest run` (`>= 1,000` unique cards, `100%` ID/EN parity, Moral Brake, Carryover Mixer, no-pill/no-img/no-neon static scan) + `vite build`.
