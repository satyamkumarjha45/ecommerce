import { Badge } from '@/components/ui/Badge'

export default function ProductBadge({ badge, isSoldOut }) {
  if (isSoldOut) return <Badge label="SOLD OUT" />
  if (!badge) return null
  return <Badge label={badge} />
}