import { StatMetric } from '../types/dashboard';
import { totalProductsMetric } from './totalProducts';
import { successProductsMetric } from './successProducts';
import { failProductsMetric } from './failProducts';
import { totalCommentsMetric } from './totalComments';
import { positiveCommentsMetric } from './positiveComments';
import { negativeCommentsMetric } from './negativeComments';
import { totalSellersMetric } from './totalSellers';
import { successfulSellersMetric } from './successfulSellers';
import { failedSellersMetric } from './failedSellers';

// ترتیب کارت‌ها در داشبورد همین‌جا مشخص می‌شود
export const buildDashboardMetrics = (data: any): StatMetric[] => [
  totalProductsMetric(data),
  successProductsMetric(data),
  failProductsMetric(data),
  totalCommentsMetric(data),
  positiveCommentsMetric(data),
  negativeCommentsMetric(data),
  totalSellersMetric(data),
  successfulSellersMetric(data),
  failedSellersMetric(data),
];