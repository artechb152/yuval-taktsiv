import { useEffect } from 'react';
import { useNav } from '../state/NavContext';
import { useGame } from '../state/GameContext';
import { useT } from '../i18n/useT';
import { MONTH_LENGTH, formatMoney } from '../game/engine';
import { TrophyIcon, SkullIcon, HospitalIcon } from '../components/icons/ui';

export function Results() {
  const { go } = useNav();
  const { t } = useT();
  const game = useGame();

  useEffect(() => {
    if (game.status !== 'finished') go('landing');
  }, [game.status, go]);

  if (game.status !== 'finished') return null;

  const collapsed = game.cause === 'collapsed';
  const title = collapsed ? t('youCollapsed') : game.win ? t('youWin') : t('youLose');
  const blurb = collapsed ? t('collapseBlurb') : game.win ? t('winBlurb') : t('loseBlurb');

  return (
    <div className="page results">
      <div className={`results-icon ${game.win ? 'win' : 'lose'}`}>
        {game.win ? <TrophyIcon size={52} /> : collapsed ? <HospitalIcon size={52} /> : <SkullIcon size={52} />}
      </div>
      <h1 className={`results-title ${game.win ? 'results-win' : 'results-lose'}`}>{title}</h1>

      <div className="results-stats">
        <div>
          <div className="topbar-label">{t('finalBalance')}</div>
          <div className={`results-stat-val ${game.balance >= 0 ? 'balance-pos' : 'balance-neg'}`}>
            {formatMoney(game.balance)}
          </div>
        </div>
        <div>
          <div className="topbar-label">{t('daysSurvived')}</div>
          <div className="results-stat-val">
            {Math.min(game.day, MONTH_LENGTH)} / {MONTH_LENGTH}
          </div>
        </div>
        <div>
          <div className="topbar-label">{t('finalScore')}</div>
          <div className="results-stat-val" style={{ color: 'var(--gold)' }}>
            {game.score.toLocaleString('en-US')}
          </div>
        </div>
      </div>

      <p className="results-blurb">{blurb}</p>

      <div className="landing-menu">
        <button className="menu-btn primary" onClick={() => go('select')}>
          {t('playAgain')}
        </button>
        <button className="menu-btn" onClick={() => go('landing')}>
          {t('mainMenu')}
        </button>
      </div>
    </div>
  );
}
