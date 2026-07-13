"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

export function StatsCarousel({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = React.useState(false)
  const [canScrollRight, setCanScrollRight] = React.useState(false)

  const updateScrollState = React.useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  React.useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    updateScrollState()

    el.addEventListener("scroll", updateScrollState, { passive: true })
    const observer = new ResizeObserver(updateScrollState)
    observer.observe(el)

    return () => {
      el.removeEventListener("scroll", updateScrollState)
      observer.disconnect()
    }
  }, [updateScrollState])

  function scroll(direction: "left" | "right") {
    const el = scrollRef.current
    if (!el) return
    const amount = Math.max(el.clientWidth * 0.8, 280)
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    })
  }

  return (
    <div className={cn("relative min-w-0 px-1", className)}>
      {canScrollLeft ? (
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label="Scroll stats left"
          className="absolute top-1/2 left-0 z-10 -translate-x-2 -translate-y-1/2 rounded-full bg-background shadow-sm"
          onClick={() => scroll("left")}
        >
          <ChevronLeftIcon />
        </Button>
      ) : null}

      <div
        ref={scrollRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      {canScrollRight ? (
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label="Scroll stats right"
          className="absolute top-1/2 right-0 z-10 translate-x-2 -translate-y-1/2 rounded-full bg-background shadow-sm"
          onClick={() => scroll("right")}
        >
          <ChevronRightIcon />
        </Button>
      ) : null}
    </div>
  )
}

export function StatsCarouselItem({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "w-[min(100%,17.5rem)] shrink-0 snap-start sm:w-[17.5rem]",
        className
      )}
    >
      {children}
    </div>
  )
}
