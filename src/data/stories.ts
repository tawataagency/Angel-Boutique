import type { CategoryId } from './categories';

import satinBlouseImg from '../assets/images/product_satin_blouse_1797666249400.jpg';
import ribbedCropImg from '../assets/images/product_ribbed_crop_1797666250192.jpg';
import mochaBodysuitImg from '../assets/images/product_mocha_bodysuit_1797666251442.jpg';
import cableKnitImg from '../assets/images/product_cable_knit_1797666250906.jpg';
import puffBlouseImg from '../assets/images/product_puff_blouse_1797666250570.jpg';
import linenBlouseSvg from '../assets/images/product_linen_blouse.svg';
import wrapCropSvg from '../assets/images/product_wrap_crop.svg';
import cardiganCropSvg from '../assets/images/product_cardigan_crop.svg';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  thumbnail: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-satin',
    title: 'بلوز ساتن',
    thumbnail: satinBlouseImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'درخشش ملایم ساتن با دکمه مرواریدی',
        caption: 'انتخابی لطیف و شیک برای دورهمی‌ها، قرارهای کافه‌ای و استایل نیمه‌رسمی.',
        accentLabel: 'بلوز و شومیز',
        targetProductId: 'angel-satin-blouse',
        gradientClass: 'from-[#2e1b13] via-[#5b3d2b] to-[#1d0802]',
      },
      {
        id: 'st-1-2',
        headline: 'سه رنگ گرم و هماهنگ با کمد تو',
        caption: 'نباتی شیری، رزگلد ملایم و موکا گرم — تنوع سایز و موجودی نمونه در صفحه محصول.',
        accentLabel: 'انتخاب رنگ و سایز',
        targetProductId: 'angel-satin-blouse',
        gradientClass: 'from-[#3a2015] via-[#8c5234] to-[#1d0802]',
      },
    ],
  },
  {
    id: 'story-crop',
    title: 'کراپ ترند',
    thumbnail: ribbedCropImg,
    badge: 'ترند',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کراپ کبریتی یقه قلبی تراکوتا',
        caption: 'ترکیب عالی با شلوار واید فاق‌بلند، دامن پلیسه یا زیر کت اسپرت.',
        accentLabel: 'استایل دخترانه',
        targetProductId: 'angel-ribbed-crop',
        gradientClass: 'from-[#3d2217] via-[#8c5234] to-[#1d0802]',
      },
    ],
  },
  {
    id: 'story-bodysuit',
    title: 'بادی موکا',
    thumbnail: mochaBodysuitImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'پایه شیک تمام استایل‌های روزانه',
        caption: 'بادی جذب یقه مربع موکا با تن‌خور مرتب برای لایه‌پوشی بدون چین‌خوردگی.',
        accentLabel: 'بادی زنانه',
        targetProductId: 'angel-mocha-bodysuit',
        gradientClass: 'from-[#2e1b13] via-[#5b3d2b] to-[#1d0802]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت پاییزی',
    thumbnail: cableKnitImg,
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'گرمای صمیمی بلوز گیس‌بافت اوتمیل',
        caption: 'بافت برجسته و فرم آزاد، انتخابی راحت برای روزهای خنک و استایل خیابانی.',
        accentLabel: 'بلوز بافت',
        targetProductId: 'angel-cable-knit',
        gradientClass: 'from-[#362219] via-[#6e4e3c] to-[#1d0802]',
      },
    ],
  },
  {
    id: 'story-puff',
    title: 'آستین‌پفی',
    thumbnail: puffBlouseImg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'بلوز نخی پاپیون‌دار با حس لطیف بهاری',
        caption: 'پارچه خنک پوپلین و گره جلوی یقه برای ظاهری شاد، سبک و جوان‌پسند.',
        accentLabel: 'کالکشن بهاری',
        targetProductId: 'angel-puff-blouse',
        gradientClass: 'from-[#3a241b] via-[#7a5440] to-[#1d0802]',
      },
    ],
  },
  {
    id: 'story-linen',
    title: 'شومیز لینن',
    thumbnail: linenBlouseSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'یک شومیز، چند استایل متفاوت',
        caption: 'هم به‌تنهایی و هم به‌عنوان رویه آزاد روی کراپ یا بادی بندی عالی می‌نشیند.',
        accentLabel: 'ایده ست‌کردن',
        targetProductId: 'angel-linen-blouse',
        gradientClass: 'from-[#2e1b13] via-[#6e4e3c] to-[#1d0802]',
      },
    ],
  },
  {
    id: 'story-wrap',
    title: 'کراپ گره‌ای',
    thumbnail: wrapCropSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'مدل چپ‌وراست با گره قابل تنظیم',
        caption: 'یک انتخاب جسورانه و جذاب برای ترکیب با جین آبی روشن یا شلوار کتان سفید.',
        accentLabel: 'کراپ دخترانه',
        targetProductId: 'angel-wrap-crop',
        gradientClass: 'from-[#422316] via-[#8c5234] to-[#1d0802]',
      },
    ],
  },
  {
    id: 'story-cardigan',
    title: 'ژاکت کوتاه',
    thumbnail: cardiganCropSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'کراپ بافت دکمه‌دار کرم‌رز',
        caption: 'قابل پوشیدن به‌صورت بسته مثل یک بلوز بافت یا باز روی بادی مشکی.',
        accentLabel: 'ترکیب دوحالته',
        targetProductId: 'angel-cardigan-crop',
        gradientClass: 'from-[#331e15] via-[#6e4e3c] to-[#1d0802]',
      },
    ],
  },
];
