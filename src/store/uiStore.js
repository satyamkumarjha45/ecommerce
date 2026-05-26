import { create } from 'zustand'

export const useUIStore = create((set) => ({
  isCartOpen: false,
  isQuickViewOpen: false,
  activeProductId: null,

  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

  openQuickView: (productId) =>
    set({ isQuickViewOpen: true, activeProductId: productId }),
  closeQuickView: () =>
    set({ isQuickViewOpen: false, activeProductId: null }),
}))