import React from 'react';
import { 
  LayoutGrid, 
  Package, 
  MessageSquare, 
  Bot, 
  LogOut, 
  ChevronLeft
} from 'lucide-react';
import { NavigationTab } from '../types/dashboard';

interface SidebarProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  onOpenSync: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  onOpenSync,
  isCollapsed,
  onToggleCollapse,
}) => {
  const navItems = [
    {
      id: 'dashboard' as NavigationTab,
      title: 'داشبورد',
      subtitle: 'شاخص‌های کلیدی عملکرد',
      icon: LayoutGrid,
    },
    {
      id: 'products' as NavigationTab,
      title: 'محصولات',
      subtitle: 'نظرات هر سال و فهرست کالاها',
      icon: Package,
    },
    {
      id: 'forecast' as NavigationTab,
      title: 'پیش‌بینی فروش',
      subtitle: 'تحلیل احساسات و رشد کیفی',
      icon: MessageSquare,
    },
    {
      id: 'chatbot' as NavigationTab,
      title: 'چت بات هوشمند',
      subtitle: 'مشاور هوشمند با هوش مصنوعی',
      icon: Bot,
    },
  ];

  return (
    <aside
      className={`relative flex flex-col justify-between transition-all duration-200 border-l border-[#222336] bg-[#10111a] z-30 shrink-0 select-none ${
        isCollapsed ? 'w-20' : 'w-[270px] lg:w-[290px]'
      }`}
    >
      {/* Top Header / Brand Lockup (Exact match to screenshot) */}
      <div className="p-4 pt-5 pb-4">
        <div className="flex items-center justify-between gap-3">
          {/* Collapse Toggle Button (Left side of header in RTL) */}
          <button
            onClick={onToggleCollapse}
            aria-label="تغییر اندازه منو"
            className="w-8 h-8 rounded-lg bg-[#181926] hover:bg-[#232538] border border-[#27283c] flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Brand & DK Avatar on the Right (in RTL) */}
          <div className="flex items-center gap-3">
            {!isCollapsed && (
              <div className="flex flex-col text-right">
                <span className="text-white font-bold text-sm tracking-tight">
                  دیجی‌کالا ادمین
                </span>
                <span className="text-[11px] text-[#8e90a5] mt-0.5">
                  پورتال متمرکز آمار
                </span>
              </div>
            )}

            {/* DK Badge */}
            <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-purple-800 to-purple-950 border border-purple-600/40 flex items-center justify-center text-purple-200 font-extrabold text-sm tracking-wider shadow-[0_0_12px_rgba(168,85,247,0.2)]">
              DK
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Menu */}
      <nav className="flex-1 px-3 py-2 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full group relative flex items-center justify-between px-3.5 py-3 rounded-2xl transition-all duration-150 text-right ${
                isActive
                  ? 'bg-[#1b172c] border border-[#4c2882] shadow-[0_0_15px_rgba(147,51,234,0.12)]'
                  : 'hover:bg-[#151624] border border-transparent'
              }`}
            >
              {/* Right edge active glow bar (in RTL) */}
              {isActive && (
                <div className="absolute right-0 top-2 bottom-2 w-1 rounded-l-full bg-purple-500 shadow-[0_0_6px_rgba(168,85,247,0.8)]" />
              )}

              {/* Text labels on the RIGHT (in RTL) */}
              {!isCollapsed ? (
                <div className="flex flex-col text-right truncate pl-2">
                  <span
                    className={`text-xs font-semibold truncate ${
                      isActive ? 'text-white' : 'text-neutral-300 group-hover:text-white'
                    }`}
                  >
                    {item.title}
                  </span>
                  <span
                    className={`text-[11px] truncate mt-0.5 ${
                      isActive ? 'text-[#a78bfa]' : 'text-[#7e8096]'
                    }`}
                  >
                    {item.subtitle}
                  </span>
                </div>
              ) : (
                <div />
              )}

              {/* Icon on the LEFT (in RTL) - Exactly as in the screenshot */}
              <div
                className={`p-1 shrink-0 ${
                  isActive
                    ? 'text-purple-400'
                    : 'text-[#8e90a5] group-hover:text-neutral-200'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </button>
          );
        })}
      </nav>

      {/* Bottom Action: ذخیره‌سازی هوشمند (Exact match to screenshot) */}
      <div className="p-3 pb-5">
        <button
          onClick={onOpenSync}
          className="w-full flex items-center justify-between px-3.5 py-3 rounded-2xl hover:bg-[#151624] border border-transparent transition-all text-right group"
        >
          {/* Text on the RIGHT */}
          {!isCollapsed ? (
            <div className="flex flex-col text-right truncate pl-2">
              <span className="text-xs font-semibold text-neutral-300 group-hover:text-white">
                ذخیره‌سازی هوشمند
              </span>
              <span className="text-[11px] text-[#7e8096] mt-0.5">
                تمام داده‌ها هماهنگ هستند
              </span>
            </div>
          ) : (
            <div />
          )}

          {/* Exit / Sync Icon on the LEFT */}
          <div className="p-1 shrink-0 text-[#8e90a5] group-hover:text-neutral-200">
            <LogOut className="w-5 h-5" />
          </div>
        </button>
      </div>
    </aside>
  );
};
