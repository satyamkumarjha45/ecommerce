import { useWishlistStore } from '@/store/wishlistStore'

export function useWishlist() {
  const toggle = useWishlistStore((s) => s.toggle)
  const isWishlisted = useWishlistStore((s) => s.isWishlisted)
  const ids = useWishlistStore((s) => s.ids)

  return {
    toggle,
    isWishlisted,
    wishlistCount: ids.length,
  }
}