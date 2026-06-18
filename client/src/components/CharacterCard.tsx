import { useState } from 'react';
import type { Profile } from '../types';
import { useT } from '../i18n/useT';
import { formatMoney } from '../game/engine';
import { HeroIcon } from './HeroIcon';
import { InfoIcon } from './icons/ui';

/** Difficulty rendered as filled/empty dots (1–5). */
function DifficultyDots({ level }: { level: number }) {
  return (
    <span className="dots">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`dot ${i <= level ? 'on' : ''}`} />
      ))}
    </span>
  );
}

export function CharacterCard({ profile, onOpen }: { profile: Profile; onOpen: () => void }) {
  const { t, L } = useT();
  const [hover, setHover] = useState(false);

  return (
    <div
      className="char-card"
      onClick={onOpen}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <button
        className="info-btn"
        aria-label={t('moreInfo')}
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
      >
        <InfoIcon size={16} />
      </button>

      {hover && <div className="hover-tip">{L(profile.shortDescription)}</div>}

      <div className="hero-wrap">
        <HeroIcon slot={`char-${profile.key}`} emoji={profile.emoji} size={48} />
      </div>
      <div className="char-name">{L(profile.name)}</div>
      <div className="char-short">{L(profile.shortDescription)}</div>

      <div className="char-meta">
        <span className={`difficulty-badge diff-${profile.difficulty.level}`}>
          {L(profile.difficulty.label)} <DifficultyDots level={profile.difficulty.level} />
        </span>
        <span className="tag-pill">{formatMoney(profile.startingBalance)}</span>
      </div>
    </div>
  );
}
