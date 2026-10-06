import React from 'react';
import { NavigationTab, ProductItem, StatMetric } from '../types/dashboard';
import { DashboardView } from './DashboardView';
import { ProductsView } from './ProductsView';
import { PredictionView } from './PredictionView';
import { ChatbotView } from './ChatbotView';

interface MainContentProps {
  activeTab: NavigationTab;
  metrics: StatMetric[];
  products: ProductItem[];
  onNavigateToTab: (tab: NavigationTab, sub?: string) => void;
  onUpdateSubLocation: (sub: string) => void;
}

export const MainContent: React.FC<MainContentProps> = ({
  activeTab,
  metrics,
  products,
  onNavigateToTab,
  onUpdateSubLocation,
}) => {
  switch (activeTab) {
    case 'dashboard':
      return (
        <DashboardView
          metrics={metrics}
          onNavigateToTab={onNavigateToTab}
        />
      );
    case 'products':
      return (
        <ProductsView
          products={products}
          onUpdateSubLocation={onUpdateSubLocation}
        />
      );
    case 'forecast':
      return (
        <PredictionView
          onUpdateSubLocation={onUpdateSubLocation}
        />
      );
    case 'chatbot':
      return (
        <ChatbotView
          onUpdateSubLocation={onUpdateSubLocation}
        />
      );
    default:
      return (
        <DashboardView
          metrics={metrics}
          onNavigateToTab={onNavigateToTab}
        />
      );
  }
};
