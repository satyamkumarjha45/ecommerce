import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      ids: [],

      toggle: (productId) => {
        const ids = get().ids
        const isWishlisted = ids.includes(productId)
        set({
          ids: isWishlisted
            ? ids.filter((id) => id !== productId)
            : [...ids, productId],
        })
      },

      isWishlisted: (productId) => get().ids.includes(productId),

      clear: () => set({ ids: [] }),
    }),
    {
      name: 'wilddogs-wishlist',
    }
  )
)