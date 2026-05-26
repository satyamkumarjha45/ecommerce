import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'

export function useCart() {
  const items = useCartStore((s) => s.items)
  const addItem = useCartStore((s) => s.addItem)
  const removeItem = useCartStore((s) => s.removeItem)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const clearCart = useCartStore((s) => s.clearCart)
  const getItemCount = useCartStore((s) => s.getItemCount)
  const getTotal = useCartStore((s) => s.getTotal)
  const openCart = useUIStore((s) => s.openCart)

  const addAndOpen = (product, selectedSize) => {
    addItem(product, selectedSize)
    openCart()
  }

  return {
    items,
    addItem,
    addAndOpen,
    removeItem,
    updateQuantity,
    clearCart,
    itemCount: getItemCount(),
    total: getTotal(),
  }
}