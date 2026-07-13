"use client"

import * as React from "react"
import {
  SessionProvider,
  signIn,
  signOut,
  useSession,
} from "next-auth/react"

type SessionStatus = "loading" | "authenticated" | "unauthenticated"

type AppAuthContextValue = {
  enabled: boolean
  data: ReturnType<typeof useSession>["data"]
  status: SessionStatus
  signIn: typeof signIn
  signOut: typeof signOut
}

const disabledAuth: AppAuthContextValue = {
  enabled: false,
  data: null,
  status: "unauthenticated",
  signIn: (async () => undefined) as typeof signIn,
  signOut: (async () => undefined) as typeof signOut,
}

const AppAuthContext = React.createContext<AppAuthContextValue | null>(null)

function AuthSessionBridge({ children }: { children: React.ReactNode }) {
  const { data, status } = useSession()
  const value = React.useMemo<AppAuthContextValue>(
    () => ({
      enabled: true,
      data,
      status,
      signIn,
      signOut,
    }),
    [data, status]
  )

  return (
    <AppAuthContext.Provider value={value}>{children}</AppAuthContext.Provider>
  )
}

export function AuthProvider({
  enabled,
  children,
}: {
  enabled: boolean
  children: React.ReactNode
}) {
  if (!enabled) {
    return (
      <AppAuthContext.Provider value={disabledAuth}>
        {children}
      </AppAuthContext.Provider>
    )
  }

  return (
    <SessionProvider>
      <AuthSessionBridge>{children}</AuthSessionBridge>
    </SessionProvider>
  )
}

export function useAppAuth() {
  const context = React.useContext(AppAuthContext)
  if (!context) {
    throw new Error("useAppAuth must be used within AuthProvider")
  }
  return context
}
