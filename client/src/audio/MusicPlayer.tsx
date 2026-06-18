import { useEffect, useRef } from 'react';
import { useSettings } from '../state/SettingsContext';
import { setSfxVolume } from './sfx';
import musicUrl from '../assets/background-music.mp3';

/**
 * Single looping background-music element, mounted once at the app root.
 * Volume tracks the settings (master × music, zeroed when muted). Browsers
 * block autoplay until a user gesture, so we kick playback off on the first
 * interaction anywhere on the page.
 */
export function MusicPlayer() {
  const { effectiveMusicVolume, muted, masterVolume, sfxVolume } = useSettings();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Keep the SFX engine's volume in sync with settings (master × sfx, 0 if muted).
  useEffect(() => {
    setSfxVolume(muted ? 0 : masterVolume * sfxVolume);
  }, [muted, masterVolume, sfxVolume]);

  // Create the audio element once.
  useEffect(() => {
    const audio = new Audio(musicUrl);
    audio.loop = true;
    audio.volume = effectiveMusicVolume;
    audioRef.current = audio;

    const startOnGesture = () => {
      audio.play().catch(() => {
        /* user may interact again; ignore rejection */
      });
    };
    window.addEventListener('pointerdown', startOnGesture, { once: true });
    window.addEventListener('keydown', startOnGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', startOnGesture);
      window.removeEventListener('keydown', startOnGesture);
      audio.pause();
      audioRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep volume in sync with settings.
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = effectiveMusicVolume;
    }
  }, [effectiveMusicVolume]);

  return null;
}
