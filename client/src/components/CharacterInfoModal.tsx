import type { Profile } from '../types';
import { useT } from '../i18n/useT';
import { Modal } from './Modal';
import { formatMoney } from '../game/engine';
import { HeroIcon } from './HeroIcon';

/** Compact read-only meter used to preview a character's starting condition. */
function MiniStat({ kind, label, value }: { kind: 'health' | 'happiness' | 'stress'; label: string; value: number }) {
  return (
    <div className={`meter meter-${kind}`} style={{ flex: 1 }}>
      <div className="meter-head">
        {label} <span className="val">{value}</span>
      </div>
      <div className="meter-track">
        <div className="meter-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export function CharacterInfoModal({
  profile,
  onClose,
  onSelect,
}: {
  profile: Profile;
  onClose: () => void;
  onSelect: () => void;
}) {
  const { t, L } = useT();

  return (
    <Modal onClose={onClose}>
      <div className="modal-hero">
        <HeroIcon slot={`char-${profile.key}`} emoji={profile.emoji} size={52} />
      </div>
      <h2>{L(profile.name)}</h2>
      <span className={`difficulty-badge diff-${profile.difficulty.level}`}>
        {t('difficulty')}: {L(profile.difficulty.label)}
      </span>

      <div className="stat-row" style={{ marginTop: 16 }}>
        <span className="stat-label">{t('startingBalance')}</span>
        <span className="stat-value">{formatMoney(profile.startingBalance)}</span>
      </div>
      <div className="stat-row">
        <span className="stat-label">{t('income')}</span>
        <span className="stat-value">
          {formatMoney(profile.income.amount)} · {L(profile.income.label)}
        </span>
      </div>

      <div className="modal-section-title">{t('startingCondition')}</div>
      <div className="meters" style={{ marginTop: 10 }}>
        <MiniStat kind="health" label={t('statHealth')} value={profile.startStats.health} />
        <MiniStat kind="happiness" label={t('statHappiness')} value={profile.startStats.happiness} />
        <MiniStat kind="stress" label={t('statStress')} value={profile.startStats.stress} />
      </div>

      <p style={{ marginTop: 18, lineHeight: 1.6, color: 'var(--text)' }}>{L(profile.longDescription)}</p>

      <div className="modal-section-title">{t('specialNeeds')}</div>
      <ul>
        {profile.specialNeeds.map((n, i) => (
          <li key={i}>{L(n)}</li>
        ))}
      </ul>

      <div className="modal-section-title">{t('specialChallenges')}</div>
      <ul>
        {profile.specialChallenges.map((c, i) => (
          <li key={i}>{L(c)}</li>
        ))}
      </ul>

      <div className="modal-actions">
        <button className="btn btn-ghost" onClick={onClose}>
          {t('back')}
        </button>
        <button className="btn btn-primary" onClick={onSelect}>
          {t('selectThisCharacter')}
        </button>
      </div>
    </Modal>
  );
}
