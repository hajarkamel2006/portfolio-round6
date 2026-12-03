import { appAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'
import { sameOrigin, failure } from '@/lib/portfolio/http'

export async function GET() {
  const user = await appAuth.currentUser()
  return Response.json(
    { user: user ? { id: user.id, name: user.name, email: user.email } : null },
    { headers: { 'Cache-Control': 'private, no-store' } },
  )
}
export async function POST(request) {
  if (!sameOrigin(request)) return failure('Invalid request origin.', 403)
  try {
    const input = await request.json()
    const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : ''
    const password = typeof input.password === 'string' ? input.password : ''
    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 180 ||
      password.length < 8 ||
      password.length > 128
    )
      return failure('Use a valid email and a password of 8–128 characters.', 400)
    if (!['signup', 'login'].includes(input.mode)) return failure('Invalid sign-in method.', 400)
    if (input.mode === 'signup') {
      const payload = await getPayloadClient()
      await payload.create({
        collection: 'users',
        overrideAccess: false,
        context: { publicSignup: true },
        data: {
          email,
          password,
          name: typeof input.name === 'string' ? input.name.trim().slice(0, 100) : '',
        },
      })
    }
    const user = await appAuth.login(email, password)
    return Response.json({ user: { id: user.id, name: user.name, email: user.email } })
  } catch {
    return failure(
      'Could not sign in. Check your credentials, or try logging in if this email already has an account.',
      400,
    )
  }
}
export async function DELETE(request) {
  if (!sameOrigin(request)) return failure('Invalid request origin.', 403)
  await appAuth.logout()
  return Response.json({ success: true })
}
