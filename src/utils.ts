export const sanitizeString = (str: string) =>
  str.replace(/https:\/\//g, '').replace(/mailto:/g, '');

// Types for articles and sources
export interface IReadSource {
  url: string;
  platform: string;
}

export interface IArticle {
  title: string;
  description?: string;
  date: string;
  sources: IReadSource[];
}

// Types for projects
export interface IProjectLink {
  url: string;
  label: string;
  type: 'github' | 'demo' | 'website' | 'download';
}

export interface IProject {
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  status: 'active' | 'archived' | 'in-development';
  technologies: string[];
  links: IProjectLink[];
  featured?: boolean;
  repo?: string;
}

export const formatArticleDate = (
  dateString: string,
  locale: string = 'en'
): string => {
  // Adding T12:00:00 to ensure the date is interpreted at noon in local timezone
  // This prevents timezone issues where dates can appear as the previous day
  const date = new Date(`${dateString}T12:00:00`);
  // Map the locale to the correct format for Intl.DateTimeFormat
  const dateLocale = locale === 'pt-br' ? 'pt-BR' : 'en-US';

  return new Intl.DateTimeFormat(dateLocale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

// Shared style for external link buttons. Platform identity lives in the icon,
// never in the button colour.
export const linkButtonStyle =
  'bg-surface-raised text-ink border-line hover:bg-surface-strong';

export const addReferer = (url: string): string => {
  try {
    const urlObj = new URL(url);
    urlObj.searchParams.set('ref', 'kaic.me');
    return urlObj.toString();
  } catch {
    return url;
  }
};
