import { createMetric } from './createMetric';

export const totalCommentsMetric = (data: any) =>
  createMetric({
    id: 'reviews',
    title: 'تعداد نظرات',
    raw: data.total_comments,
    iconType: 'reviews',
    accentColor: '#f59e0b',
    subtitle: 'تعداد کل نظرات کاربران',
  });