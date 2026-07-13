import { AppShell } from "@/components/app-shell"
import { AuthProvider } from "@/components/providers/auth-provider"
import { isAuthEnabled } from "@/lib/auth-config"

export default function CrmLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider enabled={isAuthEnabled()}>
      <AppShell>{children}</AppShell>
    </AuthProvider>
  )
}
