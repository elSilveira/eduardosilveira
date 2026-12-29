import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { games, resolveGameUrl } from './games';

describe('games', () => {
  it('lists both games', () => {
    expect(games.map((game) => game.slug)).toEqual([
      'vida-de-passaro',
      'legends-of-eldruva',
    ]);
  });

  it('points local games and covers at files that exist', () => {
    for (const game of games) {
      expect(existsSync(`public/${game.image}`)).toBe(true);
      if (!game.playUrl.startsWith('http')) {
        expect(existsSync(`public/${game.playUrl}index.html`)).toBe(true);
      }
    }
  });

  it('prefixes only local paths with the site base', () => {
    expect(resolveGameUrl('flybird/', '/eduardosilveira/')).toBe('/eduardosilveira/flybird/');
    expect(resolveGameUrl('https://example.com/', '/eduardosilveira/')).toBe('https://example.com/');
  });
});
