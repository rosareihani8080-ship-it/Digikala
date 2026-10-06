
import React, { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from 'react-router-dom';

import { DashboardView } from './components/DashboardView';
import { ProductsView } from './components/ProductsView';
import { PredictionView } from './components/PredictionView';
import { ChatbotView } from './components/ChatbotView';
import { TopBar } from './components/TopBar';

import {
  StatMetric,
  ProductItem,
} from './types/dashboard';

// ==============================
// Types
// ==============================

type NavigationTab =
  | 'dashboard'
  | 'products'
  | 'forecast'
  | 'chatbot'
  | 'comments' ;

// ==============================
// Main App Content
// ==============================

function AppContent() {

  const navigate = useNavigate();
  const location = useLocation();

  // ==============================
  // Navigation
  // ==============================

  const getTabFromPath = (): NavigationTab => {

    if (location.pathname.startsWith('/products')) {
      return 'products';
    }

    if (location.pathname.startsWith('/forecast')) {
      return 'forecast';
    }

    if (location.pathname.startsWith('/chatbot')) {
      return 'chatbot';
    }
    if (location.pathname.startsWith('/comments')) {
      return 'comments';
    }

       return 'dashboard';
  };

  const activeTab = getTabFromPath();

  const [subLocation, setSubLocation] =
    useState<string>('شاخص‌های کلیدی عملکرد');

  // ==============================
  // Dashboard
  // ==============================

  const [metrics, setMetrics] =
    useState<StatMetric[]>([]);

  // ==============================
  // Products
  // ==============================

  const [products, setProducts] =
    useState<ProductItem[]>([]);

  // ==============================
  // Dashboard API
  // ==============================

  useEffect(() => {

    const fetchDashboardStats = async () => {

      try {

        const response = await fetch(
          'http://127.0.0.1:8000/api/dashboard-stats/'
        );

        if (!response.ok) {
          throw new Error(
            `HTTP error: ${response.status}`
          );
        }

        const data = await response.json();

        console.log(
          'Dashboard API data:',
          data
        );

        const dashboardMetrics: StatMetric[] = [

          {
            id: 'products',
            title: 'تعداد کالاها',
            value: Number(
              data.total_products
            ).toLocaleString('en-US'),
            numericValue: Number(
              data.total_products
            ),
            iconType: 'products',
            accentColor: '#3b82f6',
            subtitle: 'تعداد کل کالاهای موجود',
            trend: '',
          },

          {
            id: 'success-products',
            title: 'کالاهای موفق',
            value: Number(
              data.real_products
            ).toLocaleString('en-US'),
            numericValue: Number(
              data.real_products
            ),
            iconType: 'success-products',
            accentColor: '#34d399',
            subtitle: 'کالاهای واقعی',
            trend: '',
          },

          {
            id: 'fail-products',
            title: 'کالاهای ناموفق',
            value: Number(
              data.fake_products
            ).toLocaleString('en-US'),
            numericValue: Number(
              data.fake_products
            ),
            iconType: 'fail-products',
            accentColor: '#f43f5e',
            subtitle: 'کالاهای تقلبی',
            trend: '',
          },

          {
            id: 'reviews',
            title: 'تعداد نظرات',
            value: Number(
              data.total_comments
            ).toLocaleString('en-US'),
            numericValue: Number(
              data.total_comments
            ),
            iconType: 'reviews',
            accentColor: '#f59e0b',
            subtitle: 'تعداد کل نظرات کاربران',
            trend: '',
          },

          {
            id: 'positive-comments',
            title: 'نظرات مثبت',
            value: Number(
              data.positive_comments
            ).toLocaleString('en-US'),
            numericValue: Number(
              data.positive_comments
            ),
            iconType: 'positive-reviews',
            accentColor: '#22c55e',
            subtitle: 'نظرات با وضعیت توصیه‌شده',
            trend: '',
          },

          {
            id: 'negative-comments',
            title: 'نظرات منفی',
            value: Number(
              data.negative_comments
            ).toLocaleString('en-US'),
            numericValue: Number(
              data.negative_comments
            ),
            iconType: 'negative-reviews',
            accentColor: '#ef4444',
            subtitle: 'نظرات با وضعیت توصیه‌نشده',
            trend: '',
          },

          {
            id: 'sellers',
            title: 'فروشنده‌ها',
            value: Number(
              data.total_sellers
            ).toLocaleString('en-US'),
            numericValue: Number(
              data.total_sellers
            ),
            iconType: 'users',
            accentColor: '#a855f7',
            subtitle: 'تعداد کل فروشندگان',
            trend: '',
          },

          {
            id: 'successful-sellers',
            title: 'فروشنده‌های موفق',
            value: Number(
              data.successful_sellers
            ).toLocaleString('en-US'),
            numericValue: Number(
              data.successful_sellers
            ),
            iconType: 'success-sellers',
            accentColor: '#34d399',
            subtitle:
              'فروشندگان با میانگین امتیاز ۵۰ یا بیشتر',
            trend: '',
          },

          {
            id: 'failed-sellers',
            title: 'فروشنده‌های ناموفق',
            value: Number(
              data.failed_sellers
            ).toLocaleString('en-US'),
            numericValue: Number(
              data.failed_sellers
            ),
            iconType: 'fail-sellers',
            accentColor: '#f43f5e',
            subtitle:
              'فروشندگان با میانگین امتیاز کمتر از ۵۰',
            trend: '',
          },

        ];

        setMetrics(dashboardMetrics);

      } catch (error) {

        console.error(
          'Dashboard API error:',
          error
        );

      }

    };

    fetchDashboardStats();

  }, []);

  // ==============================
  // Products API
  // ==============================

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const response = await fetch(
          'http://127.0.0.1:8000/api/products/?page=1&page_size=20'
        );

        if (!response.ok) {
          throw new Error(
            `HTTP error: ${response.status}`
          );
        }

        const data = await response.json();

        console.log(
          'Products API data:',
          data
        );

        const apiProducts: ProductItem[] =
          data.results.map(
            (product: any) => ({

              id: Number(product.id),

              code: String(product.id),

              title: product.title ?? '',

              category:
                product.brand || 'بدون برند',

              price:
                Number(product.price ?? 0),

              status: 'successful',

              reviewsCount:
                Number(product.rate_cnt ?? 0),

              positiveReviews: 0,

              negativeReviews: 0,

              rating:
                Number(product.rate ?? 0),

              stock: 0,

              salesVolume: 0,

              yearlyStats: [],

            })
          );

        setProducts(apiProducts);

      } catch (error) {

        console.error(
          'Products API error:',
          error
        );

      }

    };

    if (activeTab === 'products') {
      fetchProducts();
    }

  }, [activeTab]);

  // ==============================
  // Navigation
  // ==============================

 const handleTabChange = (tab: NavigationTab) => {
  if (tab === 'dashboard') {
    navigate('/');
    setSubLocation('شاخص‌های کلیدی عملکرد');
  } else if (tab === 'products') {
    navigate('/products');
    setSubLocation('نظرات هر سال و فهرست کالاها');
  } else if (tab === 'comments') {
    navigate('/comments');
    setSubLocation('نظرات');
  } else if (tab === 'forecast') {
    navigate('/forecast');
    setSubLocation('تحلیل احساسات و رشد کیفی');
  } else if (tab === 'chatbot') {
    navigate('/chatbot');
    setSubLocation('مشاور هوشمند با هوش مصنوعی');
  }

  };

  // ==============================
  // Active View
  // ==============================

  const renderActiveView = () => {

    if (activeTab === 'dashboard') {
      return (
        <DashboardView
          metrics={metrics}
          onNavigateToTab={handleTabChange}
        />
      );
    }

    if (activeTab === 'products') {
      return (
        <ProductsView
          products={products}
          onUpdateSubLocation={setSubLocation}
        />
      );
    }

    if (activeTab === 'forecast') {
      return (
        <PredictionView
          onUpdateSubLocation={setSubLocation}
        />
      );
    }

    if (activeTab === 'chatbot') {
      return (
        <ChatbotView
          onUpdateSubLocation={setSubLocation}
        />
      );
    }

    return (
      <DashboardView
        metrics={metrics}
        onNavigateToTab={handleTabChange}
      />
    );

  };

  // ==============================
  // Main UI
  // ==============================

  return (

    <div
      className="min-h-screen bg-[#f8f9fb]"
      dir="rtl"
    >

      <TopBar
        activeTab={activeTab}
        onNavigate={handleTabChange}
        subLocation={subLocation}
      />

      <main className="w-full">
        {renderActiveView()}
      </main>

    </div>

  );

}

// ==============================
// Router
// ==============================

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="*"
          element={<AppContent />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;

