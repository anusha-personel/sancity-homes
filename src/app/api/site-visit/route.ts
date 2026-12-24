import { handleLead } from "@/lib/leads";
import { visitSchema } from "@/lib/validation";

export const POST = (req: Request) =>
  handleLead(req, {
    schema: visitSchema,
    table: "site_visits",
    subject: "New site visit request",
    success: "Thank you. Your visit request has been received. We will call to confirm the slot.",
    toRow: (d) => ({ name: d.name, phone: d.phone, preferred_date: d.date, preferred_time: d.time, project: d.project }),
  });
