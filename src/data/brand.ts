export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primaryInk: string;
  primaryText: string;
  primarySoft: string;
  secondary: string;
  accentLight: string;
  band: string;
  bandMid: string;
  bandInk: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  mediaBg: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'angel_boutique',
  persianName: 'آنجل بوتیک',
  latinName: 'ANGEL BOUTIQUE',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'شیک، راحت و به سبک دخترانه تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی آنجل بوتیک برای نمایش مجموعه منتخب بلوز، کراپ، بادی و بلوز بافت زنانه و دخترانه؛ با تمرکز بر استایل‌های کژوال، روزمره، ترندهای روز و قابلیت ست کردن آسان.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، مشخصات و وضعیت موجودی نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/367412007_990026092060645_2542351710549688927_n_38d0c76f.jpg`,
  palette: {
    primary: '#dfa27d',
    primaryHover: '#d28f67',
    primaryInk: '#1d0802',
    primaryText: '#8c5234',
    primarySoft: 'rgba(223, 162, 125, 0.24)',
    secondary: '#5b3d2b',
    accentLight: '#e7c4ae',
    band: '#dfa27d',
    bandMid: '#e3aa89',
    bandInk: '#1d0802',
    background: '#f6eee3',
    surface: '#ffffff',
    surfaceAlt: '#efe2d3',
    mediaBg: '#f6eee3',
    text: '#1d0802',
    muted: '#6e4e3c',
    border: '#e7c4ae',
    dark: '#1d0802',
    darkElevated: '#2e1b13',
  },
  searchKeywords: [
    'بلوز ساتن',
    'کراپ کبریتی',
    'بادی آستین‌بلند',
    'بلوز بافت',
    'بلوز آستین‌پفی',
    'کراپ دکمه‌دار',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-ink', palette.primaryInk);
  root.style.setProperty('--brand-primary-text', palette.primaryText);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-accent-light', palette.accentLight);
  root.style.setProperty('--brand-band', palette.band);
  root.style.setProperty('--brand-band-mid', palette.bandMid);
  root.style.setProperty('--brand-band-ink', palette.bandInk);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-media-bg', palette.mediaBg);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
