import { useTranslations } from 'next-intl';

export const About = () => {
  const t = useTranslations('Home.About');

  // Split the paragraph into sections based on newlines
  const paragraphs = t('paragraph').split('\n\n');

  return (
    <article id='about'>
      <div className='max-w-4xl mx-auto p-6 pb-16 md:p-12 lg:p-20'>
        <h2 className='font-serif text-2xl font-medium text-accent-text text-left mb-8'>
          {t('section-name')}
        </h2>

        <div className='space-y-6'>
          {paragraphs.map((paragraph, index) => (
            <p key={index} className='mm-reading'>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
};
