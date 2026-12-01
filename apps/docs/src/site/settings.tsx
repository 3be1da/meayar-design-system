import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Theme = 'light' | 'dark';
type Dir = 'rtl' | 'ltr';

interface Settings {
  theme: Theme;
  setTheme: (t: Theme) => void;
  /** Direction of live component previews. The docs themselves stay Arabic. */
  previewDir: Dir;
  setPreviewDir: (d: Dir) => void;
}

const Ctx = createContext<Settings | null>(null);

const store = {
  get(key: string) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, v: string) {
    try {
      localStorage.setItem(key, v);
    } catch {
      /* storage unavailable */
    }
  },
};

function initialTheme(): Theme {
  const saved = store.get('meayar-docs-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  const host = document.documentElement.getAttribute('data-theme');
  if (host === 'light' || host === 'dark') return host;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(initialTheme);
  const [previewDir, setDir] = useState<Dir>(() => (store.get('meayar-docs-dir') === 'ltr' ? 'ltr' : 'rtl'));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Follow the OS until the reader picks a theme themselves
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return;
    const on = (e: MediaQueryListEvent) => {
      if (!store.get('meayar-docs-theme')) setThemeState(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const value: Settings = {
    theme,
    setTheme: (t) => {
      store.set('meayar-docs-theme', t);
      setThemeState(t);
    },
    previewDir,
    setPreviewDir: (d) => {
      store.set('meayar-docs-dir', d);
      setDir(d);
    },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useSettings = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error('useSettings outside SettingsProvider');
  return s;
};
