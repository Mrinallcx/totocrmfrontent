import { TagPills } from "@/components/contacts/tag-pills"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { Opportunity } from "@/lib/types/opportunity"
import { Badge } from "@/components/ui/badge"

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-0.5">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium leading-snug wrap-break-word">{value}</p>
    </div>
  )
}

export function OpportunityProfileSidebar({ opportunity }: { opportunity: Opportunity }) {
  return (
    <Card size="sm" className="shadow-none">
      <CardHeader><CardTitle>Opportunity Information</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <InfoRow label="Opportunity Name" value={opportunity.name} />
        <InfoRow label="Organization" value={opportunity.organization} />
        <InfoRow label="Commodity" value={opportunity.commodity} />
        <InfoRow label="Owner" value={opportunity.owner} />
        <InfoRow label="Source" value={opportunity.source} />
        <InfoRow label="Created Date" value={opportunity.dateAdded} />
        <InfoRow label="Last Updated" value={opportunity.lastUpdated} />
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Priority</p>
          <Badge variant="outline">{opportunity.priority}</Badge>
        </div>
        <InfoRow label="Deal Type" value={opportunity.dealType} />
        <InfoRow label="Status" value={opportunity.status} />
        <Separator />
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">Tags</p>
          <TagPills tags={opportunity.tags} />
        </div>
      </CardContent>
    </Card>
  )
}
