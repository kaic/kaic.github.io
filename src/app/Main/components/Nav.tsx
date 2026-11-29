import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { LanguageSwitcher } from '@src/LanguagueSwitcher';
import { ThemeToggle } from '@src/theme/ThemeToggle';

const navList = [
  { id: 1, name: 'projects', link: 'projects' },
  { id: 2, name: 'articles', link: 'articles' },
  { id: 3, name: 'about', link: 'about' },
  { id: 4, name: 'contact', link: 'contact' },
];

// The page is a single scroll: the section named in the URL hash is "current".
const useCurrentSection = () => {
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const sync = () => setCurrent(window.location.hash.slice(1));
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  return current;
};

export const Nav = () => {
  const t = useTranslations('Home.Main');
  const current = useCurrentSection();

  return (
    <div className='flex flex-col items-end'>
      <div className='mb-2 flex flex-wrap items-center justify-end gap-2'>
        <ThemeToggle />
        <LanguageSwitcher />
      </div>
      <nav aria-label={t('nav.label')}>
        <ul className='flex items-center gap-2 sm:gap-4 md:gap-6'>
          {navList.map(nav => (
            <li
              key={nav.id}
              className='text-center min-w-[60px] sm:min-w-[80px]'
            >
              <a
                href={`#${nav.link}`}
                aria-current={current === nav.link ? 'location' : undefined}
                className='text-accent-text hover:opacity-80 transition-opacity active:text-ink px-0.5 sm:px-1 py-1 text-sm sm:text-base font-medium inline-block relative after:content-[""] after:absolute after:w-0 after:h-0.5 after:bg-accent after:left-1/2 after:-translate-x-1/2 after:-bottom-0.5 after:transition-all hover:after:w-full aria-[current=location]:after:w-full'
              >
                {t(`nav.${nav.name}`)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};
