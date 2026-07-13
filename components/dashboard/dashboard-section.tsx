import Link from "next/link"

import { cn } from "@/lib/utils"

type DashboardSectionProps = {
  title: string
  href?: string
  linkLabel?: string
  children: React.ReactNode
  className?: string
}

export function DashboardSection({
  title,
  href,
  linkLabel = "View all",
  children,
  className,
}: DashboardSectionProps) {
  return (
    <section className={cn("rounded-lg border bg-card px-3 py-3", className)}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="text-sm font-medium">{title}</h2>
        {href ? (
          <Link
            href={href}
            className="text-xs text-muted-foreground underline-offset-4 hover:underline"
          >
            {linkLabel}
          </Link>
        ) : null}
      </div>
      {children}
    </section>
  )
}

export function DashboardRow({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 border-b py-2 text-sm last:border-b-0",
        className
      )}
    >
      {children}
    </div>
  )
}

export function DashboardMuted({ children }: { children: React.ReactNode }) {
  return <span className="shrink-0 text-xs text-muted-foreground">{children}</span>
}

export function DashboardInlineStats({
  items,
}: {
  items: { label: string; value: string | number }[]
}) {
  return (
    <p className="text-sm leading-relaxed text-muted-foreground">
      {items.map((item, index) => (
        <span key={item.label}>
          {index > 0 ? " · " : null}
          {item.label}{" "}
          <span className="font-medium text-foreground tabular-nums">
            {item.value}
          </span>
        </span>
      ))}
    </p>
  )
}
