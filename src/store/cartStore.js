import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, selectedSize) => {
        const items = get().items
        const existingIndex = items.findIndex(
          (item) => item.id === product.id && item.selectedSize === selectedSize
        )

        if (existingIndex !== -1) {
          // Item already in cart — increment quantity
          const updated = [...items]
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + 1,
          }
          set({ items: updated })
        } else {
          // New item
          set({
            items: [...items, { ...product, selectedSize, quantity: 1 }],
          })
        }
      },

      removeItem: (productId, selectedSize) => {
        set({
          items: get().items.filter(
            (item) =>
              !(item.id === productId && item.selectedSize === selectedSize)
          ),
        })
      },

      updateQuantity: (productId, selectedSize, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, selectedSize)
          return
        }
        set({
          items: get().items.map((item) =>
            item.id === productId && item.selectedSize === selectedSize
              ? { ...item, quantity }
              : item
          ),
        })
      },

      clearCart: () => set({ items: [] }),

      // Derived values
      getItemCount: () =>
        get().items.reduce((total, item) => total + item.quantity, 0),

      getTotal: () =>
        get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
    }),
    {
      name: 'wilddogs-cart',   // localStorage key
    }
  )
)