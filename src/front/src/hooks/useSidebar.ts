import { useState } from 'react';

// باز و بسته بودن سایدبار
export const useSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);

  const toggle = () => setIsCollapsed((prev) => !prev);

  return { isCollapsed, toggle };
};