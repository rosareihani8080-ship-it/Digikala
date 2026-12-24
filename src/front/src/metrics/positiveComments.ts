import { createMetric } from './createMetric';

export const positiveCommentsMetric = (data: any) =>
  createMetric({
    id: 'positive-comments',
    title: 'نظرات مثبت',
    raw: data.positive_comments,
    iconType: 'positive-reviews',
    accentColor: '#22c55e',
    subtitle: 'نظرات با وضعیت توصیه‌شده',
  });