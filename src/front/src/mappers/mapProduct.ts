// یک ردیف خام API را به شکلی که ProductsView می‌خواهد تبدیل می‌کند
export const mapProduct = (product: any) => ({
  id: Number(product.id),
  code: String(product.id),
  title: product.title ?? '',
  category: product.brand || 'بدون برند',
  price: Number(product.price ?? 0),
  status: 'successful',
  reviewsCount: Number(product.rate_cnt ?? 0),
  positiveReviews: 0,
  negativeReviews: 0,
  rating: Number(product.rate ?? 0),
  stock: 0,
  salesVolume: 0,
  yearlyStats: [],
});