import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { NavigationTab } from '../types/dashboard';

interface TopBarProps {
  activeTab: NavigationTab;
  onNavigate: (tab: NavigationTab) => void;
  subLocation?: string;
  onRefreshData?: () => void;
  isRefreshing?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onNavigate,
  subLocation,
}) => {
  const getTabLabel = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'داشبورد';
      case 'products':
        return 'محصولات';
      case 'comments':
        return 'نظرات';
      case 'forecast':
        return 'پیش‌بینی فروش';
      case 'chatbot':
        return 'چت بات هوشمند';
      default:
        return 'داشبورد';
    }
  };

  return (
    <header className="py-2.5 px-2 mb-2 flex items-center justify-between text-xs text-[#8e90a5]">
      {/* Breadcrumb requested by user */}
      <nav aria-label="راهنمای مسیر" className="flex items-center gap-1.5 font-medium">
        <button
          onClick={() => onNavigate('dashboard')}
          className="text-[#8e90a5] hover:text-white transition-colors"
        >
          دیجی‌کالا ادمین
        </button>

        <ChevronLeft className="w-3.5 h-3.5 text-[#525468] shrink-0" />

        <button
          onClick={() => onNavigate(activeTab)}
          className={`transition-colors ${
            !subLocation || subLocation === 'شاخص‌های کلیدی عملکرد'
              ? 'text-white font-semibold'
              : 'text-[#8e90a5] hover:text-white'
          }`}
        >
          {getTabLabel()}
        </button>

        {subLocation && subLocation !== 'شاخص‌های کلیدی عملکرد' && (
          <>
            <ChevronLeft className="w-3.5 h-3.5 text-[#525468] shrink-0" />
            <span className="text-white font-semibold">
              {subLocation}
            </span>
          </>
        )}
      </nav>
    </header>
  );
};
