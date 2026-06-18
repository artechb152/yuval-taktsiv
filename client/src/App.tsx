import { useNav } from './state/NavContext';
import { Landing } from './pages/Landing';
import { Settings } from './pages/Settings';
import { Credits } from './pages/Credits';
import { Patches } from './pages/Patches';
import { CharacterSelect } from './pages/CharacterSelect';
import { PlayField } from './pages/PlayField';
import { Results } from './pages/Results';

export function App() {
  const { page, fading } = useNav();
  return (
    <div className="app">
      {page !== 'landing' && (
        <div className="blobs" aria-hidden="true">
          <span className="blob b1" />
          <span className="blob b2" />
        </div>
      )}

      {page === 'landing' && <Landing />}
      {page === 'settings' && <Settings />}
      {page === 'credits' && <Credits />}
      {page === 'patches' && <Patches />}
      {page === 'select' && <CharacterSelect />}
      {page === 'play' && <PlayField />}
      {page === 'results' && <Results />}

      <div className={`fade-overlay ${fading ? 'on' : ''}`} aria-hidden="true" />
    </div>
  );
}
