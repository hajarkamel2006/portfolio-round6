// A small HTTP helper keeps network and error handling out of the UI.
export async function api(url, data, method) {
  const response = await fetch(url, {
    method: method || (data ? 'POST' : 'GET'),
    headers: data ? { 'Content-Type': 'application/json' } : undefined,
    body: data ? JSON.stringify(data) : undefined,
    cache: 'no-store',
  })
  let result
  try {
    result = await response.json()
  } catch {
    throw new Error('The server could not respond. Please try again.')
  }
  if (!response.ok) throw new Error(result.error || 'Something went wrong. Please try again.')
  return result
}
