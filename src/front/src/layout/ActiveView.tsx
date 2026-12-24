 
//  کدام صقحه نمایش داده شود که شامل چندین if بود ک به یک switch تبدیل
import { DashboardView } from '../components/DashboardView';
import { ProductsView } from '../components/ProductsView';
import { CommentsView } from '../components/CommentsView';
import { PredictionView } from '../components/PredictionView';
import { ChatbotView } from '../components/ChatbotView';
import { NavigationTab, StatMetric, ProductItem } from '../types/dashboard';

interface ActiveViewProps {
  activeTab: NavigationTab;
  metrics: StatMetric[];
  products: ProductItem[];
  onNavigate: (tab: NavigationTab) => void;
  onUpdateSubLocation: (subLocation: string) => void;
}

// بر اساس منوی فعال، صفحه‌ی درست را نشان می‌دهد
export function ActiveView({
  activeTab,
  metrics,
  products,
  onNavigate,
  onUpdateSubLocation,
}: ActiveViewProps) {
  switch (activeTab) {
    case 'products':
      return (
        <ProductsView
          products={products}
          onUpdateSubLocation={onUpdateSubLocation}
        />
      );
    case 'comments':
      return <CommentsView onUpdateSubLocation={onUpdateSubLocation} />;
    case 'forecast':
      return <PredictionView onUpdateSubLocation={onUpdateSubLocation} />;
    case 'chatbot':
      return <ChatbotView onUpdateSubLocation={onUpdateSubLocation} />;
    default:
      return <DashboardView metrics={metrics} onNavigateToTab={onNavigate} />;
  }
}