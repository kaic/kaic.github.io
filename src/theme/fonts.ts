import {
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  IBM_Plex_Sans_Condensed,
  Source_Serif_4,
} from 'next/font/google';

export const sourceSerif = Source_Serif_4({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-source-serif',
});

export const plexSans = IBM_Plex_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-plex-sans',
});

export const plexCondensed = IBM_Plex_Sans_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['600'],
  display: 'swap',
  preload: false,
  variable: '--font-plex-condensed',
});

export const plexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400'],
  display: 'swap',
  preload: false,
  variable: '--font-plex-mono',
});

export const fontVariables = [
  sourceSerif.variable,
  plexSans.variable,
  plexCondensed.variable,
  plexMono.variable,
].join(' ');
