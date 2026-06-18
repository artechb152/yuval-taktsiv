/**
 * Renders a character/company "hero" icon. If you've dropped a matching file
 * into src/assets/icons/ (e.g. char-freelancer.svg or company-lunamoon.png),
 * it's used. Otherwise it falls back to the original emoji — so the game looks
 * fine before you've drawn anything, and each icon you add lights up instantly.
 *
 * Expected filenames:  char-<profileKey>.{svg,png}   company-<companyKey>.{svg,png}
 */

// Vite resolves these at build time into a { path: url } map. Empty folder → {}.
const iconModules = import.meta.glob('../assets/icons/*.{svg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

// Index by bare filename without extension, e.g. "char-freelancer" -> url.
const iconByName: Record<string, string> = {};
for (const [path, url] of Object.entries(iconModules)) {
  const file = path.split('/').pop() ?? '';
  const name = file.replace(/\.(svg|png)$/i, '');
  iconByName[name] = url;
}

export function HeroIcon({
  slot,
  emoji,
  size = 56,
  className,
}: {
  /** e.g. "char-freelancer" or "company-lunamoon" */
  slot: string;
  emoji: string;
  size?: number;
  className?: string;
}) {
  const url = iconByName[slot];
  if (url) {
    return (
      <img
        src={url}
        alt=""
        width={size}
        height={size}
        className={className}
        style={{ objectFit: 'contain', display: 'block' }}
      />
    );
  }
  // Emoji fallback.
  return (
    <span className={className} style={{ fontSize: size * 0.8, lineHeight: 1, display: 'inline-block' }}>
      {emoji}
    </span>
  );
}
