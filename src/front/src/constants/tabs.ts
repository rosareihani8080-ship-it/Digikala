// مسیر URL و متن breadcrumb هر منو

import { NavigationTab } from '../types/dashboard';
export const TABS: Record<NavigationTab, { path: string; subLocation: string }> = {
  dashboard: { path: '/', subLocation: 'شاخص‌های کلیدی عملکرد' },
  products: { path: '/products', subLocation: 'نظرات هر سال و فهرست کالاها' },
  comments: { path: '/comments', subLocation: 'نظرات' },
  forecast: { path: '/forecast', subLocation: 'تحلیل احساسات و رشد کیفی' },
  chatbot: { path: '/chatbot', subLocation: 'مشاور هوشمند با هوش مصنوعی' },
};