import { cn } from '@/lib/utils'

interface SelectPillProps {
  label: string
  selected: boolean
  onClick: () => void
  multi?: boolean
}

export default function SelectPill({ label, selected, onClick, multi = false }: SelectPillProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-4 py-2 rounded-full text-sm font-medium border transition-all',
        selected
          ? 'bg-primary border-primary text-white'
          : 'bg-transparent border-border text-text-secondary hover:border-primary/50 hover:text-white',
        multi && selected && 'ring-2 ring-primary/30'
      )}
    >
      {label}
    </button>
  )
}
