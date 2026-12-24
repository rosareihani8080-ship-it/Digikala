import { useEffect, useState } from 'react';
import { StatMetric } from '../types/dashboard';
import { fetchDashboardStats } from '../api/dashboardApi';
import { buildDashboardMetrics } from '../metrics';

// آمار کارت‌های داشبورد را از بک‌اند می‌گیرد
export const useDashboardMetrics = (refreshKey: number) => {
  const [metrics, setMetrics] = useState<StatMetric[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchDashboardStats();
        console.log('Dashboard API data:', data);
        setMetrics(buildDashboardMetrics(data));
      } catch (error) {
        console.error('Dashboard API error:', error);
      }
    };

    load();
  }, [refreshKey]);

  return metrics;
};