import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useNav } from '../state/NavContext';
import { useGame } from '../state/GameContext';
import { useT } from '../i18n/useT';
import { MONTH_LENGTH, formatMoney, signedMoney, signedInt } from '../game/engine';
import { CompanyPopup } from '../components/CompanyPopup';
import { HeroIcon } from '../components/HeroIcon';
import { CircularGauge } from '../components/CircularGauge';
import { BillsPanel } from '../components/BillsPanel';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { Modal } from '../components/Modal';
import type { FeedEntry } from '../types';
import { MoneyIcon, HeartIcon, SmileIcon, StressIcon, BackIcon } from '../components/icons/ui';

/** Strip a trailing cost parenthetical so option costs stay hidden until chosen. */
const cleanLabel = (s: string) => s.replace(/\s*[([（].*[)）]\s*$/u, '').trim();

function RecapChips({ recap }: { recap: NonNullable<FeedEntry['recap']> }) {
  const items: { icon: ReactNode; delta: number; invert?: boolean; fmt: (n: number) => string }[] = [
    { icon: <MoneyIcon size={14} />, delta: recap.balance, fmt: (n) => signedMoney(n) },
    { icon: <HeartIcon size={14} />, delta: recap.health, fmt: (n) => signedInt(n) },
    { icon: <SmileIcon size={14} />, delta: recap.happiness, fmt: (n) => signedInt(n) },
    { icon: <StressIcon size={14} />, delta: recap.stress, invert: true, fmt: (n) => signedInt(n) },
  ];
  return (
    <div className="recap-chips">
      {items.map((it, i) => {
        const good = it.invert ? it.delta < 0 : it.delta > 0;
        const cls = it.delta === 0 ? 'flat' : good ? 'up' : 'down';
        return (
          <span key={i} className={`chip ${cls}`}>
            {it.icon} {it.fmt(it.delta)}
          </span>
        );
      })}
    </div>
  );
}

export function PlayField() {
  const { go } = useNav();
  const { t, L } = useT();
  const game = useGame();
  const feedRef = useRef<HTMLDivElement>(null);
  const [showCompany, setShowCompany] = useState(false);
  const [showLeave, setShowLeave] = useState(false);
  const [flash, setFlash] = useState<'good' | 'bad' | null>(null);

  useEffect(() => {
    if (!game.profile) go('select');
  }, [game.profile, go]);
  useEffect(() => {
    if (game.status === 'finished') go('results');
  }, [game.status, go]);
  useEffect(() => {
    feedRef.current?.scrollTo({ top: feedRef.current.scrollHeight, behavior: 'smooth' });
  }, [game.feed.length]);
  useEffect(() => {
    if (game.lastDelta === 0) return;
    setFlash(game.lastDelta > 0 ? 'good' : 'bad');
    const id = setTimeout(() => setFlash(null), 650);
    return () => clearTimeout(id);
  }, [game.lastDelta, game.feed.length]);

  if (!game.profile) return null;

  const company = game.getCompany(game.currentEvent?.companyKey);
  const balanceClass = game.balance >= 0 ? 'balance-pos' : 'balance-neg';

  const visibleOptions = (() => {
    if (!game.currentEvent) return [];
    if (game.currentEvent.type === 'investment' && game.balance <= 0) {
      return game.currentEvent.options.filter((o) => o.effect.kind !== 'invest');
    }
    return game.currentEvent.options;
  })();

  const renderActionBar = () => {
    if (game.status === 'loading') return <div className="spinner" />;
    if (game.status === 'event' && game.currentEvent) {
      return (
        <>
          <div className="prompt-line">{t('yourTurn')}</div>
          {game.currentEvent.type === 'investment' && company && (
            <button className="company-link" onClick={() => setShowCompany(true)}>
              {t('viewCompanyStats')} — {company.name}
            </button>
          )}
          <div className="options">
            {visibleOptions.map((opt, i) => (
              <button key={i} className="btn option-btn" onClick={() => game.chooseOption(opt)}>
                {cleanLabel(L(opt.label))}
              </button>
            ))}
          </div>
        </>
      );
    }
    const isStart = game.day === 0;
    const isEnd = game.day >= MONTH_LENGTH;
    return (
      <button className="btn btn-primary btn-lg" onClick={() => game.startDay()}>
        {isStart ? t('startDay') : isEnd ? t('finishMonth') : t('nextDay')}
      </button>
    );
  };

  const bubbleClass = (tone?: FeedEntry['tone']) =>
    tone === 'good' ? 'bubble-good' : tone === 'bad' ? 'bubble-bad' : 'bubble-neutral';

  return (
    <div className={`page play ${flash ? `flash-${flash}` : ''}`}>
      <button className="icon-btn corner" aria-label={t('quitToMenu')} onClick={() => setShowLeave(true)}>
        <BackIcon size={18} />
      </button>

      <div className="play-grid">
        {/* Left rail HUD */}
        <aside className="rail">
          <div className="rail-head">
            <div className="rail-hero">
              <HeroIcon slot={`char-${game.profile.key}`} emoji={game.profile.emoji} size={40} />
            </div>
            <div>
              <div className="rail-name">{L(game.profile.name)}</div>
              <div className="rail-day">
                {t('day')} {game.day} / {MONTH_LENGTH}
              </div>
            </div>
          </div>

          <div className="rail-balance">
            <span className="topbar-label">{t('balance')}</span>
            <AnimatedNumber value={game.balance} format={(n) => formatMoney(n)} className={`rail-balance-val ${balanceClass}`} />
          </div>

          <div className="gauges">
            <CircularGauge kind="health" label={t('statHealth')} value={game.stats.health} hint={t('hintHealth')} />
            <CircularGauge kind="happiness" label={t('statHappiness')} value={game.stats.happiness} hint={t('hintHappiness')} />
            <CircularGauge kind="stress" label={t('statStress')} value={game.stats.stress} hint={t('hintStress')} />
          </div>

          <BillsPanel profile={game.profile} day={game.day} />
        </aside>

        {/* Main column */}
        <main className="play-main">
          <div className="feed" ref={feedRef}>
            <div className="feed-inner">
              {game.day === 0 && <div className="center-msg">{t('pressStart')}</div>}
              {game.feed.map((e) => {
                if (e.kind === 'day') return <div key={e.id} className="feed-day">{e.text}</div>;
                if (e.kind === 'recap' && e.recap) {
                  return (
                    <div key={e.id} className="recap">
                      <div className="recap-title">{e.text}</div>
                      <RecapChips recap={e.recap} />
                    </div>
                  );
                }
                const cls =
                  e.kind === 'event'
                    ? `bubble bubble-major ${bubbleClass(e.tone)}`
                    : e.kind === 'minor'
                    ? `bubble bubble-minor tone-${e.tone ?? 'neutral'}`
                    : e.kind === 'result'
                    ? `bubble bubble-result tone-${e.tone ?? 'neutral'}`
                    : `bubble bubble-minor tone-${e.tone ?? 'neutral'}`;
                return (
                  <div key={e.id} className={cls}>
                    <span className={e.kind === 'system' ? `tone-${e.tone ?? 'neutral'}` : ''}>{e.text}</span>
                    {e.statText && <span className={`bubble-stat tone-${e.tone ?? 'neutral'}`}>{e.statText}</span>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="action-bar">
            <div className="goal-line">{t('goal')}</div>
            {renderActionBar()}
          </div>
        </main>
      </div>

      {showCompany && company && <CompanyPopup company={company} onClose={() => setShowCompany(false)} />}

      {showLeave && (
        <Modal onClose={() => setShowLeave(false)}>
          <div className="confirm">
            <h2>{t('leaveTitle')}</h2>
            <p>{t('leaveBody')}</p>
            <div className="confirm-actions">
              <button
                className="btn btn-primary"
                onClick={() => {
                  game.saveRun();
                  go('landing');
                }}
              >
                {t('saveAndExit')}
              </button>
              <button className="btn btn-danger" onClick={() => go('landing')}>
                {t('quitNoSave')}
              </button>
              <button className="btn btn-ghost" onClick={() => setShowLeave(false)}>
                {t('cancel')}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
