import type { Profile } from '../types';
import { useT } from '../i18n/useT';
import { upcomingBills, signedMoney } from '../game/engine';

/**
 * The "Bills Due" side panel: every known upcoming fixed bill with its amount
 * and how soon it lands. Lets the player see the pain coming and budget for it.
 */
export function BillsPanel({ profile, day }: { profile: Profile; day: number }) {
  const { t, L } = useT();
  const upcoming = upcomingBills(profile, Math.max(1, day));

  const whenLabel = (dueDay: number) => {
    const diff = dueDay - day;
    if (diff <= 0) return t('dueToday');
    return t('dueInDays').replace('{n}', String(diff));
  };

  return (
    <div className="bills-panel">
      <div className="bills-title">{t('billsDue')}</div>
      {upcoming.length === 0 && <div className="bills-empty">{t('noBills')}</div>}
      <div className="bills-list">
        {upcoming.map((u) => {
          const soon = u.day - day <= 1;
          return (
            <div key={u.bill.key} className={`bill-row ${soon ? 'soon' : ''}`}>
              <div className="bill-main">
                <span className="bill-name">{L(u.bill.label)}</span>
                <span className="bill-when">{`${t('day')} ${u.day} · ${whenLabel(u.day)}`}</span>
              </div>
              <span className="bill-amount">{signedMoney(-u.amount)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
