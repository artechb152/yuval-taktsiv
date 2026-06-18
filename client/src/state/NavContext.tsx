import { createContext, useContext, useRef, useState, type ReactNode } from 'react';

export type Page = 'landing' | 'settings' | 'credits' | 'patches' | 'select' | 'play' | 'results';

interface NavContextValue {
  page: Page;
  fading: boolean;
  go: (page: Page) => void;
  /** Fade to black, switch page, fade back in — a cinematic transition. */
  goCinematic: (page: Page) => void;
}

const NavContext = createContext<NavContextValue | null>(null);

export function NavProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<Page>('landing');
  const [fading, setFading] = useState(false);
  const busy = useRef(false);

  const goCinematic = (next: Page) => {
    if (busy.current) return;
    busy.current = true;
    setFading(true);
    window.setTimeout(() => setPage(next), 460);
    window.setTimeout(() => {
      setFading(false);
      busy.current = false;
    }, 920);
  };

  return <NavContext.Provider value={{ page, fading, go: setPage, goCinematic }}>{children}</NavContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useNav(): NavContextValue {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error('useNav must be used within NavProvider');
  return ctx;
}
