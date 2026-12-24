import { useLocation } from 'react-router-dom';
import { NavigationTab } from '../types/dashboard';
import { TABS } from '../constants/tabs';

// از روی آدرس مرورگر می‌فهمد کدام منو فعال است
export const useActiveTab = (): NavigationTab => {
  const { pathname } = useLocation();

  const tabs = Object.keys(TABS) as NavigationTab[];

  const found = tabs.find(
    (tab) => tab !== 'dashboard' && pathname.startsWith(TABS[tab].path)
  );

  return found ?? 'dashboard';
};