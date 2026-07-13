export function isAuthEnabled() {
  return Boolean(
    process.env.AUTH_SECRET?.trim() &&
      process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim()
  )
}
