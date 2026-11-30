import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'
import { createReview, getReviewsData } from '@/lib/reviews-store'
import { validateReviewInput } from '@/lib/reviews-validation'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { reviews, summary } = await getReviewsData()
    return NextResponse.json(
      { reviews, summary },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err) {
    console.error('Error al obtener reseñas:', err)
    return NextResponse.json(
      { error: 'No se pudieron cargar las reseñas en este momento.' },
      { status: 500 },
    )
  }
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { error: 'El formato de la solicitud no es válido.' },
      { status: 400 },
    )
  }

  const validation = validateReviewInput(body)
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 })
  }

  try {
    const result = await createReview(validation.data)
    revalidatePath('/')
    return NextResponse.json(
      {
        review: result.review,
        reviews: result.reviews,
        summary: result.summary,
      },
      { status: 201 },
    )
  } catch (err) {
    console.error('Error al guardar reseña:', err)
    return NextResponse.json(
      { error: 'No se pudo guardar tu reseña. Inténtalo nuevamente.' },
      { status: 500 },
    )
  }
}
