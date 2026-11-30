import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type CtaLinkProps = {
  href: string
  children: React.ReactNode
  variant?: 'dark' | 'light'
  size?: 'sm' | 'md'
  arrow?: boolean
  className?: string
  external?: boolean
}

export function CtaLink({
  href,
  children,
  variant = 'dark',
  size = 'md',
  arrow = false,
  className,
  external = false,
}: CtaLinkProps) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'group inline-flex whitespace-nowrap items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-out',
        'hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-12px_rgba(122,74,58,0.5)] active:translate-y-0',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        variant === 'dark' &&
          'bg-primary text-primary-foreground hover:bg-accent',
        variant === 'light' &&
          'border border-white/60 bg-secondary text-foreground hover:bg-white',
        size === 'md' && 'h-12 px-7 text-[15px]',
        size === 'sm' && 'h-11 px-6 text-sm',
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </a>
  )
}
