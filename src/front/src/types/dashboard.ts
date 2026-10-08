export type NavigationTab = 'dashboard' | 'products' | 'comments' | 'forecast' | 'chatbot';
export interface BreadcrumbItem {
  id: string;
  label: string;
  tab?: NavigationTab;
  active?: boolean;
}

export interface StatMetric {
  id: string;
  title: string;
  value: string;
  numericValue: number;
  iconType: 'users' | 'reviews' | 'products' | 'success-sellers' | 'positive-reviews' | 'success-products' | 'fail-sellers' | 'negative-reviews' | 'fail-products';
  accentColor: string; // Tailwind color class
  trend?: string;
  subtitle?: string;
}

export interface ProductItem {
  id: string;
  code: string;
  title: string;
  category: string;
  price: number;
  reviewsCount: number;
  positiveReviews: number;
  negativeReviews: number;
  rating: number;
  status: 'successful' | 'unsuccessful';
  stock: number;
  salesVolume: number;
  yearlyStats: {
    year: string;
    reviews: number;
    satisfactionRate: number;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedSql?: string;
  dataSummary?: {
    label: string;
    value: string;
  }[];
}
