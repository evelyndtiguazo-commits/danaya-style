export type StarValue = 1 | 2 | 3 | 4 | 5

export interface Review {
  id: string
  name: string
  rating: StarValue
  comment: string
  product?: string
  createdAt: string
}

export interface ReviewsSummary {
  average: number
  total: number
  distribution: Record<StarValue, number>
}

export interface ValidatedReviewInput {
  name: string
  rating: StarValue
  comment: string
  product?: string
}

export const STAR_VALUES: readonly StarValue[] = [5, 4, 3, 2, 1]

export const RATING_LABELS: Record<StarValue, string> = {
  1: 'Por mejorar',
  2: 'Regular',
  3: 'Buena',
  4: 'Muy buena',
  5: 'Excelente',
}

export const REVIEW_LIMITS = {
  nameMin: 2,
  nameMax: 60,
  commentMin: 10,
  commentMax: 600,
  productMax: 80,
} as const

export function computeReviewsSummary(reviews: Review[]): ReviewsSummary {
  const distribution: Record<StarValue, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  let sum = 0

  for (const review of reviews) {
    if (review.rating >= 1 && review.rating <= 5) {
      distribution[review.rating] += 1
      sum += review.rating
    }
  }

  const total = reviews.length
  const average = total > 0 ? Math.round((sum / total) * 10) / 10 : 0

  return { average, total, distribution }
}

type ValidationResult =
  | { ok: true; data: ValidatedReviewInput }
  | { ok: false; error: string }

/** Validates and normalizes incoming review payloads for both client and server. */
export function validateReviewInput(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Datos de reseña inválidos.' }
  }

  const body = raw as Record<string, unknown>

  // Honeypot check to silently reject automated spam submissions
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return { ok: false, error: 'No se pudo procesar la solicitud.' }
  }

  const name = typeof body.name === 'string' ? body.name.trim().replace(/\s+/g, ' ') : ''
  if (name.length < REVIEW_LIMITS.nameMin) {
    return {
      ok: false,
      error: `Por favor ingresa tu nombre (mínimo ${REVIEW_LIMITS.nameMin} caracteres).`,
    }
  }
  if (name.length > REVIEW_LIMITS.nameMax) {
    return {
      ok: false,
      error: `El nombre no puede superar los ${REVIEW_LIMITS.nameMax} caracteres.`,
    }
  }

  const numericRating = Number(body.rating)
  if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
    return { ok: false, error: 'Selecciona una calificación entre 1 y 5 estrellas.' }
  }

  const comment =
    typeof body.comment === 'string' ? body.comment.trim().replace(/\r\n/g, '\n') : ''
  if (comment.length < REVIEW_LIMITS.commentMin) {
    return {
      ok: false,
      error: `Cuéntanos un poco más en tu comentario (mínimo ${REVIEW_LIMITS.commentMin} caracteres).`,
    }
  }
  if (comment.length > REVIEW_LIMITS.commentMax) {
    return {
      ok: false,
      error: `El comentario no puede superar los ${REVIEW_LIMITS.commentMax} caracteres.`,
    }
  }

  const rawProduct =
    typeof body.product === 'string' ? body.product.trim().replace(/\s+/g, ' ') : ''
  if (rawProduct.length > REVIEW_LIMITS.productMax) {
    return {
      ok: false,
      error: `El nombre de la prenda no puede superar los ${REVIEW_LIMITS.productMax} caracteres.`,
    }
  }

  return {
    ok: true,
    data: {
      name,
      rating: numericRating as StarValue,
      comment,
      ...(rawProduct ? { product: rawProduct } : {}),
    },
  }
}
