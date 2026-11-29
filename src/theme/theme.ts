export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'mm-theme';

/**
 * Runs synchronously in <head> before the first paint, so the page never
 * flashes the wrong theme. Order: saved choice, OS preference, dark.
 */
export const themeInitScript = `(function(){try{var d=document.documentElement;var s=localStorage.getItem('${THEME_STORAGE_KEY}');var t=s==='light'||s==='dark'?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');d.setAttribute('data-theme',t);}catch(e){}})();`;
