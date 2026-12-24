import { ReactNode } from 'react';
import { TopBar } from '../components/TopBar';
import { NavigationTab } from '../types/dashboard';

interface ContentAreaProps {
  activeTab: NavigationTab;
  subLocation: string;
  onNavigate: (tab: NavigationTab) => void;
  children: ReactNode;
}

// ستون سمت چپ سایدبار: TopBar + محتوای صفحه
export function ContentArea({
  activeTab,
  subLocation,
  onNavigate,
  children,
}: ContentAreaProps) {
  return (
    <div className="flex-1 min-w-0 px-4">
      <TopBar
        activeTab={activeTab}
        onNavigate={onNavigate}
        subLocation={subLocation}
      />

      <main className="w-full">{children}</main>
    </div>
  );
}