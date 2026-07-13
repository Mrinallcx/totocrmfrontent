"use client"

import * as React from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { platformActivities } from "@/lib/data/activity"
import {
  getNotificationsFromActivity,
  type Notification,
} from "@/lib/data/notifications"
import { cn } from "@/lib/utils"
import { BellIcon } from "lucide-react"

const defaultNotifications = getNotificationsFromActivity(platformActivities, {
  limit: 10,
  unreadBeforeIndex: 5,
})

export function NotificationBell() {
  const [notifications, setNotifications] =
    React.useState<Notification[]>(defaultNotifications)
  const [open, setOpen] = React.useState(false)

  const unreadCount = notifications.filter((n) => !n.read).length

  function markAsRead(id: string) {
    setNotifications((current) =>
      current.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  function markAllAsRead() {
    setNotifications((current) => current.map((n) => ({ ...n, read: true })))
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            className="relative"
            aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
          />
        }
      >
        <BellIcon className="size-4" />
        {unreadCount > 0 ? (
          <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        ) : null}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-96 overflow-hidden p-0"
      >
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div>
            <p className="text-sm font-medium">Notifications</p>
            <p className="text-xs text-muted-foreground">
              {unreadCount > 0
                ? `${unreadCount} unread`
                : "You're all caught up"}
            </p>
          </div>
          {unreadCount > 0 ? (
            <Button
              size="sm"
              variant="ghost"
              className="h-7 px-2 text-xs"
              onClick={markAllAsRead}
            >
              Mark all read
            </Button>
          ) : null}
        </div>

        <div className="max-h-80 overflow-y-auto">
          {notifications.length ? (
            <ul>
              {notifications.map((notification) => (
                <li key={notification.id}>
                  <Link
                    href={notification.href ?? "/activity"}
                    onClick={() => {
                      markAsRead(notification.id)
                      setOpen(false)
                    }}
                    className={cn(
                      "flex gap-3 border-b border-border/60 px-4 py-3 transition-colors last:border-b-0 hover:bg-muted/50",
                      !notification.read && "bg-muted/20"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-1.5 size-2 shrink-0 rounded-full",
                        notification.read ? "bg-transparent" : "bg-primary"
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium">
                          {notification.title}
                        </p>
                        <time className="shrink-0 text-xs text-muted-foreground">
                          {notification.time}
                        </time>
                      </div>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {notification.message}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted-foreground">
              No notifications yet.
            </p>
          )}
        </div>

        <div className="border-t px-4 py-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-full justify-center text-xs"
            nativeButton={false}
            render={<Link href="/activity" />}
            onClick={() => setOpen(false)}
          >
            View all activity
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
