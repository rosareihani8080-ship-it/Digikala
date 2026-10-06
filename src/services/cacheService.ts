/**
 * @file cacheService.ts
 * Dedicated caching layer for heavy SQL query datasets, catalog items, and metrics.
 * Provides instant in-memory retrieval, localStorage persistence, and TTL management.
 */

import { StatMetric, ProductItem } from '../types/dashboard';
import { INITIAL_METRICS, MOCK_PRODUCTS } from '../data/mockData';

export interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttlMs: number;
  version: string;
}

export interface CacheStats {
  hitCount: number;
  missCount: number;
  lastSyncTime: number;
  totalEntries: number;
  storageUsageKb: number;
}

const CACHE_PREFIX = 'dk_sql_cache_';
const DEFAULT_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours
const MEMORY_CACHE = new Map<string, CacheEntry<unknown>>();

let stats: CacheStats = {
  hitCount: 0,
  missCount: 0,
  lastSyncTime: Date.now(),
  totalEntries: 0,
  storageUsageKb: 0,
};

class DataCacheService {
  /**
   * Retrieve cached data. Checks RAM (memory) first, then persistent storage.
   */
  get<T>(key: string): T | null {
    const memoryItem = MEMORY_CACHE.get(key) as CacheEntry<T> | undefined;

    if (memoryItem) {
      if (this.isValid(memoryItem)) {
        stats.hitCount++;
        return memoryItem.data;
      }
      MEMORY_CACHE.delete(key);
    }

    try {
      const stored = localStorage.getItem(`${CACHE_PREFIX}${key}`);
      if (stored) {
        const parsed: CacheEntry<T> = JSON.parse(stored);
        if (this.isValid(parsed)) {
          // Promote to fast memory cache
          MEMORY_CACHE.set(key, parsed);
          stats.hitCount++;
          return parsed.data;
        }
        localStorage.removeItem(`${CACHE_PREFIX}${key}`);
      }
    } catch {
      // Storage access failure fallback
    }

    stats.missCount++;
    return null;
  }

  /**
   * Save data into memory and persistent cache.
   */
  set<T>(key: string, data: T, ttlMs: number = DEFAULT_TTL_MS): void {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      ttlMs,
      version: '1.0.0',
    };

    MEMORY_CACHE.set(key, entry);

    try {
      localStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(entry));
    } catch {
      // Ignore if localStorage quota exceeded
    }

    this.updateStats();
  }

  /**
   * Check if cache entry is still valid according to TTL.
   */
  private isValid<T>(entry: CacheEntry<T>): boolean {
    return Date.now() - entry.timestamp < entry.ttlMs;
  }

  /**
   * Invalidate specific key or entire cache.
   */
  invalidate(key?: string): void {
    if (key) {
      MEMORY_CACHE.delete(key);
      try {
        localStorage.removeItem(`${CACHE_PREFIX}${key}`);
      } catch {
        // noop
      }
    } else {
      MEMORY_CACHE.clear();
      try {
        const keysToRemove: string[] = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k?.startsWith(CACHE_PREFIX)) {
            keysToRemove.push(k);
          }
        }
        keysToRemove.forEach((k) => localStorage.removeItem(k));
      } catch {
        // noop
      }
    }
    this.updateStats();
  }

  /**
   * Get cached dashboard metrics or compute/fallback to initial data.
   */
  async getMetrics(): Promise<{ data: StatMetric[]; fromCache: boolean }> {
    const cached = this.get<StatMetric[]>('dashboard_metrics');
    if (cached) {
      return { data: cached, fromCache: true };
    }

    // Cache warm up
    this.set('dashboard_metrics', INITIAL_METRICS);
    return { data: INITIAL_METRICS, fromCache: false };
  }

  /**
   * Get cached products list or fallback.
   */
  async getProducts(): Promise<{ data: ProductItem[]; fromCache: boolean }> {
    const cached = this.get<ProductItem[]>('catalog_products');
    if (cached) {
      return { data: cached, fromCache: true };
    }

    this.set('catalog_products', MOCK_PRODUCTS);
    return { data: MOCK_PRODUCTS, fromCache: false };
  }

  /**
   * Re-sync backend data into cache.
   */
  async refreshAll(): Promise<void> {
    this.set('dashboard_metrics', INITIAL_METRICS);
    this.set('catalog_products', MOCK_PRODUCTS);
    stats.lastSyncTime = Date.now();
    this.updateStats();
  }

  /**
   * Get cache diagnostics.
   */
  getStats(): CacheStats {
    this.updateStats();
    return { ...stats };
  }

  private updateStats(): void {
    stats.totalEntries = MEMORY_CACHE.size;
    let size = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k?.startsWith(CACHE_PREFIX)) {
          size += (localStorage.getItem(k)?.length || 0) * 2;
        }
      }
    } catch {
      // noop
    }
    stats.storageUsageKb = Math.round(size / 1024);
  }
}

export const cacheService = new DataCacheService();
