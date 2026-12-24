import { createMetric } from './createMetric';

export const totalSellersMetric = (data: any) =>
  createMetric({
    id: 'sellers',
    title: 'فروشنده‌ها',
    raw: data.total_sellers,
    iconType: 'users',
    accentColor: '#a855f7',
    subtitle: 'تعداد کل فروشندگان',
  });