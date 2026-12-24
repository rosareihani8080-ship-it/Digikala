import { createMetric } from './createMetric';

export const negativeCommentsMetric = (data: any) =>
  createMetric({
    id: 'negative-comments',
    title: 'نظرات منفی',
    raw: data.negative_comments,
    iconType: 'negative-reviews',
    accentColor: '#ef4444',
    subtitle: 'نظرات با وضعیت توصیه‌نشده',
  });