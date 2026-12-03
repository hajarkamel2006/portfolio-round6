import 'server-only'
import { cookies } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'
import { createPayloadRequest, refreshOperation } from 'payload'

// Payload owns password hashing and JWT validation. Keep app and CMS cookies separate.
export function createAppAuth(collection: 'users') {
  const cookieOptions = {
    httpOnly: true,
    secure: true,
    sameSite: 'none' as const,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  }
  return {
    async currentUser() {
      const token = (await cookies()).get('app-session')?.value
      if (!token) return null
      try {
        const payload = await getPayloadClient()
        const { user } = await payload.auth({
          headers: new Headers({ Authorization: `JWT ${token}` }),
        })
        return user?.collection === collection ? user : null
      } catch {
        return null
      }
    },
    async login(email: string, password: string) {
      const payload = await getPayloadClient()
      const result = await payload.login({ collection, data: { email, password } })
      if (!result.token) throw new Error('Unable to sign in.')
      ;(await cookies()).set('app-session', result.token, cookieOptions)
      return result.user
    },
    async logout() {
      ;(await cookies()).set('app-session', '', { ...cookieOptions, maxAge: 0 })
    },
    async refresh() {
      const token = (await cookies()).get('app-session')?.value
      if (!token) return null
      const payload = await getPayloadClient()
      const { user } = await payload.auth({
        headers: new Headers({ Authorization: `JWT ${token}` }),
      })
      if (!user || user.collection !== collection) return null
      const req = await createPayloadRequest({
        payload,
        user,
        req: { headers: new Headers({ Authorization: `JWT ${token}` }) },
      })
      const result = await refreshOperation({ collection: payload.collections[collection], req })
      if (result.refreshedToken)
        (await cookies()).set('app-session', result.refreshedToken, cookieOptions)
      return result.user
    },
  }
}
export const appAuth = createAppAuth('users')
