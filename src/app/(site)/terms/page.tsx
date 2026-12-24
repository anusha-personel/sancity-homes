import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms and Conditions", alternates: { canonical: "/terms" } };

export default function Page() {
  return <LegalPage title="Terms and Conditions" sections={[
    ["Website information", "Content is for general information. Images, plans, areas, specifications and prices may be indicative and can change. The registered RERA filings and the signed agreement for sale govern any purchase."],
    ["No offer or contract", "Submitting a form does not book a property or create a contract."],
    ["Verify before you pay", "Check the project's RERA registration and approvals, and obtain a written cost sheet, before making any payment."],
    ["Intellectual property", "Website content may not be copied or reused without permission."],
    ["Governing law", "These terms are governed by the laws of India. [Specify the courts with jurisdiction.]"],
  ]} />;
}
