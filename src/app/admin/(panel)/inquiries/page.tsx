import { LeadList } from "../../LeadList";

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return <LeadList table="inquiries" title="Customer inquiries" page={Math.max(1, Math.floor(Number((await searchParams).page)) || 1)} />;
}
