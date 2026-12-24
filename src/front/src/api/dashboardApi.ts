import { API_BASE_URL } from './baseUrl';

export const fetchDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard-stats/`);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return response.json();
};