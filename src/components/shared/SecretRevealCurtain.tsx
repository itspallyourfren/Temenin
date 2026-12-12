import { useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { triggerHaptic } from '../../audio/haptics';
import { sfxEngine } from '../../audio/sfxEngine';
import { useAppStore } from '../../store/useAppStore';
import { HoldConfirmButton } from '../ui/HoldConfirmButton';

interface SecretRevealCurtainProps {
  /** Unique key per player/turn so hasPeeked & peeking reset cleanly between passes */
  passKey: string;
  passLabel: string;
  playerName: string;
  stepText?: string;
  holdToPeekLabel: string;
  releaseToHideHint: string;
  peekFirstHint: string;
  confirmLabel: string;
  /** Secret content is ONLY mounted in the DOM while the player is actively holding down! */
  secretContent: ReactNode;
  onConfirmNext: () => void;
  /** Optional exit action so players can always leave cleanly even behind the dark curtain */
  onRequestExit?: () => void;
  exitLabel?: string;
  /** Optional custom action content (e.g., Werewolf night action selector) shown only after unlocking or while peeking */
  extraContent?: ReactNode;
  confirmDisabled?: boolean;
}

export function SecretRevealCurtain({
  passKey,
  passLabel,
  playerName,
  stepText,
  holdToPeekLabel,
  releaseToHideHint,
  peekFirstHint,
  confirmLabel,
  secretContent,
  onConfirmNext,
  onRequestExit,
  exitLabel = 'Kembali',
  extraContent,
  confirmDisabled = false,
}: SecretRevealCurtainProps) {
  const lowMotion = useAppStore((s) => s.lowMotion);
  const [peekingKey, setPeekingKey] = useState<string | null>(null);
  const [peekedKey, setPeekedKey] = useState<string | null>(null);

  const isPeeking = peekingKey === passKey;
  const hasPeeked = peekedKey === passKey;

  const beginPeek = () => {
    if (!isPeeking) {
      sfxEngine.playTap();
      triggerHaptic('tap', lowMotion);
    }
    setPeekingKey(passKey);
    setPeekedKey(passKey);
  };

  const endPeek = () => {
    if (peekingKey === passKey) {
      setPeekingKey(null);
    }
  };

  const curtain = (
    <div
      data-testid="secret-reveal-curtain"
      className="pointer-events-auto fixed inset-0 z-50 flex h-[100dvh] w-[100dvw] flex-col justify-between overflow-hidden bg-[#171412] px-4 py-5 text-[#FCF8F2] select-none sm:px-8 sm:py-7"
    >
      {/* Top bar with persistent Exit button & pass prompt */}
      <div className="mx-auto flex w-full max-w-xl flex-col gap-3">
        {(onRequestExit || stepText) && (
          <div className="flex items-center justify-between gap-2">
            {onRequestExit ? (
              <button
                type="button"
                onClick={() => {
                  sfxEngine.playTap();
                  triggerHaptic('tap', lowMotion);
                  setPeekingKey(null);
                  onRequestExit();
                }}
                aria-label={exitLabel}
                className="tactile-control btn-bouncy flex h-9 items-center gap-1.5 border-2 border-[#463C35] bg-[#241E1B] px-3 text-xs font-bold text-[#FCF8F2] hover:border-[#DC937B]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{exitLabel}</span>
              </button>
            ) : (
              <span />
            )}
            {stepText && (
              <span className="shrink-0 rounded-[6px] border-2 border-[#463C35] bg-[#241E1B] px-3 py-1 font-mono-num text-xs font-extrabold text-[#E5D7C6]">
                {stepText}
              </span>
            )}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-widest text-[#BFB1A4]">{passLabel}</p>
          <h2 className="truncate font-display text-2xl font-extrabold text-[#FCF8F2] sm:text-3xl">
            {playerName}
          </h2>
        </div>
      </div>

      {/* Center Hold-to-Peek Vault */}
      <div className="mx-auto flex min-h-0 w-full max-w-xl flex-1 flex-col items-center justify-center gap-3 py-4">
        <div
          role="button"
          tabIndex={0}
          aria-label={holdToPeekLabel}
          onPointerDown={beginPeek}
          onPointerUp={endPeek}
          onPointerLeave={endPeek}
          onPointerCancel={endPeek}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if ((e.key === ' ' || e.key === 'Enter') && !isPeeking) {
              e.preventDefault();
              beginPeek();
            }
          }}
          onKeyUp={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              endPeek();
            }
          }}
          className={`flex min-h-[14rem] w-full cursor-pointer flex-col items-center justify-center rounded-[10px] border-2 p-6 text-center transition-colors sm:min-h-[17rem] sm:p-8 ${
            isPeeking
              ? 'border-[#DC937B] bg-[#26201D]'
              : 'border-[#3E352F] bg-[#1F1A18] hover:border-[#6B5D54]'
          }`}
        >
          {isPeeking ? (
            <div className="flex w-full flex-col items-center gap-3">
              <Eye className="h-5 w-5 text-[#DC937B]" />
              {secretContent}
              <p className="mt-2 text-xs font-semibold text-[#BFB1A4]">{releaseToHideHint}</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <EyeOff className="h-8 w-8 text-[#9E8E81]" />
              <p className="font-display text-lg font-extrabold text-[#FCF8F2] sm:text-xl">
                {holdToPeekLabel}
              </p>
              <p className="text-xs font-medium text-[#9E8E81]">{releaseToHideHint}</p>
            </div>
          )}
        </div>

        {extraContent}
      </div>

      {/* Bottom Anti-Misclick Confirm Button */}
      <div className="mx-auto flex w-full max-w-xl flex-col gap-1.5">
        {!hasPeeked && (
          <p className="text-center text-xs font-semibold text-[#9E8E81]">{peekFirstHint}</p>
        )}
        <HoldConfirmButton
          disabled={!hasPeeked || confirmDisabled}
          label={confirmLabel}
          onConfirm={() => {
            setPeekingKey(null);
            onConfirmNext();
          }}
        />
      </div>
    </div>
  );

  if (typeof document === 'undefined') return curtain;
  return createPortal(curtain, document.body);
}
