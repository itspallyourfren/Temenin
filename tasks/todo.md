# Temenin — Atomic Task Checklist

## Phase 0: Setup & Governance
- [x] Initialize git on `development` branch & configure `.githooks/pre-push`
- [x] Inject contextual skills into `.agents/skills/`
- [ ] Write `GEMINI.md`, `AGENTS.md`, `PRD.md`, `SPEC.md`, `CONTRIBUTING.md`, `LICENSE`, `.gitignore`
- [ ] Write `.github/workflows/ci.yml` & `.github/workflows/deploy.yml`
- [ ] Bootstrap Vite + React 19 + TS + Tailwind v4 + Three.js + Zustand + PWA + Vitest via `pnpm`
- [ ] Create public GitHub repo `itspallyourfren/Temenin` and push ONLY `development`

## Phase 1: Design System, 3D Dusk Engine, Audio & Core Shell
- [ ] `tokens.css` & `animations.css` (Soft Dusk, Color-Blind, Readability, Zero-Pill, Low Motion)
- [ ] `useAppStore.ts` & `sfxEngine.ts` (Web Audio API)
- [ ] `ThreeTabletopEngine.ts` (5 Camera POVs, 3-Tier Graphics, Procedural Fallbacks)
- [ ] `TabletopShell.tsx`, `HoldConfirmButton.tsx`, `PaginatedRosterSetup.tsx`, `ModalFrame.tsx`
- [ ] `MainMenuScreen.tsx`, `SettingsModal.tsx` (18+ Insanity Gate), `CreditsModal.tsx`, `id.ts`/`en.ts`

## Phase 2: Blender MCP 3D Hero Assets
- [ ] Model & export `lounge_table.glb`, `revolver_prop.glb`, `fate_die.glb`, `card_deck.glb`, `lounge_accents.glb`
- [ ] Verify `< 250 KB` total & zero embedded raster textures

## Phase 3: Spill or Thrill
- [ ] `deckMixer.ts` & `spillOrThrill.ts` + Vitest tests
- [ ] 340+ bilingual cards (`default`, `sparks`, `extreme`, `insanity`)
- [ ] UI + House Rules + 3D D20 & Horizontal Card Spin

## Phase 4: Gun to Your Head
- [ ] `gunToYourHead.ts` + Vitest tests (Moral Brake, Escalation, Gun Survivor, Sequential Vote)
- [ ] 350+ bilingual dilemmas (`friends`, `couples`, `politics`, `extreme`, `gooey`, `freaky`, `insanity`)
- [ ] UI + Center Deck 2-Click + 3D Revolver Elimination

## Phase 5: Talkative
- [ ] `talkative.ts` + Vitest tests (6 modes, Group/Turn, Romance & Family matcher)
- [ ] 380+ bilingual prompts (`default`, `romance`, `friendship`, `deepSelf`, `family`, `random`, `insanity`)
- [ ] UI Mode-First -> Group/Turn Roster -> Cozy Lamp POV

## Phase 6: Audits, Offline PWA & Multi-Device QA
- [ ] `tests/content/integrity.test.ts` (`>= 1,000` unique cards, 100% ID/EN parity) & `tests/design/rules.test.ts`
- [ ] `pnpm run verify` green
- [ ] Live browser QA (6 viewports, zero-scroll, 20-player roster, Low Motion, Color-Blind, Offline PWA)
- [ ] Final commit & push to `development` ONLY
