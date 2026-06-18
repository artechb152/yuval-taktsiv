import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Lang } from '../types';

export interface Settings {
  lang: Lang;
  masterVolume: number; // 0..1
  musicVolume: number; // 0..1
  sfxVolume: number; // 0..1
  muted: boolean;
  brightness: number; // 0.5..1.5 (CSS filter multiplier)
}

const DEFAULTS: Settings = {
  lang: 'he',
  masterVolume: 0.7,
  musicVolume: 0.5,
  sfxVolume: 0.7,
  muted: false,
  brightness: 1,
};

const STORAGE_KEY = 'bms-settings';

interface SettingsContextValue extends Settings {
  set: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  /** Effective music volume after master + mute are applied (0..1). */
  effectiveMusicVolume: number;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    /* ignore corrupt storage */
  }
  return DEFAULTS;
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(loadSettings);

  // Persist on every change.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  // Apply language direction + brightness to the document.
  useEffect(() => {
    document.documentElement.lang = settings.lang;
    document.documentElement.dir = settings.lang === 'he' ? 'rtl' : 'ltr';
  }, [settings.lang]);

  useEffect(() => {
    document.documentElement.style.filter = `brightness(${settings.brightness})`;
  }, [settings.brightness]);

  const set: SettingsContextValue['set'] = (key, value) =>
    setSettings((prev) => ({ ...prev, [key]: value }));

  const effectiveMusicVolume = settings.muted
    ? 0
    : settings.masterVolume * settings.musicVolume;

  return (
    <SettingsContext.Provider value={{ ...settings, set, effectiveMusicVolume }}>
      {children}
    </SettingsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
