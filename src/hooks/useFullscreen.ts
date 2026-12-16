import { useCallback, useEffect, useState } from 'react';

interface WebkitDocument extends Document {
  webkitFullscreenEnabled?: boolean;
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
}

interface WebkitElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
}

function getFullscreenElement(): Element | null {
  if (typeof document === 'undefined') return null;
  const doc = document as WebkitDocument;
  return doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
}

function checkFullscreenSupported(): boolean {
  if (typeof document === 'undefined') return false;
  const doc = document as WebkitDocument;
  const root = document.documentElement as WebkitElement | null;
  const enabled = doc.fullscreenEnabled ?? doc.webkitFullscreenEnabled;
  const hasRequest =
    typeof root?.requestFullscreen === 'function' ||
    typeof root?.webkitRequestFullscreen === 'function';
  return Boolean(enabled && hasRequest);
}

/**
 * Manages browser Fullscreen API state and toggle actions for the root document.
 */
export function useFullscreen() {
  const [isSupported] = useState<boolean>(checkFullscreenSupported);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() => Boolean(getFullscreenElement()));

  useEffect(() => {
    if (!isSupported) return;

    const handleChange = () => {
      setIsFullscreen(Boolean(getFullscreenElement()));
    };

    document.addEventListener('fullscreenchange', handleChange);
    document.addEventListener('webkitfullscreenchange', handleChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleChange);
      document.removeEventListener('webkitfullscreenchange', handleChange);
    };
  }, [isSupported]);

  const toggleFullscreen = useCallback(async () => {
    if (!isSupported) return;
    const doc = document as WebkitDocument;
    const root = document.documentElement as WebkitElement;

    try {
      if (getFullscreenElement()) {
        if (typeof doc.exitFullscreen === 'function') {
          await doc.exitFullscreen();
        } else if (typeof doc.webkitExitFullscreen === 'function') {
          await doc.webkitExitFullscreen();
        }
      } else if (typeof root.requestFullscreen === 'function') {
        await root.requestFullscreen();
      } else if (typeof root.webkitRequestFullscreen === 'function') {
        await root.webkitRequestFullscreen();
      }
    } catch {
      // Ignore browser-rejected fullscreen transitions (e.g. missing user gesture)
    }
  }, [isSupported]);

  return { isSupported, isFullscreen, toggleFullscreen };
}
