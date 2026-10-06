import React from 'react';
import { 
  Users, 
  MessageSquare, 
  Package, 
  TrendingUp, 
  ThumbsUp, 
  Award, 
  TrendingDown, 
  ThumbsDown, 
  Frown,
  Sparkles,
  ShieldCheck,
  Database
} from 'lucide-react';
import { StatMetric, NavigationTab } from '../types/dashboard';

interface DashboardViewProps {
  metrics: StatMetric[];
  onNavigateToTab: (tab: NavigationTab, subDetail?: string) => void;
  onCardClick?: (metric: StatMetric) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  metrics,
  onNavigateToTab,
  onCardClick,
}) => {
  return (
    <div className="space-y-4 md:space-y-5">
      {/* Top Banner Card: Exact replica of the screenshot */}
      <div className="rounded-2xl border border-[#232438] bg-[#13141f] p-6 md:py-7 md:px-8 text-right shadow-lg">
        <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
          داشبورد تحلیلی فروشگاه
        </h1>
        <p className="text-xs md:text-sm text-[#8e90a5] mt-1.5 font-normal">
          تمام گزارش‌ها مستقیماً از بک‌اند SQL دریافت می‌شوند
        </p>
      </div>

      {/* The 9 Grid Cards in 3x3 layout (EXACT match to Screenshot 349) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-4 lg:gap-5">
        {/* ROW 1 */}
        {/* Card 1: فروشنده‌ها (Row 1, Left in screenshot) */}
        <div
          onClick={() => onNavigateToTab('dashboard', 'فروشنده‌ها')}
          className="rounded-2xl bg-[#13141f] border border-[#222336] p-5 lg:p-6 flex flex-col justify-between h-[130px] md:h-[145px] hover:border-purple-500/30 transition-all cursor-pointer shadow-md group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-[#9ea0b8]">
              فروشنده‌ها
            </span>
            <Users className="w-5 h-5 text-[#a855f7]" />
          </div>
          <div className="text-center pb-1">
            <span className="text-2xl md:text-3xl lg:text-[32px] font-bold text-white tracking-tight font-mono">
              ۲۹,۲۲۹
            </span>
          </div>
        </div>

        {/* Card 2: تعداد نظرات (Row 1, Center in screenshot) */}
        <div
          onClick={() => onNavigateToTab('products', 'تعداد نظرات')}
          className="rounded-2xl bg-[#13141f] border border-[#222336] p-5 lg:p-6 flex flex-col justify-between h-[130px] md:h-[145px] hover:border-purple-500/30 transition-all cursor-pointer shadow-md group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-[#9ea0b8]">
              تعداد نظرات
            </span>
            <MessageSquare className="w-5 h-5 text-[#38bdf8]" />
          </div>
          <div className="text-center pb-1">
            <span className="text-2xl md:text-3xl lg:text-[32px] font-bold text-white tracking-tight font-mono">
              ۶,۱۵۵,۷۶۴
            </span>
          </div>
        </div>

        {/* Card 3: تعداد کالاها (Row 1, Right in screenshot) */}
        <div
          onClick={() => onNavigateToTab('products', 'تعداد کالاها')}
          className="rounded-2xl bg-[#13141f] border border-[#222336] p-5 lg:p-6 flex flex-col justify-between h-[130px] md:h-[145px] hover:border-purple-500/30 transition-all cursor-pointer shadow-md group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-[#9ea0b8]">
              تعداد کالاها
            </span>
            <Package className="w-5 h-5 text-[#818cf8]" />
          </div>
          <div className="text-center pb-1">
            <span className="text-2xl md:text-3xl lg:text-[32px] font-bold text-white tracking-tight font-mono">
              ۱,۰۳۱,۷۳۱
            </span>
          </div>
        </div>

        {/* ROW 2 */}
        {/* Card 4: فروشنده‌های موفق (Row 2, Left in screenshot) */}
        <div
          onClick={() => onNavigateToTab('dashboard', 'فروشنده‌های موفق')}
          className="rounded-2xl bg-[#13141f] border border-[#222336] p-5 lg:p-6 flex flex-col justify-between h-[130px] md:h-[145px] hover:border-purple-500/30 transition-all cursor-pointer shadow-md group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-[#9ea0b8]">
              فروشنده‌های موفق
            </span>
            <TrendingUp className="w-5 h-5 text-[#34d399]" />
          </div>
          <div className="text-center pb-1">
            <span className="text-2xl md:text-3xl lg:text-[32px] font-bold text-white tracking-tight font-mono">
              ۲۵,۸۱۶
            </span>
          </div>
        </div>

        {/* Card 5: نظرات مثبت (Row 2, Center in screenshot) */}
        <div
          onClick={() => onNavigateToTab('forecast', 'نظرات مثبت')}
          className="rounded-2xl bg-[#13141f] border border-[#222336] p-5 lg:p-6 flex flex-col justify-between h-[130px] md:h-[145px] hover:border-purple-500/30 transition-all cursor-pointer shadow-md group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-[#9ea0b8]">
              نظرات مثبت
            </span>
            <ThumbsUp className="w-5 h-5 text-[#34d399]" />
          </div>
          <div className="text-center pb-1">
            <span className="text-2xl md:text-3xl lg:text-[32px] font-bold text-white tracking-tight font-mono">
              ۴,۱۶۲,۴۶۵
            </span>
          </div>
        </div>

        {/* Card 6: کالاهای موفق (Row 2, Right in screenshot) */}
        <div
          onClick={() => onNavigateToTab('products', 'کالاهای موفق')}
          className="rounded-2xl bg-[#13141f] border border-[#222336] p-5 lg:p-6 flex flex-col justify-between h-[130px] md:h-[145px] hover:border-purple-500/30 transition-all cursor-pointer shadow-md group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-[#9ea0b8]">
              کالاهای موفق
            </span>
            <Award className="w-5 h-5 text-[#c084fc]" />
          </div>
          <div className="text-center pb-1">
            <span className="text-2xl md:text-3xl lg:text-[32px] font-bold text-white tracking-tight font-mono">
              ۲۵۹,۷۲۸
            </span>
          </div>
        </div>

        {/* ROW 3 */}
        {/* Card 7: فروشنده‌های ناموفق (Row 3, Left in screenshot) */}
        <div
          onClick={() => onNavigateToTab('dashboard', 'فروشنده‌های ناموفق')}
          className="rounded-2xl bg-[#13141f] border border-[#222336] p-5 lg:p-6 flex flex-col justify-between h-[130px] md:h-[145px] hover:border-purple-500/30 transition-all cursor-pointer shadow-md group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-[#9ea0b8]">
              فروشنده‌های ناموفق
            </span>
            <TrendingDown className="w-5 h-5 text-[#f43f5e]" />
          </div>
          <div className="text-center pb-1">
            <span className="text-2xl md:text-3xl lg:text-[32px] font-bold text-white tracking-tight font-mono">
              ۱,۵۵۴
            </span>
          </div>
        </div>

        {/* Card 8: نظرات منفی (Row 3, Center in screenshot) */}
        <div
          onClick={() => onNavigateToTab('forecast', 'نظرات منفی')}
          className="rounded-2xl bg-[#13141f] border border-[#222336] p-5 lg:p-6 flex flex-col justify-between h-[130px] md:h-[145px] hover:border-purple-500/30 transition-all cursor-pointer shadow-md group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-[#9ea0b8]">
              نظرات منفی
            </span>
            <ThumbsDown className="w-5 h-5 text-[#f43f5e]" />
          </div>
          <div className="text-center pb-1">
            <span className="text-2xl md:text-3xl lg:text-[32px] font-bold text-white tracking-tight font-mono">
              ۵۰۴,۸۸۳
            </span>
          </div>
        </div>

        {/* Card 9: کالاهای ناموفق (Row 3, Right in screenshot) */}
        <div
          onClick={() => onNavigateToTab('products', 'کالاهای ناموفق')}
          className="rounded-2xl bg-[#13141f] border border-[#222336] p-5 lg:p-6 flex flex-col justify-between h-[130px] md:h-[145px] hover:border-purple-500/30 transition-all cursor-pointer shadow-md group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-[#9ea0b8]">
              کالاهای ناموفق
            </span>
            <Frown className="w-5 h-5 text-[#fbbf24]" />
          </div>
          <div className="text-center pb-1">
            <span className="text-2xl md:text-3xl lg:text-[32px] font-bold text-white tracking-tight font-mono">
              ۲۳,۲۸۶
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
