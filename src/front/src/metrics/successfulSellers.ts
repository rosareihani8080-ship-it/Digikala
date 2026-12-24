import { createMetric } from './createMetric';

export const successfulSellersMetric = (data: any) =>
  createMetric({
    id: 'successful-sellers',
    title: 'فروشنده‌های موفق',
    raw: data.successful_sellers,
    iconType: 'success-sellers',
    accentColor: '#34d399',
    subtitle: 'فروشندگان با میانگین امتیاز ۵۰ یا بیشتر',
  });