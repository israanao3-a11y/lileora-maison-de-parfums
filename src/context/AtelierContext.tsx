import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { FRAGRANCES, FragranceUniverse } from '../data/fragrances';

export type AllocationFormat = 'flacon-100ml' | 'discovery-vial-10ml';

export interface CoffretItem {
  fragranceId: string;
  format: AllocationFormat;
  quantity: number;
}

interface AtelierContextValue {
  items: CoffretItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (fragranceId: string, format?: AllocationFormat) => void;
  updateQuantity: (fragranceId: string, format: AllocationFormat, delta: number) => void;
  removeItem: (fragranceId: string, format: AllocationFormat) => void;
  clearCoffret: () => void;
  totalCount: number;
  estimatedTotalMad: number;
  getFragrance: (id: string) => FragranceUniverse | undefined;
}

const STORAGE_KEY = 'lileora_coffret_preview_v1';

const AtelierContext = createContext<AtelierContextValue | null>(null);

export const AtelierProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CoffretItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
    return [];
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const addItem = (fragranceId: string, format: AllocationFormat = 'flacon-100ml') => {
    setItems((prev) => {
      const existing = prev.find((i) => i.fragranceId === fragranceId && i.format === format);
      if (existing) {
        return prev.map((i) =>
          i.fragranceId === fragranceId && i.format === format
            ? { ...i, quantity: Math.min(i.quantity + 1, 10) }
            : i
        );
      }
      return [...prev, { fragranceId, format, quantity: 1 }];
    });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (fragranceId: string, format: AllocationFormat, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.fragranceId === fragranceId && i.format === format
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (fragranceId: string, format: AllocationFormat) => {
    setItems((prev) =>
      prev.filter((i) => !(i.fragranceId === fragranceId && i.format === format))
    );
  };

  const clearCoffret = () => setItems([]);

  const getFragrance = (id: string) => FRAGRANCES.find((f) => f.id === id);

  const totalCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const estimatedTotalMad = useMemo(
    () =>
      items.reduce((acc, item) => {
        const fragrance = FRAGRANCES.find((f) => f.id === item.fragranceId);
        if (!fragrance) return acc;
        const unitPrice =
          item.format === 'flacon-100ml'
            ? fragrance.samplePriceMad
            : Math.round(fragrance.samplePriceMad * 0.18);
        return acc + unitPrice * item.quantity;
      }, 0),
    [items]
  );

  const value: AtelierContextValue = {
    items,
    isDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    addItem,
    updateQuantity,
    removeItem,
    clearCoffret,
    totalCount,
    estimatedTotalMad,
    getFragrance,
  };

  return <AtelierContext.Provider value={value}>{children}</AtelierContext.Provider>;
};

export function useAtelier() {
  const ctx = useContext(AtelierContext);
  if (!ctx) throw new Error('useAtelier must be used inside AtelierProvider');
  return ctx;
}
