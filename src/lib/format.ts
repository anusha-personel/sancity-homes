const trim = (n: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);

/** ₹85 Lakh, ₹1.25 Cr, or full Indian grouping below one lakh. */
export function formatINR(value: number | null | undefined): string {
  if (!value) return "Price on request";
  if (value >= 1_00_00_000) return `₹${trim(value / 1_00_00_000)} Cr`;
  if (value >= 1_00_000) return `₹${trim(value / 1_00_000)} Lakh`;
  return `₹${new Intl.NumberFormat("en-IN").format(value)}`;
}

export const availableUnits = (units: { available: number }[]) =>
  units.reduce((sum, u) => sum + u.available, 0);

export const waLink = (number: string, message: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const telLink = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const mapEmbed = (q: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

/** Today's date (YYYY-MM-DD) in India, whatever timezone the server runs in. */
export const todayInIndia = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
