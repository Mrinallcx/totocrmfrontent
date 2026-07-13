import { OrganizationDetailPageClient } from "@/components/organizations/detail/organization-detail-page"

export default async function OrganizationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <OrganizationDetailPageClient id={id} />
}
