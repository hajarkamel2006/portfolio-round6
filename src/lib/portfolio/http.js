export function sameOrigin(request) {
  const origin = request.headers.get('origin')
  const allowed = [process.env.NEXT_PUBLIC_SITE_URL, process.env.FIGMA_PUBLIC_URL].filter(Boolean)
  return (
    !!origin &&
    allowed.some((value) => {
      try {
        return new URL(value).origin === origin
      } catch {
        return false
      }
    })
  )
}
export const failure = (message, status = 400) => Response.json({ error: message }, { status })
