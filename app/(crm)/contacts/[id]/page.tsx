import { ContactDetailPageClient } from "@/components/contacts/detail/contact-detail-page"

export default async function ContactDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <ContactDetailPageClient id={id} />
}
