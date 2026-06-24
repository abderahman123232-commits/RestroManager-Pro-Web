import { cn } from '@/lib/utils'

interface CardProps {
  className?: string
  children?: React.ReactNode
  onClick?: () => void
}

export function Card({ className, children, onClick }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-dark-600 bg-dark-800 p-4 shadow-lg',
        onClick && 'cursor-pointer hover:border-dark-400 transition-colors',
        className,
      )}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children }: CardProps) {
  return <div className={cn('mb-3', className)}>{children}</div>
}

export function CardTitle({ className, children }: CardProps) {
  return <h3 className={cn('text-lg font-bold text-white', className)}>{children}</h3>
}

export function CardContent({ className, children }: CardProps) {
  return <div className={cn('', className)}>{children}</div>
}
