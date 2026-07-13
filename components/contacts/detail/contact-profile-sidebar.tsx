import { TagPills } from "@/components/contacts/tag-pills"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { Contact } from "@/lib/types/contact"
import type { ContactDetailData } from "@/lib/types/contact-detail"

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

export function ContactProfileSidebar({
  contact,
  detail,
}: {
  contact: Contact
  detail: ContactDetailData
}) {
  return (
    <Card size="sm" className="shadow-none">
      <CardHeader>
        <CardTitle>Profile</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Section title="Contact">
          <InfoRow label="Email" value={contact.email ?? "—"} />
          <InfoRow label="Phone" value={contact.phone ?? "—"} />
          <InfoRow label="Telegram" value={detail.telegram} />
          <InfoRow label="LinkedIn" value={detail.linkedin} />
          <InfoRow
            label="Location"
            value={`${detail.city}, ${contact.country ?? "—"}`}
          />
        </Section>

        <Separator />

        <Section title="Organization">
          <InfoRow label="Company" value={contact.organization} />
          <InfoRow label="Department" value={detail.department} />
          <InfoRow label="Title" value={contact.jobTitle} />
        </Section>

        <Separator />

        <Section title="CRM">
          <InfoRow label="Owner" value={contact.owner} />
          <InfoRow label="Category" value={contact.category} />
          <InfoRow label="Buyer Role" value={contact.buyerRole} />
          <InfoRow label="Source" value={detail.contactSource} />
          <InfoRow label="Added" value={contact.dateAdded ?? "—"} />
        </Section>

        <Separator />

        <div className="space-y-2">
          <h3 className="text-xs font-medium text-muted-foreground">Tags</h3>
          {contact.tags.length ? (
            <TagPills tags={contact.tags} />
          ) : (
            <p className="text-sm text-muted-foreground">No tags</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
