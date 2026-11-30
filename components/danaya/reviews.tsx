'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle2, MessageSquareHeart, Star } from 'lucide-react'
import { StarRatingDisplay, StarRatingInput } from './star-rating'
import { cn } from '@/lib/utils'
import {
  RATING_LABELS,
  REVIEW_LIMITS,
  STAR_VALUES,
  validateReviewInput,
  type Review,
  type ReviewsSummary,
  type StarValue,
} from '@/lib/reviews-validation'

type ReviewsProps = {
  initialReviews: Review[]
  initialSummary: ReviewsSummary
}

type SortOption = 'recent' | 'highest' | 'lowest'

const INITIAL_VISIBLE_COUNT = 6

const DATE_FORMATTER = new Intl.DateTimeFormat('es-EC', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

function formatReviewDate(isoDate: string): string {
  const parsed = new Date(isoDate)
  if (Number.isNaN(parsed.getTime())) return ''
  return DATE_FORMATTER.format(parsed)
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'DS'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
}

export function Reviews({ initialReviews, initialSummary }: ReviewsProps) {
  const router = useRouter()

  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [summary, setSummary] = useState<ReviewsSummary>(initialSummary)

  // Form state
  const [rating, setRating] = useState<StarValue>(5)
  const [name, setName] = useState('')
  const [product, setProduct] = useState('')
  const [comment, setComment] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  // Filter & sort state
  const [starFilter, setStarFilter] = useState<StarValue | 'all'>('all')
  const [sortBy, setSortBy] = useState<SortOption>('recent')
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT)

  const filteredReviews = useMemo(() => {
    const base =
      starFilter === 'all' ? reviews : reviews.filter((item) => item.rating === starFilter)

    return [...base].sort((a, b) => {
      if (sortBy === 'highest') {
        return b.rating - a.rating || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
      if (sortBy === 'lowest') {
        return a.rating - b.rating || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
  }, [reviews, starFilter, sortBy])

  const displayedReviews = filteredReviews.slice(0, visibleCount)
  const hasMore = filteredReviews.length > visibleCount

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrorMsg(null)
    setSuccessMsg(null)

    const validation = validateReviewInput({
      name,
      rating,
      comment,
      product,
      website,
    })

    if (!validation.ok) {
      setErrorMsg(validation.error)
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: validation.data.name,
          rating: validation.data.rating,
          comment: validation.data.comment,
          product: validation.data.product ?? '',
          website,
        }),
      })

      const data = (await response.json()) as {
        error?: string
        reviews?: Review[]
        summary?: ReviewsSummary
      }

      if (!response.ok || !data.reviews || !data.summary) {
        setErrorMsg(data.error ?? 'No se pudo publicar tu reseña. Inténtalo de nuevo.')
        return
      }

      setReviews(data.reviews)
      setSummary(data.summary)
      setName('')
      setProduct('')
      setComment('')
      setRating(5)
      setStarFilter('all')
      setSortBy('recent')
      setVisibleCount(INITIAL_VISIBLE_COUNT)
      setSuccessMsg('¡Gracias por tu opinión! Tu reseña ya es visible en Danaya Style.')
      router.refresh()
    } catch {
      setErrorMsg('Error de conexión al guardar tu reseña. Verifica tu internet e inténtalo otra vez.')
    } finally {
      setIsSubmitting(false)
    }
  }

  function toggleStarFilter(star: StarValue) {
    setStarFilter((prev) => (prev === star ? 'all' : star))
    setVisibleCount(INITIAL_VISIBLE_COUNT)
  }

  const totalLabel =
    summary.total === 0
      ? 'Sé la primera en calificar'
      : summary.total === 1
        ? 'Basado en 1 opinión'
        : `Basado en ${summary.total} opiniones`

  return (
    <section
      id="resenas"
      aria-labelledby="reviews-title"
      className="scroll-mt-32 bg-gradient-to-b from-muted/85 to-secondary/25"
    >
      <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-[69px] md:py-[76px]">
        {/* Cabecera + resumen de calificación */}
        <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-end">
          <div>
            <p className="inline-flex items-center rounded-full bg-card/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              Opiniones de clientas
            </p>
            <h2
              id="reviews-title"
              className="mt-4 font-serif text-[34px] leading-tight md:text-[44px]"
            >
              Experiencias reales, estilo compartido.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-[15px]">
              Tu opinión ayuda a otras compradoras a elegir con seguridad. Califica de 1 a 5 estrellas
              y cuéntanos qué te parecieron nuestras prendas y atención.
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-[0_10px_28px_-20px_rgba(122,74,58,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-5xl leading-none text-foreground [font-variant-numeric:lining-nums]">
                    {summary.total > 0 ? summary.average.toFixed(1) : '0.0'}
                  </span>
                  <span className="text-sm text-muted-foreground">/ 5</span>
                </div>
                <StarRatingDisplay value={summary.average} size="md" className="mt-2.5" />
                <p className="mt-1.5 text-xs text-muted-foreground">{totalLabel}</p>
              </div>

              <div className="min-w-[175px] flex-1 space-y-1.5 sm:max-w-[210px]">
                {STAR_VALUES.map((star) => {
                  const count = summary.distribution[star] ?? 0
                  const pct = summary.total > 0 ? Math.round((count / summary.total) * 100) : 0
                  const isActive = starFilter === star
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => toggleStarFilter(star)}
                      aria-pressed={isActive}
                      className={cn(
                        'flex w-full cursor-pointer items-center gap-2 rounded-[2px] px-1 py-0.5 text-xs transition-colors hover:bg-muted/80',
                        isActive && 'bg-secondary/70 font-medium text-foreground',
                      )}
                    >
                      <span className="flex w-7 shrink-0 items-center justify-end gap-0.5 text-muted-foreground">
                        {star}
                        <Star className="size-3 fill-[#c88a2e] text-[#c88a2e]" aria-hidden="true" />
                      </span>
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                        <span
                          className="block h-full rounded-full bg-[#c88a2e] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </span>
                      <span className="w-6 shrink-0 text-right text-[11px] text-muted-foreground tabular-nums">
                        {count}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Contenido principal: formulario + lista de opiniones */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[390px_1fr] lg:items-start">
          {/* Formulario para dejar reseña */}
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-[0_10px_28px_-20px_rgba(122,74,58,0.22)] md:p-7 lg:sticky lg:top-32">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              Comparte tu experiencia
            </p>
            <h3 className="mt-2 font-serif text-[28px] leading-tight">Deja tu reseña</h3>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {/* Campo oculto anti-spam */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="review-website">Sitio web</label>
                <input
                  id="review-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div>
                <span className="block text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  Tu calificación
                </span>
                <div className="mt-2 flex items-center justify-between gap-3 border border-border bg-background/60 px-3 py-2">
                  <StarRatingInput value={rating} onChange={setRating} disabled={isSubmitting} />
                  <span className="text-xs font-medium text-accent">{RATING_LABELS[rating]}</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-name"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
                >
                  Tu nombre <span className="text-accent">*</span>
                </label>
                <input
                  id="review-name"
                  name="name"
                  type="text"
                  required
                  maxLength={REVIEW_LIMITS.nameMax}
                  disabled={isSubmitting}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. María Fernanda"
                  className="mt-1.5 h-10 w-full rounded-[3px] border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="review-product"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
                >
                  Prenda o compra (opcional)
                </label>
                <input
                  id="review-product"
                  name="product"
                  type="text"
                  maxLength={REVIEW_LIMITS.productMax}
                  disabled={isSubmitting}
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  placeholder="Ej. Chaqueta biker marrón"
                  className="mt-1.5 h-10 w-full rounded-[3px] border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 disabled:opacity-60"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="review-comment"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    Tu comentario <span className="text-accent">*</span>
                  </label>
                  <span className="text-[11px] text-muted-foreground tabular-nums">
                    {comment.length}/{REVIEW_LIMITS.commentMax}
                  </span>
                </div>
                <textarea
                  id="review-comment"
                  name="comment"
                  required
                  rows={4}
                  maxLength={REVIEW_LIMITS.commentMax}
                  disabled={isSubmitting}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Cuéntanos sobre la calidad, la talla, la entrega o la atención por WhatsApp..."
                  className="mt-1.5 w-full resize-y rounded-[3px] border border-input bg-background px-3 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/70 focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 disabled:opacity-60"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-[3px] border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
                >
                  {errorMsg}
                </p>
              )}

              {successMsg && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-[3px] border border-accent/30 bg-secondary/60 px-3 py-2.5 text-xs text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_12px_26px_-12px_rgba(122,74,58,0.5)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-60"
              >
                {isSubmitting ? 'Publicando reseña...' : 'Publicar reseña'}
              </button>
            </form>
          </div>

          {/* Listado de reseñas */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setStarFilter('all')
                    setVisibleCount(INITIAL_VISIBLE_COUNT)
                  }}
                  className={cn(
                    'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                    starFilter === 'all'
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border bg-card text-foreground hover:border-brand-pink',
                  )}
                >
                  Todas ({summary.total})
                </button>
                {STAR_VALUES.map((star) => {
                  const count = summary.distribution[star] ?? 0
                  if (count === 0) return null
                  const active = starFilter === star
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => toggleStarFilter(star)}
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'border border-border bg-card text-foreground hover:border-brand-pink',
                      )}
                    >
                      {star}
                      <Star className="size-3 fill-[#c88a2e] text-[#c88a2e]" aria-hidden="true" />
                      <span className="opacity-75">({count})</span>
                    </button>
                  )
                })}
              </div>

              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>Ordenar:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="cursor-pointer rounded-[3px] border border-border bg-card px-2.5 py-1.5 text-xs text-foreground focus-visible:border-accent focus-visible:outline-none"
                >
                  <option value="recent">Más recientes</option>
                  <option value="highest">Mayor puntuación</option>
                  <option value="lowest">Menor puntuación</option>
                </select>
              </label>
            </div>

            {displayedReviews.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-brand-pink/55 bg-card/80 px-6 py-12 text-center">
                <MessageSquareHeart
                  className="mx-auto size-8 text-accent/70"
                  aria-hidden="true"
                />
                <h3 className="mt-3 font-serif text-2xl">
                  {summary.total === 0
                    ? 'Aún no hay reseñas publicadas'
                    : 'No hay reseñas con esa calificación'}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                  {summary.total === 0
                    ? 'Si ya compraste en Danaya Style, anímate a dejar la primera calificación con estrellas y tu comentario.'
                    : 'Prueba seleccionando otra puntuación o vuelve a ver todas las opiniones.'}
                </p>
                {starFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setStarFilter('all')}
                    className="mt-4 inline-flex cursor-pointer items-center rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-brand-pink"
                  >
                    Ver todas las reseñas
                  </button>
                )}
              </div>
            ) : (
              <>
                <ul className="mt-6 space-y-4">
                  {displayedReviews.map((review) => (
                    <li
                      key={review.id}
                      className="rounded-2xl border border-border/80 bg-card p-6 shadow-[0_8px_24px_-18px_rgba(122,74,58,0.2)] transition-all duration-300 hover:border-brand-pink/60"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <StarRatingDisplay
                            value={review.rating}
                            size="sm"
                            label={`Calificación de ${review.rating} de 5 estrellas`}
                          />
                          <span className="text-xs font-medium text-accent">
                            {RATING_LABELS[review.rating]}
                          </span>
                        </div>
                        <time
                          dateTime={review.createdAt}
                          className="text-xs text-muted-foreground"
                        >
                          {formatReviewDate(review.createdAt)}
                        </time>
                      </div>

                      {review.product && (
                        <p className="mt-3 inline-block rounded-[2px] bg-secondary/65 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-foreground">
                          {review.product}
                        </p>
                      )}

                      <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-foreground/90">
                        {review.comment}
                      </p>

                      <div className="mt-4 flex items-center gap-2.5 border-t border-border/60 pt-3.5">
                        <span
                          aria-hidden="true"
                          className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary font-serif text-xs font-semibold text-foreground"
                        >
                          {getInitials(review.name)}
                        </span>
                        <span className="text-xs font-medium text-foreground">{review.name}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                {hasMore && (
                  <div className="mt-6 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + INITIAL_VISIBLE_COUNT)}
                      className="inline-flex h-10 cursor-pointer items-center justify-center rounded-[3px] border border-border bg-card px-6 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      Ver más reseñas ({filteredReviews.length - visibleCount} restantes)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
