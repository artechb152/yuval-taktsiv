import { useNav } from '../state/NavContext';
import { useT } from '../i18n/useT';
import { BackIcon } from '../components/icons/ui';

const ROLES = [
  {
    role: { en: 'Visionary, Game Director & Chief Budget Officer', he: 'בעל החזון, במאי המשחק וסמנכ״ל תקציבים ראשי' },
    name: 'Yuval',
  },
  {
    role: { en: 'Code Monkey, Bug Author & Apologist', he: 'קוף קוד, יוצר באגים ומתנצל מקצועי' },
    name: 'Claude Code',
  },
  {
    role: { en: 'Chief Bird-Poop Officer (CBPO)', he: 'מנהל צואת הציפורים הראשי' },
    name: 'A Pigeon',
  },
  {
    role: { en: 'Head of Making Numbers Go Down', he: 'ראש מחלקת ״שהמספרים ירדו״' },
    name: 'The Overdraft Gods',
  },
  {
    role: { en: 'Financial Advisor (do not trust)', he: 'יועץ פיננסי (לא לסמוך עליו)' },
    name: 'LunaMoon Rockets 🚀',
  },
];

export function Credits() {
  const { go } = useNav();
  const { t, L, lang } = useT();

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">{t('creditsTitle')}</h1>
        <button className="icon-btn" aria-label={t('backToMenu')} onClick={() => go('landing')}>
          <BackIcon size={18} />
        </button>
      </div>

      <div className="panel credits-body">
        <p>
          {lang === 'he'
            ? 'מנהל התקציב: סימולטור הופק באהבה (ובמינוס קל) על ידי'
            : 'Budget Manager Simulator was lovingly produced (slightly over budget) by'}
        </p>

        {ROLES.map((r, i) => (
          <p key={i}>
            <span className="credits-role">{L(r.role)}:</span>{' '}
            <span className="credits-name">{r.name}</span>
          </p>
        ))}

        <div style={{ marginTop: 24 }}>
          <span className="credits-name">Yuval</span>
          <span className="credits-role"> {lang === 'he' ? 'בשיתוף פעולה עם' : 'in collaboration with'} </span>
          <span className="credits-name">Claude Code</span>
          <span className="credits-heart" style={{ display: 'block' }}>🤝🤖</span>
        </div>

        <p className="credits-role" style={{ marginTop: 18, fontSize: '0.85rem' }}>
          {lang === 'he'
            ? 'אף ארנק אמיתי לא נפגע במהלך הפיתוח. כמה ארנקים וירטואליים סבלו קשות.'
            : 'No real wallets were harmed in development. Several virtual ones suffered greatly.'}
        </p>
      </div>
    </div>
  );
}
