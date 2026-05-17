/** مسار ملف من مجلد `public/images` (يدعم مسافات وأسماء عربية). */
export function publicImage(filename) {
  return `/images/${encodeURIComponent(filename)}`
}
