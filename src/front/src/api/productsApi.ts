import { API_BASE_URL } from './baseUrl';

export const fetchProducts = async () => {
  const response = await fetch(`${API_BASE_URL}/products/?page=1&page_size=20`);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return response.json();
};