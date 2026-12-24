import { useEffect, useState } from 'react';
import { ProductItem, NavigationTab } from '../types/dashboard';
import { fetchProducts } from '../api/productsApi';
import { mapProduct } from '../mappers/mapProduct';

// لیست محصولات را فقط وقتی منوی «محصولات» فعال است می‌گیرد
export const useProducts = (activeTab: NavigationTab, refreshKey: number) => {
  const [products, setProducts] = useState<ProductItem[]>([]);

  useEffect(() => {
    if (activeTab !== 'products') return;

    const load = async () => {
      try {
        const data = await fetchProducts();
        console.log('Products API data:', data);
        setProducts(data.results.map(mapProduct));
      } catch (error) {
        console.error('Products API error:', error);
      }
    };

    load();
  }, [activeTab, refreshKey]);

  return products;
};