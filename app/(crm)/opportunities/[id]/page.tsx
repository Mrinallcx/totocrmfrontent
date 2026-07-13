import { OpportunityDetailPageClient } from "@/components/opportunities/detail/opportunity-detail-page"

export default async function OpportunityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <OpportunityDetailPageClient id={id} />
}
