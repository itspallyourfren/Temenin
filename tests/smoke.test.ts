import { describe, expect, it } from 'vitest';
import { getDictionary } from '../src/content/i18n';

describe('Temenin i18n smoke', () => {
  it('keeps all 7 game titles untranslated across ID and EN', () => {
    const id = getDictionary('id');
    const en = getDictionary('en');
    const keys = [
      'spillOrThrill',
      'gunToYourHead',
      'talkative',
      'questMe',
      'undercover',
      'werewolf',
      'charades',
    ] as const;

    for (const key of keys) {
      expect(id.games[key].title).toBe(en.games[key].title);
    }
  });
});
