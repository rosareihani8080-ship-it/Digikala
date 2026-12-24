import { createMetric } from './createMetric';

export const failProductsMetric = (data: any) =>
  createMetric({
    id: 'fail-products',
    title: 'کالاهای ناموفق',
    raw: data.fake_products,
    iconType: 'fail-products',
    accentColor: '#f43f5e',
    subtitle: 'کالاهای تقلبی',
  });