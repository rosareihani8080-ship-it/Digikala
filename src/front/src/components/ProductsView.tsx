import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  Package, 
  Star, 
  ThumbsUp, 
  ThumbsDown, 
  Award, 
  Frown, 
  Eye, 
  X, 
  Download,
  Calendar,
  Layers,
  ChevronLeft
} from 'lucide-react';
import { ProductItem } from '../types/dashboard';
import { formatPersianNumber, formatToman, toPersianDigits } from '../utils/helpers';

interface ProductsViewProps {
  products: ProductItem[];
  onUpdateSubLocation: (subLocation: string) => void;
}

export const ProductsView: React.FC<ProductsViewProps> = ({
  products,
  onUpdateSubLocation,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'successful' | 'unsuccessful'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const categories = ['all', 'کالای دیجیتال', 'لوازم خانگی', 'زیبایی و سلامت', 'لوازم جانبی'];

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesSearch = 
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = 
      selectedStatus === 'all' || p.status === selectedStatus;
    const matchesCategory = 
      selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleStatusFilter = (status: 'all' | 'successful' | 'unsuccessful') => {
    setSelectedStatus(status);
    if (status === 'successful') {
      onUpdateSubLocation('کالاهای موفق (۲۵۹,۷۲۸ کالا)');
    } else if (status === 'unsuccessful') {
      onUpdateSubLocation('کالاهای ناموفق (۲۳,۲۸۶ کالا)');
    } else {
      onUpdateSubLocation('فهرست کالاها و نظرات سالانه');
    }
  };

  const openProductModal = (prod: ProductItem) => {
    setSelectedProduct(prod);
    onUpdateSubLocation(`جزئیات: ${prod.code}`);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
    handleStatusFilter(selectedStatus);
  };

  return (
    <div className="space-y-6">
      {/* Header section with summary stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-[#12131e] border border-[#232136]">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Package className="w-5 h-5 text-purple-400" />
            <span>مدیریت کالاها و نظرات سالانه</span>
          </h2>
          <p className="text-xs md:text-sm text-neutral-400 mt-1">
            مشاهده ۱,۰۳۱,۷۳۱ کالا، تفکیک کالاهای موفق و ناموفق بر اساس بازخورد ۶ میلیون نظر خریداران
          </p>
        </div>

        {/* Quick summary chips */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-xs text-purple-200">
            <span className="text-neutral-400 ml-1">کالاهای موفق:</span>
            <span className="font-bold font-mono">۲۵۹,۷۲۸</span>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-rose-950/40 border border-rose-500/30 text-xs text-rose-200">
            <span className="text-neutral-400 ml-1">کالاهای ناموفق:</span>
            <span className="font-bold font-mono">۲۳,۲۸۶</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar Controls */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 p-4 rounded-xl bg-[#141523] border border-[#26283b]">
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-neutral-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="جستجوی نام کالا یا کد DKP..."
            className="w-full pr-10 pl-4 py-2 rounded-xl bg-[#1a1c2c] border border-[#2d3045] focus:border-purple-500 text-white placeholder-neutral-500 text-xs focus:outline-none transition-colors"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Status segmented filters */}
        <div className="flex items-center gap-1 p-1 bg-[#1a1c2c] rounded-xl border border-[#2d3045] shrink-0">
          <button
            onClick={() => handleStatusFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedStatus === 'all'
                ? 'bg-purple-600 text-white'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            همه کالاها
          </button>
          <button
            onClick={() => handleStatusFilter('successful')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
              selectedStatus === 'successful'
                ? 'bg-emerald-600 text-white'
                : 'text-emerald-400 hover:text-emerald-300'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>کالاهای موفق</span>
          </button>
          <button
            onClick={() => handleStatusFilter('unsuccessful')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
              selectedStatus === 'unsuccessful'
                ? 'bg-rose-600 text-white'
                : 'text-rose-400 hover:text-rose-300'
            }`}
          >
            <Frown className="w-3.5 h-3.5" />
            <span>کالاهای ناموفق</span>
          </button>
        </div>

        {/* Category selector */}
        <div className="flex items-center gap-2 shrink-0">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#1a1c2c] border border-[#2d3045] text-xs text-neutral-200 focus:outline-none focus:border-purple-500"
          >
            <option value="all">تمامی دسته‌بندی‌ها</option>
            <option value="کالای دیجیتال">کالای دیجیتال</option>
            <option value="لوازم خانگی">لوازم خانگی</option>
            <option value="زیبایی و سلامت">زیبایی و سلامت</option>
            <option value="لوازم جانبی">لوازم جانبی</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="overflow-hidden rounded-2xl border border-[#232136] bg-[#12131e] shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-[#232136] bg-[#161726]/60 text-xs font-semibold text-neutral-400">
                <th className="py-3.5 px-4">کد و نام محصول</th>
                <th className="py-3.5 px-4">دسته‌بندی</th>
                <th className="py-3.5 px-4">قیمت</th>
                <th className="py-3.5 px-4">وضعیت عملکرد</th>
                <th className="py-3.5 px-4">نظرات خریداران</th>
                <th className="py-3.5 px-4">امتیاز</th>
                <th className="py-3.5 px-4 text-center">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e2030] text-xs text-neutral-300">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-neutral-500">
                    کالایی با این مشخصات یافت نشد.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const isSuccess = product.status === 'successful';
                  const positivePercentage = Math.round(
                    (product.positiveReviews / (product.reviewsCount || 1)) * 100
                  );

                  return (
                    <tr
                      key={product.id}
                      className="hover:bg-[#161828] transition-colors group cursor-pointer"
                      onClick={() => openProductModal(product)}
                    >
                      {/* Name & Code */}
                      <td className="py-3.5 px-4">
                        <div className="flex flex-col">
                          <span className="font-semibold text-white group-hover:text-purple-300 transition-colors line-clamp-1 max-w-sm">
                            {product.title}
                          </span>
                          <span className="font-mono text-[11px] text-neutral-500 mt-0.5">
                            {product.code}
                          </span>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-4 text-neutral-400 whitespace-nowrap">
                        {product.category}
                      </td>

                      {/* Price */}
                      <td className="py-3.5 px-4 font-mono font-medium text-white whitespace-nowrap">
                        {formatToman(product.price)}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {isSuccess ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-[11px] font-medium">
                            <Award className="w-3.5 h-3.5" />
                            <span>کالای موفق</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300 text-[11px] font-medium">
                            <Frown className="w-3.5 h-3.5" />
                            <span>کالای ناموفق</span>
                          </span>
                        )}
                      </td>

                      {/* Reviews breakdown */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex flex-col">
                          <span className="font-mono text-neutral-200">
                            {formatPersianNumber(product.reviewsCount)} نظر
                          </span>
                          <span className={`text-[11px] font-medium ${isSuccess ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {toPersianDigits(positivePercentage)}٪ رضایت مثبت
                          </span>
                        </div>
                      </td>

                      {/* Rating */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          <span className="font-mono font-bold text-white">
                            {toPersianDigits(product.rating)}
                          </span>
                        </div>
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openProductModal(product);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#202236] hover:bg-purple-900/40 text-purple-300 border border-[#2f314c] hover:border-purple-500/50 transition-colors inline-flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>نظرات سالانه</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Yearly Reviews & Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-2xl bg-[#12131e] border border-purple-500/40 p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#232136] pb-4">
              <div>
                <span className="font-mono text-xs text-purple-400">{selectedProduct.code}</span>
                <h3 className="text-base font-bold text-white mt-1 leading-snug">
                  {selectedProduct.title}
                </h3>
              </div>
              <button
                onClick={closeProductModal}
                className="p-1 rounded-lg bg-[#1a1b2b] hover:bg-[#25283c] text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Overall Sentiment Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-[#181928] border border-[#26283d] text-center">
                <span className="text-xs text-neutral-400 block mb-1">کل نظرات ثبت شده</span>
                <span className="text-lg font-bold font-mono text-white">
                  {formatPersianNumber(selectedProduct.reviewsCount)}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#181928] border border-emerald-500/30 text-center">
                <span className="text-xs text-emerald-400 block mb-1 flex items-center justify-center gap-1">
                  <ThumbsUp className="w-3 h-3" /> نظرات مثبت
                </span>
                <span className="text-lg font-bold font-mono text-emerald-300">
                  {formatPersianNumber(selectedProduct.positiveReviews)}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#181928] border border-rose-500/30 text-center">
                <span className="text-xs text-rose-400 block mb-1 flex items-center justify-center gap-1">
                  <ThumbsDown className="w-3 h-3" /> نظرات منفی
                </span>
                <span className="text-lg font-bold font-mono text-rose-300">
                  {formatPersianNumber(selectedProduct.negativeReviews)}
                </span>
              </div>
            </div>

            {/* Yearly reviews breakdown (نظرات هر سال) */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-neutral-200 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-400" />
                <span>روند نظرات و رضایت خریداران در هر سال</span>
              </h4>

              <div className="space-y-2.5">
                {selectedProduct.yearlyStats.map((stat) => (
                  <div key={stat.year} className="p-3 rounded-xl bg-[#161828] border border-[#23253b]">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-white">سال {stat.year}</span>
                      <span className="text-neutral-400 font-mono">
                        {formatPersianNumber(stat.reviews)} نظر ثبت‌شده
                      </span>
                      <span className={`font-bold font-mono ${stat.satisfactionRate >= 70 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {toPersianDigits(stat.satisfactionRate)}٪ رضایت
                      </span>
                    </div>

                    {/* Satisfaction progress bar */}
                    <div className="w-full h-2 rounded-full bg-[#202236] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          stat.satisfactionRate >= 70 ? 'bg-emerald-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${stat.satisfactionRate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#232136]">
              <button
                onClick={closeProductModal}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition-colors"
              >
                بستن پنجره
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
