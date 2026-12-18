export const fmt = (n) => Number(n).toLocaleString('en-US')
export const pad4 = (n) => String(n).padStart(4, '0')
export const two = (n) => String(n).padStart(2, '0')
export const timeAgo = (d) => {
  const s = Math.max(1, Math.floor((Date.now() - new Date(d)) / 1000))
  if (s < 60) return `${s}s`
  if (s < 3600) return `${Math.floor(s / 60)}m`
  if (s < 86400) return `${Math.floor(s / 3600)}h`
  return `${Math.floor(s / 86400)}d`
}

// what a person types -> +251XXXXXXXXX (or another international number); null if it is not a phone number
export function normalizePhone(raw) {
  let s = String(raw ?? '').trim().replace(/[\s\-().]/g, '')
  if (!s) return null
  if (s.startsWith('00')) s = '+' + s.slice(2)
  if (/^\+?251\d{9}$/.test(s)) return '+' + s.replace(/^\+/, '')
  if (/^0\d{9}$/.test(s)) return '+251' + s.slice(1)
  if (/^[79]\d{8}$/.test(s)) return '+251' + s
  if (/^\+[1-9]\d{7,14}$/.test(s)) return s
  return null
}
