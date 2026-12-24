// SAMPLE CONTENT ONLY. None of this describes a real SANCITY HOMES project,
// price, approval or customer. It is shown only while Supabase is not connected.
import type { Faq, GalleryItem, Project, Settings, Testimonial } from "./types";

const img = (n: string) => `/samples/${n}.jpg`;

export const defaultSettings: Settings = {
  phone: "+91 00000 00000",
  email: "sales@example.com",
  whatsapp: "910000000000",
  address: "Sample address: add your office address here",
  mapQuery: "India",
  hours: "Sample hours: Mon to Sat, 10:00 AM to 6:30 PM IST",
  facebook: "", instagram: "", youtube: "", linkedin: "",
  heroImage: img("hero"),
  tagline: "Building Dreams. Creating Homes.",
  subheading:
    "Discover thoughtfully designed living spaces that bring comfort, quality, and modern lifestyles together.",
  aboutIntro:
    "SANCITY HOMES is a residential real estate company focused on quality construction, modern architecture and comfortable living. We aim to plan every home around the way families actually live, and to keep buyers clearly informed at each step, from the first enquiry to handover.",
  reraDisclosure: "",
};

const amenities = ["Clubhouse", "Landscaped Gardens", "Children's Play Area", "Fitness Studio", "24x7 Security", "Power Backup", "Covered Parking", "Rainwater Harvesting"];
const specs = [
  { label: "Structure", value: "Sample: RCC framed structure" },
  { label: "Flooring", value: "Sample: vitrified tiles" },
  { label: "Kitchen", value: "Sample: granite counter, steel sink" },
  { label: "Windows", value: "Sample: powder-coated aluminium" },
  { label: "Electrical", value: "Sample: concealed copper wiring" },
];
const landmarks = [
  { name: "Sample school", distance: "1.5 km" },
  { name: "Sample hospital", distance: "2 km" },
  { name: "Sample metro / railway station", distance: "3 km" },
];
const base = {
  amenities, specifications: specs, landmarks, brochureUrl: "/samples/sample-brochure.pdf",
  reraNumber: "", reraUrl: "", published: true, isSample: true,
  floorPlans: [{ label: "Sample 2 BHK plan", image: img("floorplan-2bhk") }, { label: "Sample 3 BHK plan", image: img("floorplan-3bhk") }],
  description:
    "This is placeholder text for a sample project. Replace it with a factual description of the development: its setting, design approach, unit mix, construction stage and expected timelines as registered with your state RERA authority.",
};

export const sampleProjects: Project[] = [
  {
    ...base, id: "s1", slug: "sample-azure-heights", name: "Sample: Azure Heights",
    location: "Whitefield", city: "Bengaluru", propertyType: "Apartment", status: "ongoing", priceFrom: 8500000,
    summary: "Sample apartment project with 2 and 3 BHK homes around a landscaped court.",
    cover: img("towers"), images: [img("towers"), img("living"), img("pool"), img("bedroom")],
    mapQuery: "Whitefield, Bengaluru", featured: true,
    units: [{ name: "2 BHK", area: "1,150 sq ft", price: 8500000, total: 80, available: 24 }, { name: "3 BHK", area: "1,620 sq ft", price: 12500000, total: 60, available: 17 }],
  },
  {
    ...base, id: "s2", slug: "sample-palm-villas", name: "Sample: Palm Villas",
    location: "Kompally", city: "Hyderabad", propertyType: "Villa", status: "ongoing", priceFrom: 21000000,
    summary: "Sample gated community of independent villas with private gardens.",
    cover: img("villa"), images: [img("villa"), img("living"), img("garden")],
    mapQuery: "Kompally, Hyderabad", featured: true,
    units: [{ name: "4 BHK Villa", area: "3,200 sq ft", price: 21000000, total: 36, available: 9 }],
  },
  {
    ...base, id: "s3", slug: "sample-garden-residences", name: "Sample: Garden Residences",
    location: "Wakad", city: "Pune", propertyType: "Apartment", status: "upcoming", priceFrom: 6200000,
    summary: "Sample upcoming project of compact, light-filled family apartments.",
    cover: img("residences"), images: [img("residences"), img("garden"), img("bedroom")],
    mapQuery: "Wakad, Pune", featured: true,
    units: [{ name: "1 BHK", area: "620 sq ft", price: 6200000, total: 48, available: 48 }, { name: "2 BHK", area: "980 sq ft", price: 8900000, total: 72, available: 72 }],
  },
];

export const sampleTestimonials: Testimonial[] = [1, 2, 3].map((n) => ({
  name: `Sample Customer ${n}`,
  detail: "Placeholder, not a real review",
  quote: [
    "Sample text: a buyer's genuine words about the site visit and booking experience will appear here.",
    "Sample text: a homeowner's genuine feedback on construction quality and finishing will appear here.",
    "Sample text: a customer's genuine comment on communication and support will appear here.",
  ][n - 1],
  isSample: true,
}));

export const defaultFaqs: Faq[] = [
  { question: "How do I schedule a site visit?", answer: "Use the Schedule Site Visit form on any project page, or message us on WhatsApp. Our team will confirm the date and time with you." },
  { question: "Where can I check a project's RERA registration?", answer: "Each project page has a RERA section. Please verify the registration number on your state RERA authority's website before booking." },
  { question: "Are the prices shown final?", answer: "Displayed prices are indicative. Taxes, registration, stamp duty and other charges may apply. Ask for a written cost sheet before making any payment." },
  { question: "Can you help with a home loan?", answer: "Our team can explain the documents lenders usually ask for. Loan approval and terms are decided by the lender." },
  { question: "How is my information used?", answer: "We use the details you submit to respond to your enquiry. See our Privacy Policy for details." },
];

export const sampleGallery: GalleryItem[] = (
  [
    ["towers", "Residential towers", "Residential Buildings"],
    ["residences", "Mid-rise residences", "Residential Buildings"],
    ["living", "Living room", "Apartment Interiors"],
    ["bedroom", "Bedroom", "Apartment Interiors"],
    ["villa", "Villa elevation", "Villas"],
    ["hero", "Villa at dusk", "Villas"],
    ["construction", "Construction stage", "Construction Progress"],
    ["pool", "Swimming pool", "Amenities"],
    ["garden", "Landscaped garden", "Amenities"],
    ["floorplan-2bhk", "2 BHK floor plan", "Floor Plans"],
    ["floorplan-3bhk", "3 BHK floor plan", "Floor Plans"],
  ] as const
).map(([f, title, category]) => ({ src: img(f), title: `Sample: ${title}`, category, isSample: true }));
