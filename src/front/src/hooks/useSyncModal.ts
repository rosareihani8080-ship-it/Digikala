import { useState } from 'react';

// باز و بسته بودن مودال همگام‌سازی
export const useSyncModal = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return {
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  };
};