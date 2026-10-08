import React, { useState } from 'react';
import {
  Database,
  X,
  RefreshCw,
  Download,
  Server,
} from 'lucide-react';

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
  const [syncStatus, setSyncStatus] = useState(
    'تمام داده‌ها هماهنگ هستند'
  );

  if (!isOpen) {
    return null;
  }

  const handleTriggerSync = () => {
    setIsSyncing(true);
    setSyncStatus(
      'در حال همگام‌سازی جداول SQL و بازتولید شاخص‌ها...'
    );

    setTimeout(() => {
      setIsSyncing(false);
      setSyncStatus(
        'همگام‌سازی با موفقیت انجام شد. تمام داده‌ها به‌روز هستند.'
      );

      onRefreshAll();
    }, 1200);
  };

  const handleExportJson = () => {
    const sampleData = {
      exportDate: '۱۴۰۵/۰۷/۱۴',
      system: 'دیجی‌کالا ادمین - پورتال متمرکز آمار',
      metrics: {
        totalSellers: 29229,
        totalReviews: 6155764,
        totalProducts: 1031731,
      },
    };

    const blob = new Blob(
      [JSON.stringify(sampleData, null, 2)],
      {
        type: 'application/json',
      }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `digikala-admin-metrics-${Date.now()}.json`;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="relative w-full max-w-xl rounded-2xl bg-[#12131e] border border-purple-500/40 p-6 shadow-2xl space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#232136] pb-4">

          <div className="flex items-center gap-3">

            <div className="p-2.5 rounded-xl bg-purple-900/40 border border-purple-500/30 text-purple-300">
              <Database className="w-5 h-5" />
            </div>

            <div>
              <h3 className="text-base font-bold text-white">
                ذخیره‌سازی هوشمند و پایگاه داده
              </h3>

              <p className="text-xs text-neutral-400">
                مدیریت اتصال به بک‌اند SQL و پشتیبان‌گیری از گزارش‌ها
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

        {/* Status */}
        <div className="p-4 rounded-xl bg-[#17192a] border border-[#272942] space-y-3">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-2">

              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>

              <span className="text-sm font-semibold text-white">
                وضعیت اتصال: متصل (Live)
              </span>

            </div>

            <span className="text-xs font-mono text-purple-300">
              SQL Server
            </span>

          </div>

          <p className="text-xs text-neutral-300 bg-[#12131f] p-2.5 rounded-lg border border-[#212338]">
            {syncStatus}
          </p>

        </div>

        {/* Database Tables */}
        <div className="space-y-2">

          <h4 className="text-xs font-bold text-neutral-300 flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5 text-purple-400" />
            <span>
              آمار جداول همگام‌شده در SQL Server:
            </span>
          </h4>

          <div className="grid grid-cols-2 gap-2 text-xs">

            <div className="p-2.5 rounded-lg bg-[#161726] border border-[#23253b] flex items-center justify-between">
              <span className="text-neutral-400">
                Comments
              </span>

              <span className="font-bold text-white">
                ۶,۱۵۵,۷۶۴
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#161726] border border-[#23253b] flex items-center justify-between">
              <span className="text-neutral-400">
                Products
              </span>

              <span className="font-bold text-white">
                ۱,۰۳۱,۷۳۱
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#161726] border border-[#23253b] flex items-center justify-between">
              <span className="text-neutral-400">
                Database
              </span>

              <span className="font-bold text-white">
                digikala
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#161726] border border-[#23253b] flex items-center justify-between">
              <span className="text-neutral-400">
                Status
              </span>

              <span className="font-bold text-emerald-400">
                Connected
              </span>
            </div>

          </div>

        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#232136]">

          <button
            onClick={handleExportJson}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#1c1e30] hover:bg-[#25283f] text-neutral-300 hover:text-white text-xs font-medium flex items-center justify-center gap-2 border border-[#2d3048] transition-colors"
          >
            <Download className="w-4 h-4 text-purple-400" />

            <span>
              خروجی داده‌ها (JSON)
            </span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">

            <button
              onClick={handleTriggerSync}
              disabled={isSyncing}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              <RefreshCw
                className={`w-4 h-4 ${
                  isSyncing ? 'animate-spin' : ''
                }`}
              />

              <span>
                {isSyncing
                  ? 'در حال همگام‌سازی...'
                  : 'همگام‌سازی مجدد'}
              </span>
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