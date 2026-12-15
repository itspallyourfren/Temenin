# Temenin — Hard Governance & AI/Developer Rules

## 1. HARD GIT RULE (ZERO EXCEPTION)
- **NEVER** create, checkout for direct commits, or push to `main` under any circumstances unless explicitly authorized by the user.
- All development, commits, and pushes MUST stay strictly on branch **`development`**.
- Local `.githooks/pre-push` is configured to block any push to `refs/heads/main`.

## 2. HARD UI & AESTHETIC RULES
- **NO PILL UI**: Zero `rounded-full` or `border-radius > 14px` anywhere in `src/`. Use tactile cardstock radii (`4px`, `6px`, `10px`, `12px`).
- **NO NEON COLORS**: Use only Soft Dusk palettes (`Senja Hangat` default light, `Senja Malam` optional dark, `Color-Blind Soft Dusk`) with WCAG 2.1 AA contrast (`>= 4.5:1`). Zero neon glow shadows or Three.js bloom.
- **NO SCROLL ON PRIMARY ROUTES**: `MainMenu`, `Setup`, `Roster`, `InGame`, `Summary` must fit inside `100dvw × 100dvh` (`overflow: hidden`). Only modals (`Settings`, `Credits`, `House Rules`, `Insanity Gate`) may scroll internally.
- **ZERO IMAGE LOADING**: Zero `<img>` tags and zero `.png`/`.jpg`/`.webp` imports inside `src/`. Icons = `lucide-react` inline SVG; 3D = zero-texture flat/matte `.glb` models (`< 250 KB` total).
- **LOW MOTION COMPLIANCE**: Respect `prefers-reduced-motion` and user `lowMotion` toggle. Disable camera spring glides, 3D bounces, parallax, and micro-shakes when active.

## 3. HARD CONTENT & LOCALIZATION RULES
- **UNTRANSLATED GAME TITLES**: `Spill or Thrill`, `Would You Rather`, `Talkative`, `Quest Me`, `Undercover`, `Werewolf`, `Charades` MUST remain identical in both `id` and `en`.
- **DEPRECATED TITLE BAN**: Never use the former `Gun-to-Your-Head` title anywhere in UI, copy, metadata, comments, or documentation; always use **`Would You Rather`**.
- **DEFAULT LOCALE**: Indonesian (`id`), with instant `ID / EN` switching.
- **100% BILINGUAL PARITY**: Every UI key and every card must have valid, natural `id` and `en` text.
- **MINIMUM DECK VOLUME**: At least 1,000 unique bilingual cards across the 3 active games.

## 4. ENGINEERING DISCIPLINE (Ponytail YAGNI + TDD)
- Keep pure game engines (`src/engine/`) 100% decoupled from React and Three.js.
- Write tests first for state transitions, Moral Brake, Universal 60/40 Carryover Mixer, and content integrity.
- Never add speculative dependencies or unrequested abstractions.
