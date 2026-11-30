import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  computeReviewsSummary,
  type Review,
  type ReviewsSummary,
  type StarValue,
  type ValidatedReviewInput,
} from './reviews-validation'

export type StorageBackend = 'supabase' | 'local'

const DATA_DIR = path.join(process.cwd(), 'data')
const DATA_FILE = path.join(DATA_DIR, 'reviews.json')

let writeQueue: Promise<void> = Promise.resolve()

function getSupabaseConfig() {
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(
    /\/+$/,
    '',
  )
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

  if (!url || !key) return null
  return { url, key }
}

function normalizeReview(row: Record<string, unknown>): Review | null {
  const rating = Number(row.rating)
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return null
  if (typeof row.id !== 'string' || typeof row.name !== 'string' || typeof row.comment !== 'string') {
    return null
  }

  const createdAt =
    typeof row.createdAt === 'string'
      ? row.createdAt
      : typeof row.created_at === 'string'
        ? row.created_at
        : new Date().toISOString()

  const product = typeof row.product === 'string' && row.product.trim() ? row.product.trim() : undefined

  return {
    id: row.id,
    name: row.name,
    rating: rating as StarValue,
    comment: row.comment,
    ...(product ? { product } : {}),
    createdAt,
  }
}

function sortNewestFirst(reviews: Review[]): Review[] {
  return [...reviews].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
}

async function readLocalReviews(): Promise<Review[]> {
  try {
    const raw = await readFile(DATA_FILE, 'utf8')
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const valid = parsed
      .map((item) => (item && typeof item === 'object' ? normalizeReview(item as Record<string, unknown>) : null))
      .filter((item): item is Review => item !== null)
    return sortNewestFirst(valid)
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code
    if (code === 'ENOENT') {
      await mkdir(DATA_DIR, { recursive: true })
      await writeFile(DATA_FILE, '[]\n', 'utf8')
      return []
    }
    throw err
  }
}

async function writeLocalReviews(reviews: Review[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true })
  const tempFile = `${DATA_FILE}.${process.pid}.${Date.now()}.tmp`
  const payload = JSON.stringify(reviews, null, 2) + '\n'
  await writeFile(tempFile, payload, 'utf8')
  await rename(tempFile, DATA_FILE)
}

function enqueueLocalWrite<T>(task: () => Promise<T>): Promise<T> {
  const run = writeQueue.then(task, task)
  writeQueue = run.then(
    () => undefined,
    () => undefined,
  )
  return run
}

async function readSupabaseReviews(config: { url: string; key: string }): Promise<Review[]> {
  const res = await fetch(
    `${config.url}/rest/v1/reviews?select=id,name,rating,comment,product,created_at&order=created_at.desc`,
    {
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
      },
      cache: 'no-store',
    },
  )

  if (!res.ok) {
    const detail = await res.text()
    throw new Error(`Error al consultar Supabase (${res.status}): ${detail}`)
  }

  const rows = (await res.json()) as unknown[]
  return rows
    .map((item) => (item && typeof item === 'object' ? normalizeReview(item as Record<string, unknown>) : null))
    .filter((item): item is Review => item !== null)
}

async function insertSupabaseReview(
  config: { url: string; key: string },
  input: ValidatedReviewInput,
): Promise<Review> {
  const res = await fetch(`${config.url}/rest/v1/reviews`, {
    method: 'POST',
    headers: {
      apikey: config.key,
      Authorization: `Bearer ${config.key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
    body: JSON.stringify({
      name: input.name,
      rating: input.rating,
      comment: input.comment,
      product: input.product ?? null,
    }),
    cache: 'no-store',
  })

  if (!res.ok) {
    const detail = await res.text()
    throw new Error(`Error al guardar en Supabase (${res.status}): ${detail}`)
  }

  const rows = (await res.json()) as unknown[]
  const inserted =
    rows[0] && typeof rows[0] === 'object'
      ? normalizeReview(rows[0] as Record<string, unknown>)
      : null

  if (!inserted) {
    throw new Error('Supabase no devolvió la reseña creada.')
  }

  return inserted
}

export async function getReviewsData(): Promise<{
  reviews: Review[]
  summary: ReviewsSummary
  storage: StorageBackend
}> {
  const supabase = getSupabaseConfig()
  if (supabase) {
    const reviews = await readSupabaseReviews(supabase)
    return {
      reviews,
      summary: computeReviewsSummary(reviews),
      storage: 'supabase',
    }
  }

  const reviews = await readLocalReviews()
  return {
    reviews,
    summary: computeReviewsSummary(reviews),
    storage: 'local',
  }
}

export async function createReview(input: ValidatedReviewInput): Promise<{
  review: Review
  reviews: Review[]
  summary: ReviewsSummary
  storage: StorageBackend
}> {
  const supabase = getSupabaseConfig()
  if (supabase) {
    const review = await insertSupabaseReview(supabase, input)
    const reviews = await readSupabaseReviews(supabase)
    return {
      review,
      reviews,
      summary: computeReviewsSummary(reviews),
      storage: 'supabase',
    }
  }

  return enqueueLocalWrite(async () => {
    const current = await readLocalReviews()
    const review: Review = {
      id: randomUUID(),
      name: input.name,
      rating: input.rating,
      comment: input.comment,
      ...(input.product ? { product: input.product } : {}),
      createdAt: new Date().toISOString(),
    }
    const updated = sortNewestFirst([review, ...current])
    await writeLocalReviews(updated)
    return {
      review,
      reviews: updated,
      summary: computeReviewsSummary(updated),
      storage: 'local',
    }
  })
}
