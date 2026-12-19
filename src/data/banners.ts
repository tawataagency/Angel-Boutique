import type { CategoryId } from './categories';

import heroAngelImg from '../assets/images/hero_angel_boutique_1797666251218.jpg';
import satinBlouseImg from '../assets/images/product_satin_blouse_1797666249400.jpg';
import ribbedCropImg from '../assets/images/product_ribbed_crop_1797666250192.jpg';
import mochaBodysuitImg from '../assets/images/product_mocha_bodysuit_1797666251442.jpg';
import cableKnitImg from '../assets/images/product_cable_knit_1797666250906.jpg';
import puffBlouseImg from '../assets/images/product_puff_blouse_1797666250570.jpg';
import cardiganCropSvg from '../assets/images/product_cardigan_crop.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
  isLightText?: boolean;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-new-season',
    eyebrow: 'کالکشن منتخب آنجل بوتیک',
    title: 'استایل دخترانه، مدرن و قابل ست',
    subtitle: 'ترکیب بلوزهای لطیف، کراپ‌های ترند، بادی‌های جذب و بافت‌های گرم — شیک، راحت و به سبک تو',
    ctaLabel: 'مشاهده کالکشن',
    targetCategory: 'all',
    image: heroAngelImg,
    gradientBg: 'from-[#2e1b13] via-[#5b3d2b] to-[#dfa27d]',
  },
  {
    id: 'slide-satin',
    eyebrow: 'بلوز و شومیز‌های خاص',
    title: 'درخشش ملایم بلوزهای ساتن و آستین‌پفی',
    subtitle: 'تن‌خور آزاد، دکمه‌های مرواریدی و رنگ‌های خنثی و گرم برای استایل مهمانی و روزمره',
    ctaLabel: 'مشاهده بلوز ساتن',
    targetProductId: 'angel-satin-blouse',
    image: satinBlouseImg,
    gradientBg: 'from-[#3a2419] via-[#6e4a35] to-[#dfa27d]',
  },
  {
    id: 'slide-knit',
    eyebrow: 'روزهای خنک و لایه‌پوشی',
    title: 'بافت‌های گیس‌بافت و بادی‌های موکا',
    subtitle: 'با ترکیب بافت‌های نرم و بادی‌های خوش‌فرم، استایل پاییزی و کژوال خودت را کامل کن',
    ctaLabel: 'مشاهده بلوزهای بافت',
    targetCategory: 'knits',
    image: cableKnitImg,
    gradientBg: 'from-[#342016] via-[#5b3d2b] to-[#e3aa89]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-blouses',
    tag: 'ظریف و خوش‌فرم',
    title: 'بلوز و شومیز',
    subtitle: 'ساتن، نخی و آستین‌پفی',
    categoryId: 'blouses',
    image: puffBlouseImg,
    surfaceGradient: 'from-[#e7c4ae] via-[#e3aa89] to-[#dfa27d]',
    isLightText: false,
  },
  {
    id: 'quad-crops',
    tag: 'ترند دخترانه',
    title: 'کراپ‌های روزمره',
    subtitle: 'کبریتی، گره‌ای و دکمه‌دار',
    categoryId: 'crops',
    image: ribbedCropImg,
    surfaceGradient: 'from-[#dfa27d] via-[#d7966e] to-[#c9855c]',
    isLightText: false,
  },
  {
    id: 'quad-bodysuits',
    tag: 'پایه ست کردن',
    title: 'بادی‌های جذب',
    subtitle: 'مرتب برای زیر کت و جین',
    categoryId: 'bodysuits',
    image: mochaBodysuitImg,
    surfaceGradient: 'from-[#e3aa89] via-[#dfa27d] to-[#d4926a]',
    isLightText: false,
  },
  {
    id: 'quad-knits',
    tag: 'گرم و صمیمی',
    title: 'بلوز و ژاکت بافت',
    subtitle: 'گیس‌بافت و یقه‌اسکی',
    categoryId: 'knits',
    image: cardiganCropSvg,
    surfaceGradient: 'from-[#eed5c4] via-[#e7c4ae] to-[#dfa27d]',
    isLightText: false,
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 's-casual', name: 'Casual Chic', subtitle: 'استایل کژوال روزمره' },
  { id: 's-minimal', name: 'Soft Minimal', subtitle: 'طراحی مینیمال و گرم' },
  { id: 's-trend', name: 'Daily Trend', subtitle: 'مدل‌های به‌روز دخترانه' },
  { id: 's-layer', name: 'Easy Layer', subtitle: 'مناسب لایه‌پوشی چهارفصل' },
  { id: 's-neutral', name: 'Earth Palette', subtitle: 'طیف کرم، موکا و تراکوتا' },
  { id: 's-soft', name: 'Cozy Knit', subtitle: 'بافت‌های نرم و راحت' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 's-satin', name: 'Silk Touch', subtitle: 'بلوزهای لطیف و ساتن' },
  { id: 's-crop', name: 'Crop Edit', subtitle: 'کراپ‌های جوان‌پسند' },
  { id: 's-body', name: 'Body Base', subtitle: 'بادی‌های خوش‌فرم و جذب' },
  { id: 's-cafe', name: 'Cafe Look', subtitle: 'استایل قرارهای دوستانه' },
  { id: 's-mix', name: 'Mix & Match', subtitle: 'ست کردن سریع و آسان' },
  { id: 's-angel', name: 'Angel Edit', subtitle: 'منتخب فصلی آنجل بوتیک' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-blouses',
    title: 'بلوزهای لطیف و استایل‌های مهمانی',
    subtitle: 'از ساتن مرواریدی تا آستین‌پفی دخترانه',
    categoryId: 'blouses',
    image: satinBlouseImg,
  },
  {
    id: 'spot-crops-body',
    title: 'کراپ و بادی‌های ترند قابل ست',
    subtitle: 'ایده‌آل برای ترکیب با شلوار واید و کت',
    categoryId: 'crops',
    image: ribbedCropImg,
  },
];
