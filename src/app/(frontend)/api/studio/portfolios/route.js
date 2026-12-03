import { appAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'
import { cleanPortfolio, validSlug } from '@/lib/portfolio/validation'
import { failure, sameOrigin } from '@/lib/portfolio/http'

export async function GET(request) {
  const payload = await getPayloadClient()
  const user = await appAuth.currentUser()
  const slug = new URL(request.url).searchParams.get('slug')
  if (slug) {
    if (!validSlug(slug)) return failure('Choose a valid link name.')
    const result = await payload.find({
      collection: 'portfolios',
      overrideAccess: false,
      where: { slug: { equals: slug } },
      depth: 0,
      limit: 1,
      select: { slug: true },
    })
    const own = user
      ? await payload.find({
          collection: 'portfolios',
          overrideAccess: false,
          user,
          where: { and: [{ slug: { equals: slug } }, { owner: { equals: user.id } }] },
          depth: 0,
          limit: 1,
        })
      : { docs: [] }
    return Response.json(
      { available: result.docs.length === 0 || own.docs.length > 0 },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  }
  if (!user) return failure('Sign in to see your portfolios.', 401)
  const result = await payload.find({
    collection: 'portfolios',
    overrideAccess: false,
    user,
    where: { owner: { equals: user.id } },
    sort: '-updatedAt',
    depth: 0,
    limit: 50,
  })
  return Response.json(
    { portfolios: result.docs },
    { headers: { 'Cache-Control': 'private, no-store' } },
  )
}
export async function POST(request) {
  if (!sameOrigin(request)) return failure('Invalid request origin.', 403)
  const user = await appAuth.currentUser()
  if (!user) return failure('Sign in to publish and keep your portfolio safe.', 401)
  try {
    const input = await request.json()
    const data = cleanPortfolio(input)
    const payload = await getPayloadClient()
    // IDs are passed through as generated, never assumed to be numeric.
    const result = input.id
      ? await payload.update({
          collection: 'portfolios',
          id: input.id,
          data,
          user,
          overrideAccess: false,
        })
      : await payload.create({ collection: 'portfolios', data, user, overrideAccess: false })
    return Response.json({ id: result.id, slug: result.slug, updatedAt: result.updatedAt })
  } catch (error) {
    const message = error instanceof Error ? error.message : ''
    if (/unique|duplicate|slug/i.test(message))
      return failure('That link is already taken. Try adding your profession or a number.', 409)
    if (/allowed|Forbidden/i.test(message))
      return failure('You don’t have permission to edit this portfolio.', 403)
    return failure(
      message && message.length < 240
        ? message
        : 'Could not save your portfolio. Please try again.',
    )
  }
}
