import { useT } from '../i18n/useT';

/** Shared loading spinner. */
export function Loading() {
  const { t } = useT();
  return (
    <div className="center-msg">
      <div className="spinner" style={{ margin: '0 auto 12px' }} />
      {t('loading')}
    </div>
  );
}

/** Shared error box with a retry button (used when the API can't be reached). */
export function ErrorView({ onRetry }: { onRetry?: () => void }) {
  const { t } = useT();
  return (
    <div className="center-msg">
      <div className="error-box">
        <p>{t('connectionError')}</p>
        {onRetry && (
          <button className="btn" onClick={onRetry}>
            {t('retry')}
          </button>
        )}
      </div>
    </div>
  );
}
