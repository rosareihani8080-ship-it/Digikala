import { useState, useEffect, useCallback } from 'react';
import { StatMetric, ProductItem } from '../types/dashboard';
import { cacheService, CacheStats } from '../services/cacheService';

export function useDashboardData() {
  const [metrics, setMetrics] = useState<StatMetric[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFromCache, setIsFromCache] = useState(false);
  const [cacheStats, setCacheStats] = useState<CacheStats>(() => cacheService.getStats());

  const loadData = useCallback(async () => {
    setIsLoading(true);
    const [metricsRes, productsRes] = await Promise.all([
      cacheService.getMetrics(),
      cacheService.getProducts(),
    ]);

    setMetrics(metricsRes.data);
    setProducts(productsRes.data);
    setIsFromCache(metricsRes.fromCache || productsRes.fromCache);
    setCacheStats(cacheService.getStats());
    setIsLoading(false);
  }, []);

  const refreshData = useCallback(async () => {
    setIsLoading(true);
    await cacheService.refreshAll();
    await loadData();
    setIsLoading(false);
  }, [loadData]);

  const clearCache = useCallback(() => {
    cacheService.invalidate();
    setCacheStats(cacheService.getStats());
    setIsFromCache(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    metrics,
    products,
    isLoading,
    isFromCache,
    cacheStats,
    refreshData,
    clearCache,
  };
}
