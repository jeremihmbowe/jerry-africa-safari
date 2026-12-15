/**
 * POST a form to Netlify Forms as URL-encoded data.
 * Throws when the response isn't OK, or when a plain preview server returns the
 * unprocessed registration HTML (which would otherwise look like a 200 success).
 */
export async function submitNetlifyForm(endpoint: string, form: HTMLFormElement) {
  const body = new URLSearchParams()
  new FormData(form).forEach((value, key) => body.append(key, String(value)))
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok || /\bdata-netlify\s*=/i.test(await response.text())) {
    throw new Error('Submission was not accepted')
  }
}
