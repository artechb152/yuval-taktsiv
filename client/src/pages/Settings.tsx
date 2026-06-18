import { useNav } from '../state/NavContext';
import { useSettings } from '../state/SettingsContext';
import { useT } from '../i18n/useT';
import type { StringKey } from '../i18n/strings';
import { BackIcon } from '../components/icons/ui';

function VolumeRow({ labelKey, value, onChange }: { labelKey: StringKey; value: number; onChange: (v: number) => void }) {
  const { t } = useT();
  return (
    <div className="setting-row">
      <label>{t(labelKey)}</label>
      <input
        className="slider"
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <span className="slider-val">{Math.round(value * 100)}%</span>
    </div>
  );
}

export function Settings() {
  const { go } = useNav();
  const { t } = useT();
  const s = useSettings();

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">{t('settingsTitle')}</h1>
        <button className="icon-btn" aria-label={t('backToMenu')} onClick={() => go('landing')}>
          <BackIcon size={18} />
        </button>
      </div>

      <div className="panel">
        {/* Audio */}
        <div className="settings-group">
          <h3>{t('audio')}</h3>
          <div className="setting-row">
            <label>{t('muteAll')}</label>
            <button
              className={`switch ${s.muted ? 'on' : ''}`}
              aria-pressed={s.muted}
              onClick={() => s.set('muted', !s.muted)}
            />
          </div>
          <VolumeRow labelKey="masterVolume" value={s.masterVolume} onChange={(v) => s.set('masterVolume', v)} />
          <VolumeRow labelKey="musicVolume" value={s.musicVolume} onChange={(v) => s.set('musicVolume', v)} />
          <VolumeRow labelKey="sfxVolume" value={s.sfxVolume} onChange={(v) => s.set('sfxVolume', v)} />
        </div>

        {/* Display */}
        <div className="settings-group">
          <h3>{t('display')}</h3>
          <div className="setting-row">
            <label>{t('brightness')}</label>
            <input
              className="slider"
              type="range"
              min={0.5}
              max={1.5}
              step={0.01}
              value={s.brightness}
              onChange={(e) => s.set('brightness', Number(e.target.value))}
            />
            <span className="slider-val">{Math.round(s.brightness * 100)}%</span>
          </div>
        </div>

        {/* Language */}
        <div className="settings-group">
          <h3>{t('language')}</h3>
          <div className="setting-row">
            <label>{t('language')}</label>
            <div className="toggle-group">
              <button
                className={`toggle-btn ${s.lang === 'en' ? 'active' : ''}`}
                onClick={() => s.set('lang', 'en')}
              >
                {t('english')}
              </button>
              <button
                className={`toggle-btn ${s.lang === 'he' ? 'active' : ''}`}
                onClick={() => s.set('lang', 'he')}
              >
                {t('hebrew')}
              </button>
            </div>
          </div>
        </div>

        <p className="center-msg" style={{ marginTop: 0 }}>
          {t('settingsSaved')}
        </p>
      </div>
    </div>
  );
}
