import { useEffect, useMemo, useRef, useState } from 'react';
import { sfxEngine } from '../audio/sfxEngine';
import { CreditsModal } from '../features/credits/CreditsModal';
import { CharadesGame } from '../features/games/charades/CharadesGame';
import { GunToYourHeadGame } from '../features/games/gun-to-your-head/GunToYourHeadGame';
import { GAME_REGISTRY, type ActiveGameId, type GameId } from '../features/games/registry';
import { SpillOrThrillGame } from '../features/games/spill-or-thrill/SpillOrThrillGame';
import { TalkativeGame } from '../features/games/talkative/TalkativeGame';
import { UndercoverGame } from '../features/games/undercover/UndercoverGame';
import { WerewolfGame } from '../features/games/werewolf/WerewolfGame';
import { MainMenuScreen } from '../features/menu/MainMenuScreen';
import { SettingsModal } from '../features/settings/SettingsModal';
import type { CameraPovId } from '../scene/povConfig';
import type { SceneTriggers } from '../scene/sceneTriggers';
import { ThreeTabletopEngine } from '../scene/ThreeTabletopEngine';
import { clearSavedGameState } from '../store/gamePersistence';
import { useAppStore } from '../store/useAppStore';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

export function App() {
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<ThreeTabletopEngine | null>(null);

  const locale = useAppStore((s) => s.locale);
  const theme = useAppStore((s) => s.theme);
  const colorBlind = useAppStore((s) => s.colorBlind);
  const readability = useAppStore((s) => s.readability);
  const lowMotion = useAppStore((s) => s.lowMotion);
  const graphicsTier = useAppStore((s) => s.graphicsTier);
  const sfxEnabled = useAppStore((s) => s.sfxEnabled);

  const activeGame = useAppStore((s) => s.activeGame);
  const setActiveGame = useAppStore((s) => s.setActiveGame);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const handleExitGame = (gameId: ActiveGameId) => {
    clearSavedGameState(gameId);
    setActiveGame(null);
  };

  // Sync DOM attributes for tokens.css & accessibility
  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dataset.theme = theme;
    root.dataset.colorblind = String(colorBlind);
    root.dataset.readability = readability;
    root.dataset.lowMotion = String(lowMotion);
    sfxEngine.setEnabled(sfxEnabled);
  }, [locale, theme, colorBlind, readability, lowMotion, sfxEnabled]);

  // Mount Three.js Cozy Dusk Multi-Table Lounge once
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;
    const engine = new ThreeTabletopEngine(host);
    engineRef.current = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  // Sync Three.js state with store
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    engine.syncTheme(theme, colorBlind);
    engine.setLowMotion(lowMotion);
    engine.setGraphicsTier(graphicsTier);
  }, [theme, colorBlind, lowMotion, graphicsTier]);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    let pov: CameraPovId = 'menu';
    if (settingsOpen || creditsOpen) {
      pov = 'modal';
    } else if (activeGame) {
      pov = GAME_REGISTRY.find((g) => g.id === activeGame)?.pov ?? 'menu';
    }
    engine.setPov(pov);
    if (!activeGame) {
      engine.setInteractiveProps([]);
      engine.setPropClickHandler(null);
    }
  }, [activeGame, settingsOpen, creditsOpen]);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  const sceneTriggers = useMemo<SceneTriggers>(
    () => ({
      triggerDieRoll: (r) => engineRef.current?.triggerDieRoll(r),
      triggerCardSpin: (r) => engineRef.current?.triggerCardSpin(r),
      triggerDeckDeal: (s) => engineRef.current?.triggerDeckDeal(s),
      triggerTalkCardDraw: () => engineRef.current?.triggerTalkCardDraw(),
      setRevolverAimed: (aimed) => engineRef.current?.setRevolverAimed(aimed),
      triggerRevolverShot: () => engineRef.current?.triggerRevolverShot(),
      setCarouselGlance: (g: GameId) => engineRef.current?.setCarouselGlance(g),
      setInteractiveProps: (props) => engineRef.current?.setInteractiveProps(props),
      setPropClickHandler: (h) => engineRef.current?.setPropClickHandler(h),
      setMenuTableClickHandler: (h) => engineRef.current?.setMenuTableClickHandler(h),
    }),
    [],
  );

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    setInstallPrompt(null);
  };

  return (
    <div className="relative h-[100dvh] w-[100dvw] overflow-hidden bg-[var(--bg-canvas)]">
      {/* 3D Dusk Multi-Table Lounge Backdrop */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="fixed inset-0 z-0"
      />

      {/* Active Screen */}
      {!activeGame && (
        <MainMenuScreen
          onSelectGame={setActiveGame}
          onFocusGameChange={sceneTriggers.setCarouselGlance}
          onBindMenuTableClick={sceneTriggers.setMenuTableClickHandler}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenCredits={() => setCreditsOpen(true)}
          canInstallPwa={installPrompt !== null}
          onInstallPwa={() => void handleInstallPwa()}
        />
      )}

      {activeGame === 'spill_or_thrill' && (
        <SpillOrThrillGame
          onBack={() => handleExitGame('spill_or_thrill')}
          onOpenSettings={() => setSettingsOpen(true)}
          scene={sceneTriggers}
        />
      )}

      {activeGame === 'gun_to_your_head' && (
        <GunToYourHeadGame
          onBack={() => handleExitGame('gun_to_your_head')}
          onOpenSettings={() => setSettingsOpen(true)}
          scene={sceneTriggers}
        />
      )}

      {activeGame === 'talkative' && (
        <TalkativeGame
          onBack={() => handleExitGame('talkative')}
          onOpenSettings={() => setSettingsOpen(true)}
          scene={sceneTriggers}
        />
      )}

      {activeGame === 'undercover' && (
        <UndercoverGame
          onBack={() => handleExitGame('undercover')}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      )}

      {activeGame === 'werewolf' && (
        <WerewolfGame
          onBack={() => handleExitGame('werewolf')}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      )}

      {activeGame === 'charades' && (
        <CharadesGame
          onBack={() => handleExitGame('charades')}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      )}

      {settingsOpen && <SettingsModal onClose={() => setSettingsOpen(false)} />}
      {creditsOpen && <CreditsModal onClose={() => setCreditsOpen(false)} />}
    </div>
  );
}
