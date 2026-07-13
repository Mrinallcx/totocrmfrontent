import { TagPills } from "@/components/contacts/tag-pills"
import { StatusBadge } from "@/components/organizations/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { Organization } from "@/lib/types/organization"
import type { OrganizationDetailData } from "@/lib/types/organization-detail"

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-0.5">
      <p className="text-xs leading-none text-muted-foreground">{label}</p>
      <p className="text-sm leading-snug font-medium wrap-break-word">{value}</p>
    </div>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2.5">
      <h3 className="text-xs font-medium text-muted-foreground">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  )
}

export function OrganizationProfileSidebar({
  organization,
  detail,
}: {
  organization: Organization
  detail: OrganizationDetailData
}) {
  return (
    <Card size="sm" className="shadow-none">
      <CardHeader>
        <CardTitle>Company Profile</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Section title="Company">
          <InfoRow label="Company Name" value={organization.name} />
          <InfoRow
            label="Website"
            value={organization.website?.replace(/^https?:\/\//, "") ?? "—"}
          />
          <InfoRow label="Industry" value={organization.industry} />
          <InfoRow label="Organization Type" value={organization.type} />
          <InfoRow label="Commodity Focus" value={organization.commodityFocus} />
          <InfoRow label="Country" value={organization.country} />
          <InfoRow label="Headquarters" value={detail.headquarters} />
          <InfoRow label="Founded" value={detail.founded} />
          <InfoRow label="Company Size" value={detail.companySize} />
        </Section>

        <Separator />

        <Section title="CRM Details">
          <InfoRow label="Primary Owner" value={organization.owner} />
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Status</p>
            <StatusBadge status={organization.status} />
          </div>
          <InfoRow label="Source" value={detail.source} />
          <InfoRow label="Date Added" value={organization.dateAdded} />
          <InfoRow label="Last Updated" value={organization.lastUpdated} />
        </Section>

        <Separator />

        <div className="space-y-2">
          <h3 className="text-xs font-medium text-muted-foreground">Tags</h3>
          {organization.tags.length ? (
            <TagPills tags={organization.tags} />
          ) : (
            <p className="text-sm text-muted-foreground">No tags</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
