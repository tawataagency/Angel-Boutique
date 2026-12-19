export type CategoryId =
  | 'all'
  | 'blouses'
  | 'crops'
  | 'bodysuits'
  | 'knits';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه مدل‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک منتخب زنانه و دخترانه در پیش‌نمایش آنجل بوتیک',
  },
  {
    id: 'blouses',
    title: 'بلوز و شومیز',
    shortTitle: 'بلوز',
    description: 'مدل‌های ساتن، لینن و آستین‌پفی مناسب استایل روزمره و نیمه‌رسمی',
  },
  {
    id: 'crops',
    title: 'کراپ دخترانه',
    shortTitle: 'کراپ',
    description: 'کراپ‌های کبریتی، گره‌ای و دکمه‌دار ترند برای ست کردن با شلوار و دامن فاق‌بلند',
  },
  {
    id: 'bodysuits',
    title: 'بادی زنانه',
    shortTitle: 'بادی',
    description: 'بادی‌های جذب یقه مربع و بندی با تن‌خور مرتب برای لایه‌پوشی شیک',
  },
  {
    id: 'knits',
    title: 'بلوز بافت',
    shortTitle: 'بافت',
    description: 'بافت‌های گیس‌بافت، یقه‌اسکی ظریف و ژاکت‌های کوتاه مناسب روزهای خنک',
  },
];
