/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { FooterBar } from './components/FooterBar';
import { MainContent } from './components/MainContent';
import { SyncModal } from './components/SyncModal';
import { useDashboardData } from './hooks/useDashboardData';
import { useDashboardNavigation } from './hooks/useDashboardNavigation';

export default function App() {
  const { metrics, products, refreshData } = useDashboardData();
  const { activeTab, subLocation, navigateToTab, updateSubLocation } = useDashboardNavigation('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0c0d14] text-[#f1f3f9] selection:bg-purple-600 selection:text-white flex justify-center items-start p-2 sm:p-4 lg:p-6" dir="rtl">
      {/* Central Application Window Frame */}
      <div className="w-full max-w-[1400px] rounded-3xl bg-[#0f1019] border border-[#222336] shadow-2xl flex overflow-hidden">
        {/* Main Content Viewport (Left side in RTL) */}
        <div className="flex-1 flex flex-col justify-between p-4 sm:p-6 lg:p-8 overflow-y-auto min-w-0">
          <div>
            <TopBar
              activeTab={activeTab}
              onNavigate={navigateToTab}
              subLocation={subLocation}
            />

            <main>
              <MainContent
                activeTab={activeTab}
                metrics={metrics}
                products={products}
                onNavigateToTab={navigateToTab}
                onUpdateSubLocation={updateSubLocation}
              />
            </main>
          </div>

          <FooterBar onOpenSync={() => setIsSyncModalOpen(true)} />
        </div>

        {/* Sidebar Navigation (Right side in RTL) */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={navigateToTab}
          onOpenSync={() => setIsSyncModalOpen(true)}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
      </div>

      {/* SQL Cache & Storage Diagnostics Modal */}
      <SyncModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
        onRefreshAll={refreshData}
      />
    </div>
  );
}
