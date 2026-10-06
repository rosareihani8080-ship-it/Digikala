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
} from 'lucide-react';

import {
  StatMetric,
  NavigationTab,
} from '../types/dashboard';

interface DashboardViewProps {
  metrics: StatMetric[];
  onNavigateToTab: (
    tab: NavigationTab,
    subDetail?: string
  ) => void;
  onCardClick?: (metric: StatMetric) => void;
}

export const DashboardView: React.FC<
  DashboardViewProps
> = ({
  metrics,
  onNavigateToTab,
  onCardClick,
}) => {

  // -----------------------------
  // Get value from backend metrics
  // -----------------------------

  const getMetricValue = (id: string): string => {
    const metric = metrics.find(
      (item) => item.id === id
    );

    return metric?.value ?? '—';
  };

  const getMetric = (
    id: string
  ): StatMetric | undefined => {
    return metrics.find(
      (item) => item.id === id
    );
  };

  // -----------------------------
  // Card component
  // -----------------------------

  const MetricCard = ({
    id,
    title,
    icon,
    value,
    onClick,
  }: {
    id: string;
    title: string;
    icon: React.ReactNode;
    value: string;
    onClick: () => void;
  }) => {
    const metric = getMetric(id);

    return (
      <div
        onClick={() => {
          if (metric && onCardClick) {
            onCardClick(metric);
          }

          onClick();
        }}
        className="
          rounded-2xl
          bg-[#13141f]
          border
          border-[#222336]
          p-5
          lg:p-6
          flex
          flex-col
          justify-between
          h-[130px]
          md:h-[145px]
          hover:border-purple-500/30
          transition-all
          cursor-pointer
          shadow-md
          group
        "
      >
        <div className="flex items-center justify-between">
          <span className="text-xs md:text-sm font-medium text-[#9ea0b8]">
            {title}
          </span>

          {icon}
        </div>

        <div className="text-center pb-1">
          <span
            className="
              text-2xl
              md:text-3xl
              lg:text-[32px]
              font-bold
              text-white
              tracking-tight
              font-mono
            "
          >
            {value}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4 md:space-y-5">

      {/* Top Banner */}
      <div
        className="
          rounded-2xl
          border
          border-[#232438]
          bg-[#13141f]
          p-6
          md:py-7
          md:px-8
          text-right
          shadow-lg
        "
      >
        <h1
          className="
            text-xl
            md:text-2xl
            font-bold
            text-white
            tracking-tight
          "
        >
          داشبورد تحلیلی فروشگاه
        </h1>

        <p
          className="
            text-xs
            md:text-sm
            text-[#8e90a5]
            mt-1.5
            font-normal
          "
        >
          تمام گزارش‌ها مستقیماً از بک‌اند SQL دریافت می‌شوند
        </p>
      </div>

      {/* 9 KPI Cards */}
      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-4
          md:gap-4
          lg:gap-5
        "
      >

        {/* 1. Sellers */}
        <MetricCard
          id="sellers"
          title="فروشنده‌ها"
          value={getMetricValue('sellers')}
          icon={
            <Users className="w-5 h-5 text-[#a855f7]" />
          }
          onClick={() =>
            onNavigateToTab(
              'dashboard',
              'فروشنده‌ها'
            )
          }
        />

        {/* 2. Comments */}
        <MetricCard
          id="reviews"
          title="تعداد نظرات"
          value={getMetricValue('reviews')}
          icon={
            <MessageSquare className="w-5 h-5 text-[#38bdf8]" />
          }
          onClick={() =>
            onNavigateToTab(
              'comments',
              'تعداد نظرات'
            )
          }
        />

        {/* 3. Products */}
        <MetricCard
          id="products"
          title="تعداد کالاها"
          value={getMetricValue('products')}
          icon={
            <Package className="w-5 h-5 text-[#818cf8]" />
          }
          onClick={() =>
            onNavigateToTab(
              'products',
              'تعداد کالاها'
            )
          }
        />

        {/* 4. Successful Sellers - backend not ready */}
        <MetricCard
          id="successful-sellers"
          title="فروشنده‌های موفق"
          value={getMetricValue(
            'successful-sellers'
          )}
          icon={
            <TrendingUp className="w-5 h-5 text-[#34d399]" />
          }
          onClick={() =>
            onNavigateToTab(
              'dashboard',
              'فروشنده‌های موفق'
            )
          }
        />

        {/* 5. Positive Comments - backend not ready */}
        <MetricCard
          id="positive-comments"
          title="نظرات مثبت"
          value={getMetricValue(
            'positive-comments'
          )}
          icon={
            <ThumbsUp className="w-5 h-5 text-[#34d399]" />
          }
          onClick={() =>
            onNavigateToTab(
              'forecast',
              'نظرات مثبت'
            )
          }
        />

        {/* 6. Successful Products */}
        <MetricCard
          id="success-products"
          title="کالاهای موفق"
          value={getMetricValue(
            'success-products'
          )}
          icon={
            <Award className="w-5 h-5 text-[#c084fc]" />
          }
          onClick={() =>
            onNavigateToTab(
              'products',
              'کالاهای موفق'
            )
          }
        />

        {/* 7. Failed Sellers - backend not ready */}
        <MetricCard
          id="failed-sellers"
          title="فروشنده‌های ناموفق"
          value={getMetricValue(
            'failed-sellers'
          )}
          icon={
            <TrendingDown className="w-5 h-5 text-[#f43f5e]" />
          }
          onClick={() =>
            onNavigateToTab(
              'dashboard',
              'فروشنده‌های ناموفق'
            )
          }
        />

        {/* 8. Negative Comments - backend not ready */}
        <MetricCard
          id="negative-comments"
          title="نظرات منفی"
          value={getMetricValue(
            'negative-comments'
          )}
          icon={
            <ThumbsDown className="w-5 h-5 text-[#f43f5e]" />
          }
          onClick={() =>
            onNavigateToTab(
              'forecast',
              'نظرات منفی'
            )
          }
        />

        {/* 9. Failed Products */}
        <MetricCard
          id="fail-products"
          title="کالاهای ناموفق"
          value={getMetricValue(
            'fail-products'
          )}
          icon={
            <Frown className="w-5 h-5 text-[#fbbf24]" />
          }
          onClick={() =>
            onNavigateToTab(
              'products',
              'کالاهای ناموفق'
            )
          }
        />

      </div>
    </div>
  );
};