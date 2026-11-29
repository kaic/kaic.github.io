import { useLocale, useTranslations } from 'next-intl';

const LANGUAGES = [
  { code: 'en', label: 'EN', lang: 'en', aria: 'Switch to English' },
  {
    code: 'pt-br',
    label: 'PT-BR',
    lang: 'pt-BR',
    aria: 'Mudar para Português',
  },
] as const;

export const LanguageSwitcher = () => {
  const currentLocale = useLocale();
  const t = useTranslations('Home.Main');

  return (
    <div className='mm-segmented' role='group' aria-label={t('language')}>
      {LANGUAGES.map(language => (
        <button
          key={language.code}
          type='button'
          lang={language.lang}
          aria-pressed={currentLocale === language.code}
          aria-label={language.aria}
          onClick={() => window.changeLanguage(language.code)}
        >
          {language.label}
        </button>
      ))}
    </div>
  );
};
