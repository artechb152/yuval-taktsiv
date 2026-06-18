import type { Company } from '../types';
import { useT } from '../i18n/useT';
import { Modal } from './Modal';
import { HeroIcon } from './HeroIcon';

export function CompanyPopup({ company, onClose }: { company: Company; onClose: () => void }) {
  const { t, L } = useT();
  const confidencePct = Math.round(company.analystConfidence * 100);

  return (
    <Modal onClose={onClose}>
      <div className="modal-hero">
        <HeroIcon slot={`company-${company.key}`} emoji={company.emoji} size={48} />
      </div>
      <h2>{company.name}</h2>
      <span className="tag-pill">{L(company.sector)}</span>

      <p style={{ marginTop: 14, lineHeight: 1.6 }}>{L(company.description)}</p>

      <div style={{ marginTop: 18 }}>
        <div className="stat-row" style={{ borderBottom: 'none' }}>
          <span className="stat-label">{t('analystConfidence')}</span>
          <span className="stat-value">{confidencePct}%</span>
        </div>
        <div className="confidence-bar">
          <div className="confidence-fill" style={{ width: `${confidencePct}%` }} />
        </div>
      </div>

      <div className="stat-row" style={{ marginTop: 14 }}>
        <span className="stat-label">{t('potentialUpside')}</span>
        <span className="stat-value" style={{ color: 'var(--good)' }}>+{company.upsidePct}%</span>
      </div>
      <div className="stat-row">
        <span className="stat-label">{t('potentialDownside')}</span>
        <span className="stat-value" style={{ color: 'var(--bad)' }}>−{company.downsidePct}%</span>
      </div>
      <div className="stat-row">
        <span className="stat-label">{t('volatility')}</span>
        <span className="stat-value">{L(company.volatility)}</span>
      </div>
      <div className="stat-row">
        <span className="stat-label">{t('rating')}</span>
        <span className="stat-value">{company.rating}</span>
      </div>

      <div className="modal-actions">
        <button className="btn btn-primary" onClick={onClose}>
          {t('closePopup')}
        </button>
      </div>
    </Modal>
  );
}
