function defaultStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export function resolveInitialDarkMode(storedTheme, prefersDark) {
  if (storedTheme === 'dark') return true;
  if (storedTheme === 'light') return false;
  return Boolean(prefersDark);
}

export function getStoredTheme(storage = defaultStorage()) {
  try {
    return storage?.getItem('theme') ?? null;
  } catch {
    return null;
  }
}

export function storeTheme(darkMode, storage = defaultStorage()) {
  try {
    storage?.setItem('theme', darkMode ? 'dark' : 'light');
    return true;
  } catch {
    return false;
  }
}

export function getInitialDarkMode(storage, prefersDark) {
  const storedTheme = getStoredTheme(storage);
  const prefers =
    prefersDark ??
    (typeof globalThis.matchMedia === 'function'
      ? globalThis.matchMedia('(prefers-color-scheme: dark)').matches
      : false);
  return resolveInitialDarkMode(storedTheme, prefers);
}
