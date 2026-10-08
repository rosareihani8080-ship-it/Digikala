import React, { useState } from 'react';
import { 
  TrendingUp, 
  ThumbsUp, 
  ThumbsDown, 
  Minus, 
  Sparkles, 
  BarChart3, 
  Calendar, 
  AlertCircle, 
  ArrowUpRight,
  ShieldAlert,
  Lightbulb
} from 'lucide-react';
import { toPersianDigits } from '../utils/helpers';

interface PredictionViewProps {
  onUpdateSubLocation: (sub: string) => void;
}

export const PredictionView: React.FC<PredictionViewProps> = ({ onUpdateSubLocation }) => {
  const [activeQuarter, setActiveQuarter] = useState<'spring' | 'summer' | 'fall' | 'winter'>('fall');

  const quartersData = {
    spring: {
      name: 'بهار ۱۴۰۵',
      growth: '+۱۴.۲٪',
      projectedSales: '۳,۲۴۰ میلیارد تومان',
      highDemandCategory: 'زیبایی، سلامت و پوشاک نوروزی',
      sentimentOutlook: '۸۹٪ رضایت مثبت پیش‌بینی شده',
    },
    summer: {
      name: 'تابستان ۱۴۰۵',
      growth: '+۱۹.۸٪',
      projectedSales: '۴,۱۸۰ میلیارد تومان',
      highDemandCategory: 'لوازم سفر، صوتی و تصویری و کمپینگ',
      sentimentOutlook: '۸۶٪ رضایت مثبت پیش‌بینی شده',
    },
    fall: {
      name: 'پاییز ۱۴۰۵ (فروش ویژه جمعه سیاه)',
      growth: '+۲۶.۵٪',
      projectedSales: '۶,۵۹۰ میلیارد تومان',
      highDemandCategory: 'کالای دیجیتال، لپ‌تاپ و گوشی‌های هوشمند',
      sentimentOutlook: '۹۱٪ رضایت مثبت در کمپین شگفت‌انگیز',
    },
    winter: {
      name: 'زمستان ۱۴۰۵ (یلدا و پیش‌نوروز)',
      growth: '+۱۸.۰٪',
      projectedSales: '۵,۱۲۰ میلیارد تومان',
      highDemandCategory: 'لوازم خانگی و هدایای مناسبتی',
      sentimentOutlook: '۸۸٪ رضایت مثبت پیش‌بینی شده',
    },
  };

  const currentQ = quartersData[activeQuarter];

  return (
    <div className="space-y-6">
      {/* Header card */}
      <div className="p-5 md:p-6 rounded-2xl bg-[#12131e] border border-[#232136]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span>پیش‌بینی فروش و تحلیل احساسات خریداران</span>
            </h2>
            <p className="text-xs md:text-sm text-neutral-400 mt-1">
              ترکیب پردازش هوش مصنوعی با الگوریتم‌های آماری SQL روی ۶,۱۵۵,۷۶۴ نظر ثبت‌شده در کل کشور
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-xs text-purple-300">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>مدل پیش‌بینی فعال: ARIMA + Transformer</span>
          </div>
        </div>
      </div>

      {/* Sentiment Gauge & Breakdown Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Sentiment Analysis Bar */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-[#12131e] border border-[#232136] flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ThumbsUp className="w-4 h-4 text-emerald-400" />
              <span>توزیع احساسات خریداران در کل فروشگاه</span>
            </h3>
            <span className="text-xs text-neutral-400 font-mono">
              مجموع: ۶,۱۵۵,۷۶۴ نظر
            </span>
          </div>

          {/* Sentiment Progress Stack */}
          <div className="space-y-2">
            <div className="w-full h-4 rounded-xl overflow-hidden flex bg-[#1a1b2b]">
              <div
                style={{ width: '67.6%' }}
                className="h-full bg-emerald-500 transition-all shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                title="نظرات مثبت: ۶۷.۶٪"
              />
              <div
                style={{ width: '24.2%' }}
                className="h-full bg-sky-500 transition-all opacity-80"
                title="نظرات خنثی: ۲۴.۲٪"
              />
              <div
                style={{ width: '8.2%' }}
                className="h-full bg-rose-500 transition-all shadow-[0_0_10px_rgba(244,63,94,0.5)]"
                title="نظرات منفی: ۸.۲٪"
              />
            </div>

            {/* Labels */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-xs">
              <div className="p-3 rounded-xl bg-[#161828] border border-emerald-500/30">
                <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>نظرات مثبت</span>
                </div>
                <div className="text-lg font-bold font-mono text-white mt-1">
                  ۴,۱۶۲,۴۶۵
                </div>
                <span className="text-[11px] text-neutral-400">۶۷.۶٪ از کل بازخوردها</span>
              </div>

              <div className="p-3 rounded-xl bg-[#161828] border border-sky-500/30">
                <div className="flex items-center gap-1.5 text-sky-400 font-medium">
                  <Minus className="w-3.5 h-3.5" />
                  <span>نظرات خنثی و معمول</span>
                </div>
                <div className="text-lg font-bold font-mono text-white mt-1">
                  ۱,۴۸۸,۴۱۶
                </div>
                <span className="text-[11px] text-neutral-400">۲۴.۲٪ از کل بازخوردها</span>
              </div>

              <div className="p-3 rounded-xl bg-[#161828] border border-rose-500/30">
                <div className="flex items-center gap-1.5 text-rose-400 font-medium">
                  <ThumbsDown className="w-3.5 h-3.5" />
                  <span>نظرات منفی</span>
                </div>
                <div className="text-lg font-bold font-mono text-white mt-1">
                  ۵۰۴,۸۸۳
                </div>
                <span className="text-[11px] text-neutral-400">۸.۲٪ از کل بازخوردها</span>
              </div>
            </div>
          </div>

          <p className="text-xs text-neutral-400 leading-relaxed border-t border-[#1e2030] pt-3">
            تحلیل کیفی نشان می‌دهد که ۸۲٪ از نظرات مثبت بر رضایت از اصالت کالا و تخفیف‌های ویژه تمرکز دارند؛
            در حالی که عمده نارضایتی در بخش نظرات منفی مربوط به بسته‌بندی آسیب‌دیده یا تاخیر پست بوده است.
          </p>
        </div>

        {/* Actionable Insights */}
        <div className="p-5 rounded-2xl bg-[#12131e] border border-[#232136] flex flex-col justify-between space-y-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-purple-400" />
            <h3 className="text-sm font-bold text-white">اقدامات پیشگیرانه پیشنهادی</h3>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-[#18192a] border border-[#262840] text-xs">
              <span className="font-bold text-purple-300 block mb-1">
                کنترل کیفی ۲۳,۲۸۶ کالای ناموفق
              </span>
              <p className="text-neutral-400">
                ارجاع کدهای ناموفق به تیم زنجیره تامین جهت اخطار به فروشندگان متخلف.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#18192a] border border-[#262840] text-xs">
              <span className="font-bold text-emerald-300 block mb-1">
                تامین موجودی ۲۵۹,۷۲۸ کالای موفق
              </span>
              <p className="text-neutral-400">
                افزایش ۳۰٪ ظرفیت انبارش کالاهای دارای امتیاز بالای ۴.۵ ستاره.
              </p>
            </div>
          </div>

          <div className="text-[11px] text-neutral-500 pt-2 border-t border-[#1e2030]">
            آخرین به‌روزرسانی مدل پیش‌بینی: امروز ساعت ۰۲:۳۰ بامداد
          </div>
        </div>
      </div>

      {/* Quarterly Sales Growth Projections */}
      <div className="p-5 md:p-6 rounded-2xl bg-[#12131e] border border-[#232136] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-400" />
              <span>پیش‌بینی رشد فروش فصلی فروشگاه (سال ۱۴۰۵)</span>
            </h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              برای مشاهده تخمین فروش هر فصل روی دکمه‌های زیر کلیک کنید
            </p>
          </div>

          {/* Quarter switchers */}
          <div className="flex items-center gap-1.5 p-1 bg-[#181928] rounded-xl border border-[#292c42]">
            {(['spring', 'summer', 'fall', 'winter'] as const).map((qKey) => (
              <button
                key={qKey}
                onClick={() => {
                  setActiveQuarter(qKey);
                  onUpdateSubLocation(`پیش‌بینی ${quartersData[qKey].name}`);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  activeQuarter === qKey
                    ? 'bg-purple-600 text-white font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {quartersData[qKey].name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Quarter Detail Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl bg-[#17192b] border border-purple-500/30">
          <div>
            <span className="text-xs text-neutral-400 block mb-1">دوره انتخابی</span>
            <span className="text-sm font-bold text-white">{currentQ.name}</span>
          </div>
          <div>
            <span className="text-xs text-neutral-400 block mb-1">نرخ رشد مورد انتظار</span>
            <span className="text-base font-bold font-mono text-emerald-400">{currentQ.growth}</span>
          </div>
          <div>
            <span className="text-xs text-neutral-400 block mb-1">برآورد حجم معاملات</span>
            <span className="text-base font-bold font-mono text-purple-300">{currentQ.projectedSales}</span>
          </div>
          <div>
            <span className="text-xs text-neutral-400 block mb-1">دسته کالای پیشتاز</span>
            <span className="text-xs font-semibold text-neutral-200">{currentQ.highDemandCategory}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
