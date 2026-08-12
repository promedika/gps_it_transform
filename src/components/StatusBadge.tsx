import { statusMeta } from '../data/projects'
import type { Status } from '../types'

export interface StatusBadgeProps {
  status: Status
  size?: 'sm' | 'md'
  uppercase?: boolean
}

export function StatusBadge({
  status,
  size = 'sm',
  uppercase = false,
}: StatusBadgeProps) {
  const meta = statusMeta[status]
  const sizeClass =
    size === 'md'
      ? 'text-[12px] px-3 py-1.5 gap-2'
      : 'text-[11px] px-2.5 py-1 gap-1.5'

  return (
    <span
      className={`inline-flex items-center rounded-full border font-semibold ${meta.badgeClass} ${sizeClass} ${
        uppercase ? 'uppercase tracking-[0.12em]' : ''
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
      {meta.label}
    </span>
  )
}

export default StatusBadge
