import { unstable_cache } from 'next/cache'
import { findBySlug, getPayloadClient } from '@/lib/payload'

export const getPortfolioSlugs = unstable_cache(
  async () => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'portfolios',
      overrideAccess: false,
      depth: 0,
      limit: 100,
      select: { slug: true },
    })
    return result.docs.map((doc) => ({ slug: doc.slug }))
  },
  ['portfolio-list'],
  { tags: ['portfolios'] },
)

export function getPublicPortfolio(slug: string) {
  return unstable_cache(
    () => findBySlug('portfolios', slug, { depth: 0 }),
    ['portfolio-detail', slug],
    { tags: ['portfolios', `portfolio:${slug}`] },
  )()
}
