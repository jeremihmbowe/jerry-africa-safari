/** Serve a local /img asset through Netlify Image CDN at a given width. */
export function img(file: string, width: number, height?: number) {
  const params = new URLSearchParams({ url: `/img/${file}`, w: String(width), fm: 'webp', q: '78' })
  if (height) {
    params.set('h', String(height))
    params.set('fit', 'cover')
  }
  return `/.netlify/images?${params.toString()}`
}

export function srcSet(file: string, widths: number[]) {
  return widths.map((w) => `${img(file, w)} ${w}w`).join(', ')
}
