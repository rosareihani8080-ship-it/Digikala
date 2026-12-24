import { createMetric } from './createMetric';

export const totalProductsMetric = (data: any) =>
  createMetric({
    id: 'products',
    title: 'تعداد کالاها',
    raw: data.total_products,
    iconType: 'products',
    accentColor: '#3b82f6',
    subtitle: 'تعداد کل کالاهای موجود',
  });