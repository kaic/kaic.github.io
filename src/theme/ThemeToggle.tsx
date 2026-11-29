import { useEffect, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { THEME_STORAGE_KEY, type Theme } from './theme';

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => observer.disconnect();
};

const getSnapshot = (): Theme =>
  document.documentElement.getAttribute('data-theme') === 'light'
    ? 'light'
    : 'dark';

// Matches the static fallback in _document.tsx
const getServerSnapshot = (): Theme => 'dark';

const syncThemeColor = () => {
  const surface = getComputedStyle(document.documentElement)
    .getPropertyValue('--surface-page')
    .trim();
  if (!surface) return;

  let meta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]'
  );
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }
  meta.content = surface;
};

const iconProps = {
  'aria-hidden': true,
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export const ThemeToggle = () => {
  const t = useTranslations('Home.Main.theme');
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(syncThemeColor, [theme]);

  const choose = (next: Theme) => {
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the theme still applies.
    }
  };

  const buttonClass = 'inline-flex items-center justify-center';

  return (
    <div className='mm-segmented' role='group' aria-label={t('label')}>
      <button
        type='button'
        className={buttonClass}
        aria-pressed={theme === 'light'}
        aria-label={t('light')}
        onClick={() => choose('light')}
      >
        <svg {...iconProps}>
          <circle cx='12' cy='12' r='4' />
          <path d='M12 2v2' />
          <path d='M12 20v2' />
          <path d='m4.93 4.93 1.41 1.41' />
          <path d='m17.66 17.66 1.41 1.41' />
          <path d='M2 12h2' />
          <path d='M20 12h2' />
          <path d='m6.34 17.66-1.41 1.41' />
          <path d='m19.07 4.93-1.41 1.41' />
        </svg>
      </button>
      <button
        type='button'
        className={buttonClass}
        aria-pressed={theme === 'dark'}
        aria-label={t('dark')}
        onClick={() => choose('dark')}
      >
        <svg {...iconProps}>
          <path d='M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' />
        </svg>
      </button>
    </div>
  );
};
