import { createMetric } from './createMetric';

export const failedSellersMetric = (data: any) =>
  createMetric({
    id: 'failed-sellers',
    title: 'فروشنده‌های ناموفق',
    raw: data.failed_sellers,
    iconType: 'fail-sellers',
    accentColor: '#f43f5e',
    subtitle: 'فروشندگان با میانگین امتیاز کمتر از ۵۰',
  });