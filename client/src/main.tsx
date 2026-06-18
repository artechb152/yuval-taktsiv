import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import { App } from './App';
import { SettingsProvider } from './state/SettingsContext';
import { NavProvider } from './state/NavContext';
import { GameProvider } from './state/GameContext';
import { MusicPlayer } from './audio/MusicPlayer';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SettingsProvider>
      <NavProvider>
        <GameProvider>
          <MusicPlayer />
          <App />
        </GameProvider>
      </NavProvider>
    </SettingsProvider>
  </StrictMode>
);
