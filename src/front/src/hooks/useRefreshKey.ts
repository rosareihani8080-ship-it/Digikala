import { useState } from 'react';

// با هر بار refresh، عدد زیاد می‌شود و داده‌ها دوباره از بک‌اند گرفته می‌شوند
export const useRefreshKey = () => {
  const [refreshKey, setRefreshKey] = useState<number>(0);

  const refresh = () => setRefreshKey((key) => key + 1);

  return { refreshKey, refresh };
};