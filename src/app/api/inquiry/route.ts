import { handleLead } from "@/lib/leads";
import { inquirySchema } from "@/lib/validation";

export const POST = (req: Request) =>
  handleLead(req, {
    schema: inquirySchema,
    table: "inquiries",
    subject: "New website enquiry",
    success: "Thank you. Your enquiry has been received and our team will contact you.",
    toRow: (d) => ({ name: d.name, phone: d.phone, email: d.email, project: d.project, message: d.message }),
  });
