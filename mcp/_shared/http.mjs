export async function fetchText(
  url,
  {timeoutMs = 12_000, headers = {}, userAgent} = {},
) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        accept: 'text/html, text/plain, */*',
        ...(userAgent ? {'user-agent': userAgent} : {}),
        ...headers,
      },
    })

    if (!res.ok) {
      throw new Error(`Failed to fetch (${res.status})`)
    }

    return await res.text()
  } finally {
    clearTimeout(timeout)
  }
}

export function htmlToText(html) {
  return (
    String(html ?? '')
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<\/(p|div|li|h1|h2|h3|h4|h5|h6|br)>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\r/g, '')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
  )
}

