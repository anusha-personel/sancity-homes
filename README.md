# SANCITY HOMES website

Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, Supabase.

## 1. Architecture

```
Visitor ──> Next.js pages (static, refreshed every 60 s) ──> Supabase: published projects + content
Forms   ──> /api/inquiry, /api/site-visit ──> checks ──> Supabase (service role) ──> Resend email
Admin   ──> /admin (Supabase Auth) ──> server actions ──> Supabase (Row Level Security)
                                  └─> browser uploads ──> Supabase Storage ("media")
```

Without Supabase keys the site runs in **preview mode** with sample content.

## 2. Folder structure

```
src/app/(site)/        Public pages: home, about, projects, projects/[slug], properties,
                       gallery, testimonials, contact, faq, disclosures, privacy-policy, terms
src/app/api/           Enquiry and site visit endpoints
src/app/admin/         Login, dashboard pages, server actions, admin forms
src/app/sitemap.ts, robots.ts
src/components/        Reusable UI (Navbar, Footer, ProjectCard, forms, Gallery, ...)
src/lib/               Data access, validation, lead handling, formatting, sample content
src/proxy.ts           Admin session refresh
supabase/schema.sql    Tables, security policies, storage bucket
public/samples/        Placeholder illustrations and sample brochure
```

## 3. Run locally

Needs Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local      # Windows: copy .env.example .env.local
npm run dev                     # http://localhost:3000
```

In `npm run dev` without Supabase, test enquiries are written to `.data/`.
In production without Supabase, forms tell visitors to call instead; nothing is silently lost.

## 4. Connect the database and admin

1. Create a project at supabase.com. A Mumbai region keeps it close to Indian visitors.
2. SQL Editor: paste and run `supabase/schema.sql` once.
3. Authentication settings: turn **off** new user sign-ups. Then Users > Add user, with a long unique password.
4. In the SQL Editor:
   `insert into public.admins (user_id) select id from auth.users where email = 'YOUR_EMAIL';`
5. Copy the project URL, anon key and service role key into `.env.local`. Restart.
6. Sign in at `/admin/login`.

Once connected, sample content disappears and the site shows only what you add.

**Email alerts:** create a Resend account, set `RESEND_API_KEY` and `LEAD_NOTIFY_TO`.
To send from your own address, verify your domain in Resend and set `LEAD_NOTIFY_FROM`.
The default test sender only delivers to your own Resend account email.

## 5. Deploy on Vercel

1. Push this folder to a private GitHub repository.
2. vercel.com > Add New > Project > import the repository (Next.js is detected).
3. Add every variable from `.env.example` under Environment Variables.
   Set `NEXT_PUBLIC_SITE_URL` to your real domain and `RATE_LIMIT_SALT` to a random string.
4. Deploy, then add your domain under Settings > Domains.
5. Redeploy after changing any variable.

Vercel's free Hobby plan is limited to non-commercial use, so plan on a paid plan for a company site.

## 6. Before going live

- [ ] In Admin > Website content: phone, WhatsApp number, email, address, map, hours, social links
- [ ] Add real projects with your own photos and approved brochure
- [ ] Enter RERA registration numbers. Under RERA, do not advertise or take bookings for a
      project that requires registration until it is registered. Check what your state requires
      on advertisements (number, authority website, QR code)
- [ ] Replace decorative images used in page headers (files in `public/samples/`, keep the names)
- [ ] Lawyer review of Privacy Policy and Terms (`src/app/(site)/privacy-policy`, `terms`);
      fill the bracketed items and remove the "Template draft" note in `src/components/LegalPage.tsx`
- [ ] Review the About, FAQ and "Why Choose" wording so every promise is one you keep
- [ ] Set `NEXT_PUBLIC_SITE_LIVE=true` and redeploy (until then search engines are blocked)
- [ ] Submit `/sitemap.xml` in Google Search Console
- [ ] Submit a test enquiry and confirm it appears in Admin and in your email

## 7. Editing notes

| What | Where |
|---|---|
| Projects, prices, availability, status, images | Admin > Projects |
| Contact details, hero, about intro, testimonials, FAQs, gallery, disclosures | Admin > Website content |
| Colours and fonts | `src/app/globals.css` |
| Menu and WhatsApp message | `src/lib/config.ts` |
| Vision, mission, values, "Why Choose" | `about/page.tsx`, `components/sections.tsx` |

In list fields, one item goes on each line with parts separated by `|`, so don't use `|` inside text.

## 8. Security

Server-side validation, origin check, honeypot and timing traps, 5 requests per 10 minutes
per visitor per form, Row Level Security (leads are not readable by the public), admin allow-list,
security headers. If spam still gets through, add Cloudflare Turnstile. Enable multi-factor
authentication on your Supabase, Vercel and GitHub accounts, and back up the database.
