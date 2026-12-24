import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NavigationTab } from '../types/dashboard';
import { TABS } from '../constants/tabs';

// جابه‌جایی بین منوها + متن breadcrumb
export const useTabNavigation = () => {
  const navigate = useNavigate();

  const [subLocation, setSubLocation] = useState<string>(
    TABS.dashboard.subLocation
  );

  const handleTabChange = (tab: NavigationTab) => {
    navigate(TABS[tab].path);
    setSubLocation(TABS[tab].subLocation);
  };

  return { subLocation, setSubLocation, handleTabChange };
};