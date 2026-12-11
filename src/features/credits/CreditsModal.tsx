import { AtSign, ExternalLink, GitBranch } from 'lucide-react';
import { ModalFrame } from '../../components/layout/ModalFrame';
import { useI18n } from '../../content/i18n';

interface CreditsModalProps {
  onClose: () => void;
}

export function CreditsModal({ onClose }: CreditsModalProps) {
  const dict = useI18n();

  return (
    <ModalFrame title={dict.credits.title} onClose={onClose} closeLabel={dict.credits.close}>
      <div className="flex flex-col gap-4">
        <p className="text-sm leading-relaxed text-[var(--text-primary)]">{dict.credits.intro}</p>
        <p className="rounded-[6px] border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] p-3 text-xs font-medium text-[var(--text-muted)]">
          {dict.credits.openRepo}
        </p>

        <div className="flex flex-col gap-2 rounded-[8px] border-2 border-[var(--accent-primary)] bg-[var(--bg-surface)] p-3.5">
          <h3 className="font-display text-sm font-extrabold text-[var(--text-primary)]">
            {dict.credits.suggestTitle}
          </h3>
          <p className="text-xs text-[var(--text-muted)]">{dict.credits.suggestDesc}</p>

          <a
            href="https://instagram.com/itspallyourfren"
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-control flex items-center justify-between border-2 border-[var(--border-ink)] bg-[var(--accent-primary)] px-3 py-2 text-xs font-bold text-[var(--text-on-accent)]"
          >
            <span className="flex items-center gap-2">
              <AtSign className="h-4 w-4" />
              {dict.credits.instagramLabel}
            </span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <a
            href="https://github.com/itspallyourfren/Temenin"
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-control flex items-center justify-between border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-bold text-[var(--text-primary)]"
          >
            <span className="flex items-center gap-2">
              <GitBranch className="h-4 w-4" />
              {dict.credits.githubLabel}
            </span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </ModalFrame>
  );
}
