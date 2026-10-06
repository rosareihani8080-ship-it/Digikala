import { useState, useCallback } from 'react';
import { NavigationTab } from '../types/dashboard';

const TAB_DEFAULT_LOCATIONS: Record<NavigationTab, string> = {
  dashboard: 'شاخص‌های کلیدی عملکرد',
  products: 'نظرات هر سال و فهرست کالاها',
  forecast: 'تحلیل احساسات و رشد کیفی',
  chatbot: 'مشاور هوشمند با هوش مصنوعی',
};

export function useDashboardNavigation(initialTab: NavigationTab = 'dashboard') {
  const [activeTab, setActiveTab] = useState<NavigationTab>(initialTab);
  const [subLocation, setSubLocation] = useState<string>(TAB_DEFAULT_LOCATIONS[initialTab]);

  const navigateToTab = useCallback((tab: NavigationTab, sub?: string) => {
    setActiveTab(tab);
    setSubLocation(sub || TAB_DEFAULT_LOCATIONS[tab]);
  }, []);

  const updateSubLocation = useCallback((sub: string) => {
    setSubLocation(sub);
  }, []);

  return {
    activeTab,
    subLocation,
    navigateToTab,
    updateSubLocation,
  };
}
