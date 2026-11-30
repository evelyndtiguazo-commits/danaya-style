'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { StarValue } from '@/lib/reviews-validation'

type StarSize = 'sm' | 'md' | 'lg'

const SIZE_CLASSES: Record<StarSize, string> = {
  sm: 'size-3.5',
  md: 'size-4',
  lg: 'size-6',
}

type StarRatingDisplayProps = {
  value: number
  size?: StarSize
  className?: string
  label?: string
}

export function StarRatingDisplay({
  value,
  size = 'md',
  className,
  label,
}: StarRatingDisplayProps) {
  const clamped = Math.max(0, Math.min(5, value))
  const accessibleLabel = label ?? `Puntuación de ${clamped.toFixed(1)} de 5 estrellas`

  return (
    <div
      className={cn('inline-flex items-center gap-1', className)}
      role="img"
      aria-label={accessibleLabel}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const fillRatio = Math.max(0, Math.min(1, clamped - (star - 1)))
        return (
          <span key={star} className="relative inline-flex shrink-0" aria-hidden="true">
            <Star className={cn(SIZE_CLASSES[size], 'text-border fill-muted/50')} />
            {fillRatio > 0 && (
              <span
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${fillRatio * 100}%` }}
              >
                <Star className={cn(SIZE_CLASSES[size], 'fill-[#c88a2e] text-[#c88a2e]')} />
              </span>
            )}
          </span>
        )
      })}
    </div>
  )
}

type StarRatingInputProps = {
  value: StarValue
  onChange: (value: StarValue) => void
  size?: StarSize
  disabled?: boolean
}

export function StarRatingInput({
  value,
  onChange,
  size = 'lg',
  disabled = false,
}: StarRatingInputProps) {
  const [hovered, setHovered] = useState<StarValue | null>(null)
  const activeValue = hovered ?? value

  function handleKeyDown(e: React.KeyboardEvent, star: StarValue) {
    if (disabled) return
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(5, star + 1) as StarValue
      onChange(next)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault()
      const prev = Math.max(1, star - 1) as StarValue
      onChange(prev)
    }
  }

  return (
    <div
      role="radiogroup"
      aria-label="Calificación en estrellas"
      className="inline-flex items-center gap-1.5"
      onMouseLeave={() => setHovered(null)}
    >
      {([1, 2, 3, 4, 5] as const).map((star) => {
        const isFilled = star <= activeValue
        const isSelected = star === value
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={`${star} ${star === 1 ? 'estrella' : 'estrellas'}`}
            disabled={disabled}
            onClick={() => onChange(star)}
            onMouseEnter={() => !disabled && setHovered(star)}
            onKeyDown={(e) => handleKeyDown(e, star)}
            className={cn(
              'cursor-pointer rounded-[2px] p-1 transition-transform duration-150 ease-out hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60',
            )}
          >
            <Star
              className={cn(
                SIZE_CLASSES[size],
                'transition-colors duration-150',
                isFilled
                  ? 'fill-[#c88a2e] text-[#c88a2e]'
                  : 'fill-transparent text-border hover:text-[#c88a2e]/60',
              )}
            />
          </button>
        )
      })}
    </div>
  )
}
