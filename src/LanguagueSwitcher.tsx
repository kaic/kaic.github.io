import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';

// Função getStaticProps foi movida para o arquivo onde o componente é utilizado

export const LanguageSwitcher = () => {
  const currentLocale = useLocale();
  const [mounted, setMounted] = useState(false);

  // Evita problemas de hidratação
  useEffect(() => {
    setMounted(true);
  }, []);

  // Renderiza um placeholder com a mesma estrutura durante SSR
  if (!mounted) {
    return (
      <div className='flex items-center space-x-3 text-center p-1 rounded-control bg-surface-sunken'>
        <span className='text-xs font-medium px-2 py-1 rounded-control text-ink-secondary'>
          EN
        </span>
        <span className='text-ink-tertiary'>|</span>
        <span className='text-xs font-medium px-2 py-1 rounded-control text-ink-secondary'>
          PT-BR
        </span>
      </div>
    );
  }

  const switchLocale = (newLocale: string) => {
    window.changeLanguage(newLocale);
  };

  return (
    <div className='flex items-center space-x-3 text-center p-1 rounded-control bg-surface-sunken'>
      <button
        onClick={() => switchLocale('en')}
        className={`text-xs font-medium px-2 py-1 rounded-control transition-all duration-200 ${
          currentLocale === 'en'
            ? 'text-accent-text'
            : 'text-ink-secondary hover:text-ink'
        }`}
        aria-label='Switch to English'
      >
        EN
      </button>
      <span className='text-ink-tertiary'>|</span>
      <button
        onClick={() => switchLocale('pt-br')}
        className={`text-xs font-medium px-2 py-1 rounded-control transition-all duration-200 ${
          currentLocale === 'pt-br'
            ? 'text-accent-text'
            : 'text-ink-secondary hover:text-ink'
        }`}
        aria-label='Mudar para Português'
      >
        PT-BR
      </button>
    </div>
  );
};
