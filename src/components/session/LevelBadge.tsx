import { LEVELS } from '@/constants'
import type { Level } from '@/types'

interface LevelBadgeProps {
  level: Level
}

export default function LevelBadge({ level }: LevelBadgeProps) {
  const label = LEVELS.find((l) => l.value === level)?.label ?? level
  return (
    <span className="bg-bg-card border border-border text-text-secondary text-xs px-3 py-1 rounded-full">
      {label}
    </span>
  )
}
