import { TOPICS } from '@/constants'
import type { Topic } from '@/types'

interface TopicBadgeProps {
  topic: Topic
}

export default function TopicBadge({ topic }: TopicBadgeProps) {
  const label = TOPICS.find((t) => t.value === topic)?.label ?? topic
  return (
    <span className="bg-primary/20 text-primary text-xs px-3 py-1 rounded-full">
      {label}
    </span>
  )
}
