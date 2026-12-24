import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy-policy" } };

export default function Page() {
  return <LegalPage title="Privacy Policy" sections={[
    ["Information we collect", "The details you submit in our forms: name, mobile number, email address, the project you are interested in, preferred visit date and time, and your message. To limit spam we also keep a one-way hash derived from your IP address for a short period."],
    ["How we use it", "To respond to your enquiry, arrange site visits and contact you about the request. We ask for your consent on each form."],
    ["Who processes it", "Service providers that host this website, store its database and deliver email notifications process data on our behalf. Embedded Google Maps may collect data under Google's own privacy policy."],
    ["Retention", "[Specify how long enquiry data is kept and how it is deleted.]"],
    ["Your choices", "You may ask to access, correct or erase your personal data, or withdraw consent, by writing to our email address shown on the Contact page. [Add the grievance officer's name and contact as required under applicable law, including the Digital Personal Data Protection Act, 2023.]"],
  ]} />;
}
