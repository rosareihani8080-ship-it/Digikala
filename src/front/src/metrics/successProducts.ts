import { createMetric } from './createMetric';

export const successProductsMetric = (data: any) =>
  createMetric({
    id: 'success-products',
    title: 'کالاهای موفق',
    raw: data.real_products,
    iconType: 'success-products',
    accentColor: '#34d399',
    subtitle: 'کالاهای واقعی',
  });