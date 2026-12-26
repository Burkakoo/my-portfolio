import { describe, expect, it } from 'vitest';
import { getInitialDarkMode, getStoredTheme, resolveInitialDarkMode, storeTheme } from './theme.js';

describe('resolveInitialDarkMode', () => {
  it('stored preference wins, otherwise OS preference', () => {
    expect(resolveInitialDarkMode('dark', false)).toBe(true);
    expect(resolveInitialDarkMode('light', true)).toBe(false);
    expect(resolveInitialDarkMode(null, true)).toBe(true);
    expect(resolveInitialDarkMode('garbage', false)).toBe(false);
  });
});

describe('safe storage', () => {
  it('survives storage that throws (private browsing / blocked cookies)', () => {
    const throwing = {
      getItem() {
        throw new Error('blocked');
      },
      setItem() {
        throw new Error('blocked');
      },
    };
    expect(getStoredTheme(throwing)).toBeNull();
    expect(storeTheme(true, throwing)).toBe(false);
    expect(getInitialDarkMode(throwing, true)).toBe(true);
  });

  it('round-trips through a working storage', () => {
    const data = new Map();
    const storage = {
      getItem: (key) => data.get(key) ?? null,
      setItem: (key, value) => data.set(key, value),
    };
    expect(storeTheme(false, storage)).toBe(true);
    expect(getStoredTheme(storage)).toBe('light');
    expect(getInitialDarkMode(storage, true)).toBe(false);
  });
});
