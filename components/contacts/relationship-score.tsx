import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

function getScoreMeta(score: number) {
  if (score >= 90) {
    return { label: "Excellent", className: "text-emerald-600" }
  }
  if (score >= 70) {
    return { label: "Good", className: "text-sky-600" }
  }
  if (score >= 50) {
    return { label: "Medium", className: "text-amber-600" }
  }
  return { label: "Weak", className: "text-rose-600" }
}

export function RelationshipScore({ score }: { score: number }) {
  const meta = getScoreMeta(score)

  return (
    <div className="flex w-full min-w-[10rem] max-w-[12rem] flex-col gap-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className={cn("font-medium", meta.className)}>{meta.label}</span>
        <span className="tabular-nums text-muted-foreground">{score}%</span>
      </div>
      <Progress value={score} className="h-1.5" />
    </div>
  )
}
