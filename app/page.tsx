import { SiteHeader } from '@/components/danaya/site-header'
import { Hero } from '@/components/danaya/hero'
import { Features } from '@/components/danaya/features'
import { Spotlight } from '@/components/danaya/spotlight'
import { Catalog } from '@/components/danaya/catalog'
import { Steps } from '@/components/danaya/steps'
import { Reviews } from '@/components/danaya/reviews'
import { ContactCta } from '@/components/danaya/contact-cta'
import { SiteFooter } from '@/components/danaya/site-footer'
import { getReviewsData } from '@/lib/reviews-store'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const { reviews, summary } = await getReviewsData()

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <Spotlight />
        <Catalog />
        <Steps />
        <Reviews initialReviews={reviews} initialSummary={summary} />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}
