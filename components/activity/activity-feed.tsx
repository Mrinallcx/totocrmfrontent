import { ActivityFeedItem } from "@/components/activity/activity-feed-item"
import type { ActivityDayGroup } from "@/lib/types/activity"

export function ActivityFeed({ groups }: { groups: ActivityDayGroup[] }) {
  if (!groups.length) {
    return (
      <p className="py-12 text-sm text-muted-foreground">
        No activity found. Try a different search or filter.
      </p>
    )
  }

  return (
    <div className="w-full space-y-6 text-left">
      {groups.map((group) => (
        <section key={group.key}>
          <h2 className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {group.label}
          </h2>

          <ul className="divide-y divide-border/60">
            {group.activities.map((activity) => (
              <ActivityFeedItem key={activity.id} activity={activity} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
