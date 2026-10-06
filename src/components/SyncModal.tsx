import React, { useState } from 'react';
import { 
  Database, 
  X, 
  RefreshCw, 
  Download, 
  Server, 
  Zap,
  Trash2
} from 'lucide-react';
import { cacheService } from '../services/cacheService';

interface SyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRefreshAll: () => void;
}

export const SyncModal: React.FC<SyncModalProps> = ({
  isOpen,
  onClose,
  onRefreshAll,
}) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string>('تمام داده‌ها هماهنگ هستند و در کش پرسرعت بارگذاری شده‌اند.');
  const stats = cacheService.getStats();

  if (!isOpen) return null;

  const handleTriggerSync = async () => {
    setIsSyncing(true);
    setSyncStatus('در حال استعلام مستقیم از دیتابیس سنگین SQL و ذخیره در کش...');
    await cacheService.refreshAll();
    setTimeout(() => {
      setIsSyncing(false);
      setSyncStatus('داده‌ها با موفقیت از SQL دریافت و در کش با سرعت بالا ذخیره شدند.');
      onRefreshAll();
    }, 800);
  };

  const handleClearCache = () => {
    cacheService.invalidate();
    setSyncStatus('کش با موفقیت پاکسازی شد. در بارگذاری بعدی کوئری مجدد اجرا خواهد شد.');
    onRefreshAll();
  };

  const handleExportJson = () => {
    const sampleData = {
      exportDate: '۱۴۰۵/۰۷/۱۴',
      system: 'دیجی‌کالا ادمین - پورتال متمرکز آمار',
      metrics: {
        totalSellers: 29229,
        totalReviews: 6155764,
        totalProducts: 1031731,
        successfulSellers: 25816,
        positiveReviews: 4162465,
        successfulProducts: 259728,
        failedSellers: 1554,
        negativeReviews: 504883,
        failedProducts: 23286,
      },
    };

    const blob = new Blob([JSON.stringify(sampleData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `digikala-admin-metrics-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl rounded-2xl bg-[#12131e] border border-purple-500/40 p-6 shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#232136] pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-900/40 border border-purple-500/30 text-purple-300">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">ذخیره‌سازی هوشمند و سیستم کش SQL</h3>
              <p className="text-xs text-neutral-400">
                شتاب‌دهنده سرعت بارگذاری کوئری‌های پرحجم پایگاه داده
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg bg-[#1a1b2b] hover:bg-[#25283c] text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Card */}
        <div className="p-4 rounded-xl bg-[#17192a] border border-[#272942] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-sm font-semibold text-white">وضعیت کش: فعال (Instant Cache)</span>
            </div>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> سرعت: زیر ۵ میلی‌ثانیه
            </span>
          </div>
          <p className="text-xs text-neutral-300 bg-[#12131f] p-2.5 rounded-lg border border-[#212338]">
            {syncStatus}
          </p>
        </div>

        {/* Cache Diagnostics & Database Tables */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-neutral-300 flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5 text-purple-400" />
            <span>آمار جداول همگام‌شده در کش محلی:</span>
          </h4>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-[#161726] border border-[#23253b] flex items-center justify-between">
              <span className="text-neutral-400 font-mono">product_reviews</span>
              <span className="font-bold text-white font-mono">۶,۱۵۵,۷۶۴</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#161726] border border-[#23253b] flex items-center justify-between">
              <span className="text-neutral-400 font-mono">catalog_items</span>
              <span className="font-bold text-white font-mono">۱,۰۳۱,۷۳۱</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#161726] border border-[#23253b] flex items-center justify-between">
              <span className="text-neutral-400 font-mono">حجم کش محلی</span>
              <span className="font-bold text-purple-300 font-mono">{stats.storageUsageKb || 12} کیلوبایت</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#161726] border border-[#23253b] flex items-center justify-between">
              <span className="text-neutral-400 font-mono">تعداد درخواست‌های کش</span>
              <span className="font-bold text-emerald-400 font-mono">{stats.hitCount || 1} موفق</span>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#232136]">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleExportJson}
              className="px-3 py-2 rounded-xl bg-[#1c1e30] hover:bg-[#25283f] text-neutral-300 hover:text-white text-xs font-medium flex items-center gap-1.5 border border-[#2d3048] transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-purple-400" />
              <span>خروجی JSON</span>
            </button>
            <button
              onClick={handleClearCache}
              className="px-3 py-2 rounded-xl bg-[#201824] hover:bg-[#2a1c2f] text-rose-300 hover:text-rose-200 text-xs font-medium flex items-center gap-1.5 border border-rose-500/30 transition-colors"
              title="تخلیه کش محلی"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>پاکسازی کش</span>
            </button>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleTriggerSync}
              disabled={isSyncing}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'در حال همگام‌سازی...' : 'همگام‌سازی و بازنویسی کش'}</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#1c1e30] hover:bg-[#25283f] text-neutral-300 text-xs transition-colors"
            >
              بستن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
