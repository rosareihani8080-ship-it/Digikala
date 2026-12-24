import React, { useEffect, useState } from 'react';
import {
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  ChevronRight,
  ChevronLeft,
  ShoppingBag,
} from 'lucide-react';
import { formatPersianNumber, toPersianDigits } from '../utils/helpers';

interface CommentItem {
  id: number;
  title: string | null;
  body: string | null;
  rate: number | null;
  recommendation_status: string | null;
  is_buyer: boolean | null;
  product_id: number | null;
  likes: number | null;
  dislikes: number | null;
  seller_title: string | null;
}

interface CommentsViewProps {
  onUpdateSubLocation: (subLocation: string) => void;
}

type StatusFilter = 'all' | 'recommended' | 'not_recommended';

const PAGE_SIZE = 20;

export const CommentsView: React.FC<CommentsViewProps> = ({
  onUpdateSubLocation,
}) => {
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [status, setStatus] = useState<StatusFilter>('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchComments = async () => {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams({
          page: String(page),
          page_size: String(PAGE_SIZE),
        });

        if (status !== 'all') {
          params.set('status', status);
        }

        const response = await fetch(
          `http://127.0.0.1:8000/api/comments/?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        setComments(data.results);
        setTotalPages(data.total_pages);
        setTotalCount(data.count);
      } catch (err) {
        console.error('Comments API error:', err);
        setError('دریافت نظرات از سرور با خطا مواجه شد.');
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [page, status]);

  const handleStatusChange = (newStatus: StatusFilter) => {
    setStatus(newStatus);
    setPage(1);

    if (newStatus === 'recommended') {
      onUpdateSubLocation('نظرات مثبت');
    } else if (newStatus === 'not_recommended') {
      onUpdateSubLocation('نظرات منفی');
    } else {
      onUpdateSubLocation('نظرات');
    }
  };

  const statusButtons: { id: StatusFilter; label: string }[] = [
    { id: 'all', label: 'همه نظرات' },
    { id: 'recommended', label: 'مثبت' },
    { id: 'not_recommended', label: 'منفی' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-[#12131e] border border-[#232136]">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-purple-400" />
            <span>مدیریت و تحلیل نظرات کاربران</span>
          </h2>
          <p className="text-xs md:text-sm text-neutral-400 mt-1">
            {formatPersianNumber(totalCount)} نظر یافت شد
          </p>
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-1 p-1 bg-[#1a1c2c] rounded-xl border border-[#2d3045] shrink-0">
          {statusButtons.map((btn) => (
            <button
              key={btn.id}
              onClick={() => handleStatusChange(btn.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                status === btn.id
                  ? 'bg-purple-600 text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/30 text-xs text-rose-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="p-10 text-center text-xs text-neutral-400 animate-pulse">
          در حال دریافت نظرات...
        </div>
      ) : (
        <div className="space-y-3">
          {comments.map((c) => {
            const isPositive = c.recommendation_status === 'recommended';
            const isNegative = c.recommendation_status === 'not_recommended';

            return (
              <div
                key={c.id}
                className="p-4 rounded-xl bg-[#141523] border border-[#26283b] space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-bold text-white">
                    {c.title || 'بدون عنوان'}
                  </h3>

                  <span
                    className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
                      isPositive
                        ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                        : isNegative
                        ? 'bg-rose-950/40 border-rose-500/30 text-rose-300'
                        : 'bg-[#1a1c2c] border-[#2d3045] text-neutral-400'
                    }`}
                  >
                    {isPositive
                      ? 'توصیه می‌کنم'
                      : isNegative
                      ? 'توصیه نمی‌کنم'
                      : 'نامشخص'}
                  </span>
                </div>

                {c.body && (
                  <p className="text-xs text-neutral-300 leading-6 line-clamp-3">
                    {c.body}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-neutral-500">
                  {c.rate !== null && (
                    <span>امتیاز: {toPersianDigits(c.rate)}</span>
                  )}
                  <span>کد کالا: {toPersianDigits(c.product_id ?? '—')}</span>
                  {c.seller_title && <span>فروشنده: {c.seller_title}</span>}
                  {c.is_buyer && (
                    <span className="flex items-center gap-1 text-purple-300">
                      <ShoppingBag className="w-3 h-3" />
                      خریدار
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <ThumbsUp className="w-3 h-3" />
                    {toPersianDigits(c.likes ?? 0)}
                  </span>
                  <span className="flex items-center gap-1">
                    <ThumbsDown className="w-3 h-3" />
                    {toPersianDigits(c.dislikes ?? 0)}
                  </span>
                </div>
              </div>
            );
          })}

          {!error && comments.length === 0 && (
            <div className="p-10 text-center text-xs text-neutral-400">
              نظری برای نمایش وجود ندارد.
            </div>
          )}
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-center gap-3 text-xs text-neutral-300">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page <= 1 || loading}
          className="p-2 rounded-lg bg-[#1a1c2c] border border-[#2d3045] hover:text-white disabled:opacity-40"
          aria-label="صفحه قبل"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <span>
          صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
        </span>

        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page >= totalPages || loading}
          className="p-2 rounded-lg bg-[#1a1c2c] border border-[#2d3045] hover:text-white disabled:opacity-40"
          aria-label="صفحه بعد"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
