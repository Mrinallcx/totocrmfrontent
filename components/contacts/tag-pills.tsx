import { Badge } from "@/components/ui/badge"

export function TagPills({ tags }: { tags: string[] }) {
  if (!tags.length) {
    return <span className="text-muted-foreground">—</span>
  }

  return (
    <div className="flex max-w-[12rem] flex-wrap gap-1">
      {tags.slice(0, 2).map((tag) => (
        <Badge
          key={tag}
          variant="secondary"
          className="rounded-full px-2 py-0 text-xs font-normal"
        >
          {tag}
        </Badge>
      ))}
      {tags.length > 2 ? (
        <Badge
          variant="outline"
          className="rounded-full px-2 py-0 text-xs font-normal"
        >
          +{tags.length - 2}
        </Badge>
      ) : null}
    </div>
  )
}
