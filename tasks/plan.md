# Temenin — Vertical Slice Implementation Plan

- **Phase 0**: Git (`development` + `pre-push` hook), Skills, Governance (`GEMINI.md`, `PRD.md`, `SPEC.md`), Vite/React/TS/Tailwind/Three.js/PWA/Vitest scaffold, Public GitHub Repo (`itspallyourfren/Temenin`) on `development`.
- **Phase 1**: Soft Dusk Design Tokens, Low Motion + 3-Tier `ThreeTabletopEngine`, Procedural Web Audio `sfxEngine`, `TabletopShell` (`100dvh`), `HoldConfirmButton`, `PaginatedRosterSetup` (2–20 players), `MainMenuScreen`, `SettingsModal`, `CreditsModal`.
- **Phase 2**: Blender MCP (`rust-blender-mcp`) low-poly zero-texture `.glb` hero assets (`lounge_table`, `revolver_prop`, `fate_die`, `card_deck`, `lounge_accents`) `< 250 KB` total.
- **Phase 3**: `Spill or Thrill` pure engine + 340+ bilingual cards + House Rules + 3D D20 & Horizontal Card Spin.
- **Phase 4**: `Gun to Your Head` pure engine (Moral Brake, Escalation 1–5, Gun Elimination, Sequential Vote) + 350+ bilingual dilemmas + 3D Deck 2-Click & Revolver sequence.
- **Phase 5**: `Talkative` pure engine (Mode-First, Group/Turn, Romance status & Family role matcher) + 380+ bilingual prompts.
- **Phase 6**: Content & design rule automated tests (`>= 1,000` cards), `pnpm run verify`, Offline PWA & 6-viewport live browser QA, `walkthrough.md`, final push to `development`.
