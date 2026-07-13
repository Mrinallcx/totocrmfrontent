import { handlers } from "@/auth"
import { isAuthEnabled } from "@/lib/auth-config"

export const { GET, POST } = isAuthEnabled()
  ? handlers
  : {
      GET: () =>
        Response.json({ error: "Auth is not configured" }, { status: 503 }),
      POST: () =>
        Response.json({ error: "Auth is not configured" }, { status: 503 }),
    }
