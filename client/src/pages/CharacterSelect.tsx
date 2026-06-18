import { useState } from 'react';
import { useNav } from '../state/NavContext';
import { useGame } from '../state/GameContext';
import { useT } from '../i18n/useT';
import { api } from '../api/api';
import { useAsync } from '../hooks/useAsync';
import { Loading, ErrorView } from '../components/StateView';
import { CharacterCard } from '../components/CharacterCard';
import { CharacterInfoModal } from '../components/CharacterInfoModal';
import { BackIcon } from '../components/icons/ui';
import type { Profile } from '../types';

export function CharacterSelect() {
  const { go } = useNav();
  const { startGame } = useGame();
  const { t } = useT();
  const [openProfile, setOpenProfile] = useState<Profile | null>(null);

  // Load characters and companies together (companies are needed once a game starts).
  const { data, loading, error, reload } = useAsync(
    async () => ({
      profiles: await api.getProfiles(),
      companies: await api.getCompanies(),
    }),
    []
  );

  const handleSelect = (profile: Profile) => {
    if (!data) return;
    startGame(profile, data.companies);
    go('play');
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t('chooseCharacter')}</h1>
          <p className="credits-role">{t('chooseSubtitle')}</p>
        </div>
        <button className="icon-btn" aria-label={t('backToMenu')} onClick={() => go('landing')}>
          <BackIcon size={18} />
        </button>
      </div>

      {loading && <Loading />}
      {error && <ErrorView onRetry={reload} />}

      {data && (
        <div className="char-grid">
          {data.profiles.map((p) => (
            <CharacterCard key={p.key} profile={p} onOpen={() => setOpenProfile(p)} />
          ))}
        </div>
      )}

      {openProfile && (
        <CharacterInfoModal
          profile={openProfile}
          onClose={() => setOpenProfile(null)}
          onSelect={() => handleSelect(openProfile)}
        />
      )}
    </div>
  );
}
