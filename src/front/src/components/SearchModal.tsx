import React, { useState, useEffect } from 'react';
import { Search, X, Package, TrendingUp, Users, ArrowRight, CornerDownLeft } from 'lucide-react';
import { NavigationTab, ProductItem } from '../types/dashboard';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: ProductItem[];
  onSelectProduct: (product: ProductItem) => void;
  onNavigateToTab: (tab: NavigationTab, sub?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  onNavigateToTab,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchedProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.code.toLowerCase().includes(query.toLowerCase()) ||
      p.category.includes(query)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-xl rounded-2xl bg-[#12131e] border border-purple-500/40 p-4 shadow-2xl space-y-4">
        {/* Search Input bar */}
        <div className="relative flex items-center border-b border-[#232136] pb-3">
          <Search className="w-5 h-5 text-purple-400 absolute right-1 pointer-events-none" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در کالاها، نظرات، فروشندگان، یا بخش‌های ادمین..."
            className="w-full pr-8 pl-8 py-2 bg-transparent text-white placeholder-neutral-500 text-sm focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Nav Suggestions */}
        {!query && (
          <div className="space-y-2">
            <span className="text-xs font-semibold text-neutral-400 block px-1">
              دسترسی سریع به بخش‌ها:
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => {
                  onNavigateToTab('dashboard');
                  onClose();
                }}
                className="p-2.5 rounded-xl bg-[#171828] hover:bg-[#202236] border border-[#26283d] text-neutral-200 text-right flex items-center justify-between"
              >
                <span>داشبورد شاخص‌های کلیدی</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-500 rotate-180" />
              </button>
              <button
                onClick={() => {
                  onNavigateToTab('products');
                  onClose();
                }}
                className="p-2.5 rounded-xl bg-[#171828] hover:bg-[#202236] border border-[#26283d] text-neutral-200 text-right flex items-center justify-between"
              >
                <span>فهرست و نظرات کالاها</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-500 rotate-180" />
              </button>
              <button
                onClick={() => {
                  onNavigateToTab('forecast');
                  onClose();
                }}
                className="p-2.5 rounded-xl bg-[#171828] hover:bg-[#202236] border border-[#26283d] text-neutral-200 text-right flex items-center justify-between"
              >
                <span>پیش‌بینی و تحلیل احساسات</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-500 rotate-180" />
              </button>
              <button
                onClick={() => {
                  onNavigateToTab('chatbot');
                  onClose();
                }}
                className="p-2.5 rounded-xl bg-[#171828] hover:bg-[#202236] border border-[#26283d] text-neutral-200 text-right flex items-center justify-between"
              >
                <span>مشاور هوشمند با هوش مصنوعی</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-500 rotate-180" />
              </button>
            </div>
          </div>
        )}

        {/* Results */}
        {query && (
          <div className="max-h-64 overflow-y-auto space-y-1.5">
            <span className="text-xs font-semibold text-neutral-400 block px-1">
              کالاهای پیدا شده:
            </span>
            {matchedProducts.length === 0 ? (
              <p className="text-xs text-neutral-500 text-center py-6">
                نتیجه‌ای برای جستجوی شما یافت نشد.
              </p>
            ) : (
              matchedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    onSelectProduct(p);
                    onClose();
                  }}
                  className="p-2.5 rounded-xl bg-[#171828] hover:bg-purple-950/40 border border-[#26283d] hover:border-purple-500/40 cursor-pointer flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <Package className="w-4 h-4 text-purple-400 shrink-0" />
                    <div>
                      <span className="text-white font-medium block">{p.title}</span>
                      <span className="text-[11px] text-neutral-400 font-mono">{p.code} · {p.category}</span>
                    </div>
                  </div>
                  <CornerDownLeft className="w-4 h-4 text-neutral-500" />
                </div>
              ))
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-[#232136] text-[11px] text-neutral-500">
          <span>کلید ESC برای بستن</span>
          <span>دیجی‌کالا ادمین · سیستم جستجوی مرکزی</span>
        </div>
      </div>
    </div>
  );
};
