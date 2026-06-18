import { useNav } from '../state/NavContext';
import { useT } from '../i18n/useT';
import { api } from '../api/api';
import { useAsync } from '../hooks/useAsync';
import { Loading, ErrorView } from '../components/StateView';
import { BackIcon } from '../components/icons/ui';

/** Deterministic fake commit hash so each patch looks git-like. */
function fakeHash(version: string): string {
  let h = 0;
  for (const ch of `bms-${version}`) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h.toString(16).padStart(7, '0').slice(0, 7);
}

export function Patches() {
  const { go } = useNav();
  const { t, L } = useT();
  const { data, loading, error, reload } = useAsync(() => api.getPatches(), []);

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">{t('patchesTitle')}</h1>
        <button className="icon-btn" aria-label={t('backToMenu')} onClick={() => go('landing')}>
          <BackIcon size={18} />
        </button>
      </div>

      {loading && <Loading />}
      {error && <ErrorView onRetry={reload} />}

      {data && (
        <div className="patch-list">
          {data.map((p) => (
            <div className="patch-card" key={p._id}>
              <div className="patch-head">
                <span className="patch-version">v{p.version}</span>
                <span className="patch-hash">commit {fakeHash(p.version)}</span>
                <span className="patch-date">{p.date}</span>
              </div>
              <div className="patch-title">{L(p.title)}</div>
              <div className="patch-msg">{L(p.message)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
