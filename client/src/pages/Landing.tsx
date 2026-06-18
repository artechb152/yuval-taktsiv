import { useNav } from '../state/NavContext';
import { useGame } from '../state/GameContext';
import { useT } from '../i18n/useT';
import { BackgroundShader } from '../components/BackgroundShader';
import { saveExists } from '../game/save';

export function Landing() {
  const { go, goCinematic } = useNav();
  const { resumeRun } = useGame();
  const { t } = useT();
  const hasSave = saveExists();

  const handleContinue = () => {
    if (resumeRun()) goCinematic('play');
  };

  return (
    <>
      <BackgroundShader />
      <div className="page landing">
        <h1 className="landing-title">{t('gameTitle')}</h1>
        <div className="landing-sub">{t('gameSubtitle')}</div>

        <div className="landing-menu">
          <button className="menu-btn primary" onClick={() => goCinematic('select')}>
            {t('play')}
          </button>
          {hasSave && (
            <button className="menu-btn continue" onClick={handleContinue}>
              {t('continueGame')}
            </button>
          )}
          <button className="menu-btn" onClick={() => go('settings')}>
            {t('settings')}
          </button>
          <button className="menu-btn" onClick={() => go('patches')}>
            {t('recentPatches')}
          </button>
          <button className="menu-btn" onClick={() => go('credits')}>
            {t('credits')}
          </button>
        </div>
      </div>
    </>
  );
}
