import { Sidebar } from '../components/Sidebar';
import { SyncModal } from '../components/SyncModal';
import { ContentArea } from './ContentArea';
import { ActiveView } from './ActiveView';

import { useActiveTab } from '../hooks/useActiveTab';
import { useTabNavigation } from '../hooks/useTabNavigation';
import { useSidebar } from '../hooks/useSidebar';
import { useSyncModal } from '../hooks/useSyncModal';
import { useRefreshKey } from '../hooks/useRefreshKey';
import { useDashboardMetrics } from '../hooks/useDashboardMetrics';
import { useProducts } from '../hooks/useProducts';

// چیدمان اصلی: سایدبار (راست) + محتوا + مودال همگام‌سازی
export function MainLayout() {
  const activeTab = useActiveTab();
  const { subLocation, setSubLocation, handleTabChange } = useTabNavigation();

  const sidebar = useSidebar();
  const syncModal = useSyncModal();
  const { refreshKey, refresh } = useRefreshKey();

  const metrics = useDashboardMetrics(refreshKey);
  const products = useProducts(activeTab, refreshKey);

  return (
    <div className="min-h-screen flex bg-[#f8f9fb]" dir="rtl">
      <div className="sticky top-0 h-screen flex shrink-0">
        <Sidebar
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onOpenSync={syncModal.open}
          isCollapsed={sidebar.isCollapsed}
          onToggleCollapse={sidebar.toggle}
        />
      </div>

      <ContentArea
        activeTab={activeTab}
        subLocation={subLocation}
        onNavigate={handleTabChange}
      >
        <ActiveView
          activeTab={activeTab}
          metrics={metrics}
          products={products}
          onNavigate={handleTabChange}
          onUpdateSubLocation={setSubLocation}
        />
      </ContentArea>

      <SyncModal
        isOpen={syncModal.isOpen}
        onClose={syncModal.close}
        onRefreshAll={refresh}
      />
    </div>
  );
}