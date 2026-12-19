import type { CategoryId } from './categories';

import satinBlouseImg from '../assets/images/product_satin_blouse_1797666249400.jpg';
import ribbedCropImg from '../assets/images/product_ribbed_crop_1797666250192.jpg';
import mochaBodysuitImg from '../assets/images/product_mocha_bodysuit_1797666251442.jpg';
import cableKnitImg from '../assets/images/product_cable_knit_1797666250906.jpg';
import puffBlouseImg from '../assets/images/product_puff_blouse_1797666250570.jpg';
import linenBlouseSvg from '../assets/images/product_linen_blouse.svg';
import wrapCropSvg from '../assets/images/product_wrap_crop.svg';
import strapBodysuitSvg from '../assets/images/product_strap_bodysuit.svg';
import turtleneckKnitSvg from '../assets/images/product_turtleneck_knit.svg';
import cardiganCropSvg from '../assets/images/product_cardigan_crop.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'angel-satin-blouse',
    title: 'بلوز ساتن دراپه دکمه‌مرواریدی آنجل (نمونه)',
    englishModel: 'Pearl Satin Blouse',
    brandName: 'ANGEL BOUTIQUE',
    categoryId: 'blouses',
    categoryLabel: 'بلوز و شومیز',
    image: satinBlouseImg,
    gallery: [satinBlouseImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'بلوز لطیف با درخشش ملایم ساتن و دکمه‌های مرواریدی؛ مناسب ست کردن با شلوار پارچه‌ای یا جین راسته.',
    fullDescription:
      'این مدل نمونه برای نمایش تنوع رنگ و سایز بلوزهای مجلسی و روزمره در آنجل بوتیک طراحی شده است. ایستایی آزاد، مچ دکمه‌دار و لطافت پارچه، انتخابی شیک و جوان‌پسند برای مهمانی و قرارهای دوستانه می‌سازد. اطلاعات، قیمت‌ها و موجودی نمایشی هستند.',
    variants: [
      {
        id: 'satin-ivory-s',
        label: 'نباتی شیری · سایز S',
        colorName: 'نباتی شیری',
        colorHex: '#f1e7d8',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'S (مناسب ۳۶ تا ۳۸)',
        price: 890000,
        originalPrice: 1050000,
        stock: 7,
        image: satinBlouseImg,
      },
      {
        id: 'satin-ivory-m',
        label: 'نباتی شیری · سایز M',
        colorName: 'نباتی شیری',
        colorHex: '#f1e7d8',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'M (مناسب ۳۸ تا ۴۰)',
        price: 890000,
        originalPrice: 1050000,
        stock: 5,
        image: satinBlouseImg,
      },
      {
        id: 'satin-rose-m',
        label: 'رزگلد ملایم · سایز M',
        colorName: 'رزگلد ملایم',
        colorHex: '#d9a792',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'M (مناسب ۳۸ تا ۴۰)',
        price: 920000,
        stock: 4,
        image: satinBlouseImg,
      },
      {
        id: 'satin-mocha-l',
        label: 'موکا گرم · سایز L',
        colorName: 'موکا گرم',
        colorHex: '#7d5a4b',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'L (مناسب ۴۰ تا ۴۲)',
        price: 920000,
        stock: 0,
        image: satinBlouseImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن مات لطیف با ریزش نرم' },
      { label: 'قواره و تن‌خور', value: 'آزاد و خوش‌فرم (Relaxed Fit)' },
      { label: 'نوع یقه و آستین', value: 'یقه گرد ساده · آستین بلند با مچ دکمه‌دار' },
      { label: 'قد لباس (تقریبی)', value: '۶۲ تا ۶۵ سانتی‌متر بسته به سایز' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشوی ملایم با آب سرد و اتو با بخار کم' },
    ],
    faqs: [
      {
        question: 'این بلوز با چه شلواری زیباتر ست می‌شود؟',
        answer: 'برای استایل نیمه‌رسمی با شلوار پارچه‌ای بگ کرم یا قهوه‌ای و برای استایل روزمره با جین آبی روشن ترکیب جذابی می‌سازد.',
      },
      {
        question: 'آیا مشخصات و موجودی نمایش‌داده‌شده واقعی است؟',
        answer: 'خیر، این نسخه پیش‌نمایش طراحی است و سایزبندی، قیمت و تعداد موجودی صرفاً به‌صورت نمونه ثبت شده‌اند.',
      },
    ],
  },
  {
    id: 'angel-ribbed-crop',
    title: 'کراپ کبریتی یقه قلبی تراکوتا آنجل (نمونه)',
    englishModel: 'Sweetheart Rib Crop',
    brandName: 'ANGEL BOUTIQUE',
    categoryId: 'crops',
    categoryLabel: 'کراپ دخترانه',
    image: ribbedCropImg,
    gallery: [ribbedCropImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند فصل',
    bestSellerRank: 2,
    shortDescription:
      'کراپ کشی کبریتی با یقه قلبی ترند و رنگ تراکوتا؛ ایده‌آل برای استایل‌های کژوال و دخترانه.',
    fullDescription:
      'کراپ کبریتی یقه قلبی با بافت راه‌راه ریز و انعطاف‌پذیری بالا، به‌راحتی روی تن می‌نشیند و با شلوار موم‌فیت، واید یا دامن پلیسه به‌سادگی ست می‌شود. داده‌ها و قیمت‌های درج‌شده نمایشی هستند.',
    variants: [
      {
        id: 'crop-terracotta-s',
        label: 'تراکوتا رز · سایز S',
        colorName: 'تراکوتا رز',
        colorHex: '#c47b63',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'S (مناسب ۳۴ تا ۳۶)',
        price: 485000,
        originalPrice: 560000,
        stock: 11,
        image: ribbedCropImg,
      },
      {
        id: 'crop-terracotta-m',
        label: 'تراکوتا رز · سایز M',
        colorName: 'تراکوتا رز',
        colorHex: '#c47b63',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'M (مناسب ۳۸ تا ۴۰)',
        price: 485000,
        originalPrice: 560000,
        stock: 8,
        image: ribbedCropImg,
      },
      {
        id: 'crop-cream-free',
        label: 'کرمی روشن · فری‌سایز',
        colorName: 'کرمی روشن',
        colorHex: '#efe5d8',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Free (کشسانی ۳۶ تا ۴۰)',
        price: 495000,
        stock: 6,
        image: ribbedCropImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ‌پنبه کبریتی کشسان' },
      { label: 'قواره و تن‌خور', value: 'جذب و کشسان (Slim Fit)' },
      { label: 'نوع یقه', value: 'یقه مربع قلبی دخترانه' },
      { label: 'قد لباس (تقریبی)', value: '۴۰ تا ۴۲ سانتی‌متر' },
      { label: 'مناسب برای', value: 'استایل روزمره، زیر کت و دورهمی دوستانه' },
    ],
    faqs: [
      {
        question: 'آیا پارچه کشسانی مناسبی دارد؟',
        answer: 'در این مدل نمونه از بافت کبریتی کشسان برای راحتی حرکت و تن‌خور مرتب استفاده شده است.',
      },
    ],
  },
  {
    id: 'angel-mocha-bodysuit',
    title: 'بادی آستین‌بلند یقه مربع موکا آنجل (نمونه)',
    englishModel: 'Square-Neck Bodysuit',
    brandName: 'ANGEL BOUTIQUE',
    categoryId: 'bodysuits',
    categoryLabel: 'بادی زنانه',
    image: mochaBodysuitImg,
    gallery: [mochaBodysuitImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'بادی جذب آستین‌بلند با یقه مربع کلاسیک و رنگ موکا؛ پایه‌ای شیک برای تمام استایل‌های روزانه.',
    fullDescription:
      'یک بادی خوش‌دوخت با رنگ قهوه‌ای موکا به‌آسانی در ترکیب با کت بلیزر، شلوار فاق‌بلند و اکسسوری‌های طلایی می‌درخشد و ظاهر لباس را همیشه مرتب نگه می‌دارد. مشخصات و قیمت‌ها صرفاً نمونه طراحی هستند.',
    variants: [
      {
        id: 'body-mocha-s',
        label: 'موکا تیره · سایز S',
        colorName: 'موکا تیره',
        colorHex: '#4f382f',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'S (مناسب ۳۶ تا ۳۸)',
        price: 590000,
        originalPrice: 690000,
        stock: 9,
        image: mochaBodysuitImg,
      },
      {
        id: 'body-mocha-m',
        label: 'موکا تیره · سایز M',
        colorName: 'موکا تیره',
        colorHex: '#4f382f',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'M (مناسب ۳۸ تا ۴۰)',
        price: 590000,
        originalPrice: 690000,
        stock: 10,
        image: mochaBodysuitImg,
      },
      {
        id: 'body-black-m',
        label: 'مشکی کلاسیک · سایز M',
        colorName: 'مشکی کلاسیک',
        colorHex: '#1f1b1a',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'M (مناسب ۳۸ تا ۴۰)',
        price: 590000,
        stock: 7,
        image: mochaBodysuitImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ویسکوز پنبه نرم با کشسانی متعادل' },
      { label: 'نوع بسته‌شدن', value: 'قزن فلزی نرم در قسمت زیرین' },
      { label: 'یقه و آستین', value: 'یقه مربع باز · آستین بلند جذب' },
      { label: 'مناسب فصل', value: 'بهار، پاییز و لایه‌پوشی زمستانه' },
    ],
    faqs: [
      {
        question: 'بادی آستین‌بلند برای زیر کت مناسب است؟',
        answer: 'بله، به دلیل تن‌خور یکدست و عدم جمع‌شدن پارچه در کمر، یکی از کاربردی‌ترین گزینه‌ها برای زیر بلیزر و پالتو است.',
      },
    ],
  },
  {
    id: 'angel-cable-knit',
    title: 'بلوز بافت گیس‌بافت کرم‌اوتمیل آنجل (نمونه)',
    englishModel: 'Oatmeal Cable Knit',
    brandName: 'ANGEL BOUTIQUE',
    categoryId: 'knits',
    categoryLabel: 'بلوز بافت',
    image: cableKnitImg,
    gallery: [cableKnitImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب',
    bestSellerRank: 4,
    shortDescription:
      'بلوز بافت گرم و راحت با طرح گیس‌بافت برجسته و رنگ خنثی اوتمیل مناسب روزهای خنک.',
    fullDescription:
      'طرح بافت برجسته و فرم کمی آزاد این مدل، حس صمیمانه و شیکی به استایل پاییزی و زمستانه شما می‌دهد و با جین ذغالی، شلوار کتان کرم یا بوت جیر به‌راحتی هماهنگ می‌شود. اطلاعات کالا نمایشی است.',
    variants: [
      {
        id: 'knit-oat-free',
        label: 'کرم اوتمیل · فری‌سایز',
        colorName: 'کرم اوتمیل',
        colorHex: '#d8cbb8',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Free (مناسب ۳۶ تا ۴۴)',
        price: 1180000,
        originalPrice: 1350000,
        stock: 6,
        image: cableKnitImg,
      },
      {
        id: 'knit-caramel-free',
        label: 'کاراملی نرم · فری‌سایز',
        colorName: 'کاراملی نرم',
        colorHex: '#b8815b',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Free (مناسب ۳۶ تا ۴۴)',
        price: 1180000,
        stock: 3,
        image: cableKnitImg,
      },
    ],
    specs: [
      { label: 'جنس کاموا (نمونه)', value: 'اکریلیک نرم لطیف و ضدخارش' },
      { label: 'طرح بافت', value: 'گیس‌بافت برجسته سراسری با مچ کشباف' },
      { label: 'قواره', value: 'کمی آزاد و راحت (Cozy Fit)' },
      { label: 'قد لباس (تقریبی)', value: '۵۸ تا ۶۰ سانتی‌متر' },
      { label: 'نگهداری', value: 'خشک‌کردن روی سطح صاف بدون آویزان‌کردن مرطوب' },
    ],
    faqs: [
      {
        question: 'چطور فرم بافت را در شست‌وشو حفظ کنیم؟',
        answer: 'توصیه می‌شود با آب سرد و برنامه مخصوص بافت شسته شود و برای خشک شدن به‌صورت افقی پهن گردد تا کش نیاید.',
      },
    ],
  },
  {
    id: 'angel-puff-blouse',
    title: 'بلوز نخی آستین‌پفی پاپیون‌دار آنجل (نمونه)',
    englishModel: 'Blush Puff Blouse',
    brandName: 'ANGEL BOUTIQUE',
    categoryId: 'blouses',
    categoryLabel: 'بلوز و شومیز',
    image: puffBlouseImg,
    gallery: [puffBlouseImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'بلوز دخترانه لطیف با آستین‌پفی و بند گره‌ای جلوی یقه؛ سبک و مناسب استایل کژوال و شاد.',
    fullDescription:
      'این بلوز پنبه‌ای سبک با رنگ صورتی‌کرم بسیار ملایم، فرم آستین پفی و پاپیون ظریف جلوی یقه، جلوه‌ای لطیف و مدرن برای روزهای گرم و قرارهای کافه‌ای می‌سازد. مشخصات و قیمت نمونه هستند.',
    variants: [
      {
        id: 'puff-blush-s',
        label: 'کرم هلویی · سایز S',
        colorName: 'کرم هلویی',
        colorHex: '#e7d5cb',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'S (مناسب ۳۶ تا ۳۸)',
        price: 720000,
        originalPrice: 830000,
        stock: 10,
        image: puffBlouseImg,
      },
      {
        id: 'puff-blush-m',
        label: 'کرم هلویی · سایز M',
        colorName: 'کرم هلویی',
        colorHex: '#e7d5cb',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'M (مناسب ۳۸ تا ۴۲)',
        price: 720000,
        originalPrice: 830000,
        stock: 7,
        image: puffBlouseImg,
      },
      {
        id: 'puff-ivory-l',
        label: 'سفید شیری · سایز L',
        colorName: 'سفید شیری',
        colorHex: '#f6f2eb',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'L (مناسب ۴۲ تا ۴۴)',
        price: 720000,
        stock: 4,
        image: puffBlouseImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخی پوپلین خنک و تنفس‌پذیر' },
      { label: 'جزئیات طراحی', value: 'یقه گره‌ای پاپیون‌دار · سرآستین کش‌دار' },
      { label: 'قواره', value: 'معمولی تا کمی آزاد' },
      { label: 'مناسب فصل', value: 'بهار و تابستان' },
    ],
    faqs: [
      {
        question: 'آیا این مدل بدن‌نما است؟',
        answer: 'پارچه پوپلین نخی در رنگ‌های روشن کمی لطیف است؛ استفاده از تاپ یا زیرسارافونی همرنگ پوست در صورت نیاز پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'angel-linen-blouse',
    title: 'شومیز لینن دکمه‌دار روزمره آنجل (نمونه)',
    englishModel: 'Everyday Linen Shirt',
    brandName: 'ANGEL BOUTIQUE',
    categoryId: 'blouses',
    categoryLabel: 'بلوز و شومیز',
    image: linenBlouseSvg,
    gallery: [linenBlouseSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شومیز سبک و مینیمال با دکمه‌های قهوه‌ای گرم و جیب سینه؛ کاربردی برای ست کردن لایه‌ای.',
    fullDescription:
      'یک شومیز آزاد و همیشه محبوب که هم به‌صورت بسته و هم به‌شکل رویه روی کراپ یا بادی استفاده می‌شود. تصویر این محصول به‌صورت تصویرسازی نمونه برای نمایش چیدمان کاتالوگ طراحی شده است.',
    variants: [
      {
        id: 'linen-sand-free',
        label: 'بژ شنی · فری‌سایز',
        colorName: 'بژ شنی',
        colorHex: '#e6d8c8',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Free (مناسب ۳۶ تا ۴۲)',
        price: 790000,
        originalPrice: 890000,
        stock: 9,
        image: linenBlouseSvg,
      },
      {
        id: 'linen-rust-free',
        label: 'آجری ملایم · فری‌سایز',
        colorName: 'آجری ملایم',
        colorHex: '#b86f4c',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Free (مناسب ۳۶ تا ۴۲)',
        price: 790000,
        stock: 5,
        image: linenBlouseSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن نخی سبک' },
      { label: 'قواره', value: 'آزاد (Oversized Look)' },
      { label: 'قد لباس (تقریبی)', value: '۶۸ تا ۷۲ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'angel-wrap-crop',
    title: 'کراپ گره‌ای مدل چپ‌وراست آنجل (نمونه)',
    englishModel: 'Tie-Front Wrap Crop',
    brandName: 'ANGEL BOUTIQUE',
    categoryId: 'crops',
    categoryLabel: 'کراپ دخترانه',
    image: wrapCropSvg,
    gallery: [wrapCropSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'کراپ چپ‌وراست با گره جلویی قابل تنظیم، مناسب ترکیب با شلوارهای کتان و دامن کوتاه یا میدی.',
    fullDescription:
      'کراپ گره‌ای با رنگ رز تراکوتا، استایل جوان‌پسند و خاصی می‌سازد و با تنظیم گره جلو می‌توان ایستایی آن را مطابق سلیقه شخصی تغییر داد. تصویر و مشخصات این آیتم نمایشی هستند.',
    variants: [
      {
        id: 'wrap-terracotta-std',
        label: 'رز تراکوتا · فری‌سایز',
        colorName: 'رز تراکوتا',
        colorHex: '#d9a087',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Free (۳۶ تا ۴۰)',
        price: 520000,
        originalPrice: 610000,
        stock: 14,
        image: wrapCropSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ویسکوز لطیف کشسان' },
      { label: 'مدل یقه', value: 'یقه هفت چپ‌وراست با گره جلو' },
      { label: 'مناسب برای', value: 'استایل روزمره و دورهمی دخترانه' },
    ],
    faqs: [],
  },
  {
    id: 'angel-strap-bodysuit',
    title: 'بادی بندی کبریتی مشکی آنجل (نمونه)',
    englishModel: 'Ribbed Strap Bodysuit',
    brandName: 'ANGEL BOUTIQUE',
    categoryId: 'bodysuits',
    categoryLabel: 'بادی زنانه',
    image: strapBodysuitSvg,
    gallery: [strapBodysuitSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'بادی مینیمال و کاربردی با بندهای باریک و بافت کبریتی، مناسب زیر شومیز و ژاکت.',
    fullDescription:
      'اگر به دنبال یک آیتم پایه برای ست کردن با شومیز باز، ژاکت کوتاه یا کت کژوال هستید، این بادی کبریتی بندی همیشه در کمد شما کاربرد خواهد داشت. اطلاعات محصول نمونه هستند.',
    variants: [
      {
        id: 'strap-espresso-std',
        label: 'مشکی ذغالی · فری‌سایز',
        colorName: 'مشکی ذغالی',
        colorHex: '#2c2421',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Free (۳۶ تا ۴۰)',
        price: 440000,
        stock: 16,
        image: strapBodysuitSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ‌کبریتی کشی با دوام فرم' },
      { label: 'قواره', value: 'جذب و مرتب' },
      { label: 'کاربرد', value: 'لایه‌پوشی زیر شومیز، ژاکت و کت' },
    ],
    faqs: [],
  },
  {
    id: 'angel-turtleneck-knit',
    title: 'بلوز بافت یقه‌اسکی ظریف کاکائویی آنجل (نمونه)',
    englishModel: 'Fine Turtleneck Knit',
    brandName: 'ANGEL BOUTIQUE',
    categoryId: 'knits',
    categoryLabel: 'بلوز بافت',
    image: turtleneckKnitSvg,
    gallery: [turtleneckKnitSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'بافت ظریف یقه‌اسکی در طیف کاکائویی گرم؛ خوش‌فرم برای زیر پالتو و استایل لایه‌لایه.',
    fullDescription:
      'این بافت ظریف و سبک با کشباف نرم دور یقه و مچ، انتخابی عالی برای ترکیب با جلیقه بافت، مانتو کتی و شلوارهای پشمی یا جین تیره است. مشخصات و قیمت نمایشی می‌باشند.',
    variants: [
      {
        id: 'turtle-cocoa-std',
        label: 'کاکائویی گرم · فری‌سایز',
        colorName: 'کاکائویی گرم',
        colorHex: '#8f6758',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Free (۳۶ تا ۴۲)',
        price: 680000,
        originalPrice: 780000,
        stock: 12,
        image: turtleneckKnitSvg,
      },
    ],
    specs: [
      { label: 'ضخامت بافت', value: 'ظریف و سبک (مناسب زیر کت و پالتو)' },
      { label: 'مدل یقه', value: 'یقه‌اسکی نرم و بدون فشار' },
      { label: 'فصل مناسب', value: 'پاییز و زمستان' },
    ],
    faqs: [],
  },
  {
    id: 'angel-cardigan-crop',
    title: 'کراپ بافت دکمه‌دار کوتاه کرم‌رز آنجل (نمونه)',
    englishModel: 'Cropped Knit Cardigan',
    brandName: 'ANGEL BOUTIQUE',
    categoryId: 'crops',
    categoryLabel: 'کراپ دخترانه',
    image: cardiganCropSvg,
    gallery: [cardiganCropSvg],
    hasVariants: true,
    shortDescription:
      'ژاکت بافت کوتاه با دکمه‌های قهوه‌ای تیره و یقه هفت؛ قابل پوشیدن به‌صورت تکی یا روی بادی.',
    fullDescription:
      'این کراپ دکمه‌دار با ترکیب رنگی لطیف و بافت نرم، دو استایل متفاوت را در یک لباس فراهم می‌کند: هم به‌عنوان بلوز کوتاه بسته و هم روی بادی بندی یا شومیز ساده. اطلاعات نمونه هستند.',
    variants: [
      {
        id: 'card-blush-s',
        label: 'کرم رز · سایز S/M',
        colorName: 'کرم رز',
        colorHex: '#e3cbbd',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'S/M (مناسب ۳۶ تا ۴۰)',
        price: 840000,
        originalPrice: 950000,
        stock: 5,
        image: cardiganCropSvg,
      },
      {
        id: 'card-cocoa-l',
        label: 'بژ گرم · سایز L',
        colorName: 'بژ گرم',
        colorHex: '#c7aa99',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'L (مناسب ۴۰ تا ۴۴)',
        price: 840000,
        stock: 3,
        image: cardiganCropSvg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: 'بافت نرم پنبه‌اکریلیک' },
      { label: 'نوع بسته‌شدن', value: 'دکمه‌دار جلو (قابل استفاده باز یا بسته)' },
      { label: 'قد لباس (تقریبی)', value: '۴۵ سانتی‌متر' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
