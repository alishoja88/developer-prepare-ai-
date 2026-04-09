import { Loader2 } from 'lucide-react'

interface LoadingSpinnerProps {
  message?: string
}

export default function LoadingSpinner({ message }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center mt-32 gap-4">
      <Loader2 className="w-8 h-8 text-primary animate-spin" />
      {message && <p className="text-text-secondary text-sm">{message}</p>}
    </div>
  )
}
