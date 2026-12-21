# CnT AI — website

Static, multi-page marketing site for **CnT AI** (Skopje, North Macedonia), built with [Astro](https://astro.build).
No client-side framework, a few kilobytes of page script, self-hosted fonts, and static output that can be hosted anywhere. Enquiries are stored in Supabase.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # builds to dist/ and then runs the link checker
npm run preview   # serves the built dist/ folder
npm run logo      # regenerates logo sizes, favicons and og-image from src/assets/logo-original.webp
```

> **Windows note:** if `npm run build` fails with `Cannot find module '../lightningcss.win32-x64-msvc.node'`,
> run `npm install --no-save lightningcss-win32-x64-msvc` (an npm optional-dependency quirk, not a project problem).

---

## What needs connecting before launch

| Item | Where | Status |
| --- | --- | --- |
| **Supabase (enquiry storage)** | `.env.local` + `supabase/migrations/` | **Not connected yet — no credentials exist in this project.** Code, migrations, RLS and a live test script are ready. Until it is connected, the form validates and then opens the visitor's email app with the enquiry pre-filled (it never claims anything was saved). Follow "Connect it (one time)" below. It is live only once `npm run verify:supabase` passes and the test row appears in the table. |
| Money-back guarantee terms | `site.promises.moneyBack` | `termsPublished: false`. The site says terms are agreed in writing per project. Add `conditions` (and optionally `termsUrl`) and set `termsPublished: true` only once the exact terms are approved. |
| New Year offer details | `site.campaign.details` | Empty, so the site says "ask us for the details". Add confirmed conditions only. |
| Capacity notice | `site.capacity` | Off. Turn on only when capacity is genuinely limited. No slot counters or countdowns exist, by design. |
| Booking link (optional) | `site.bookingUrl` | Empty. When set, the contact page offers "Pick a time directly". |
| Response-time promise (optional) | `site.contact.responseTime` | Empty. Only set a promise you can keep every time. |
| Social profiles | `site.social` | Empty, so hidden. |
| Legal entity details / legal review | `site.legal` | Empty / `reviewed: false`. Privacy and Terms show a "being finalised" note until reviewed. |
| Case-study images & videos | `src/assets/case-studies/` | **4 published** (dashboard, client form, video still, n8n workflow); `real-estate-chatbot` is the main one still needed. Run `npm run media` for the full list. Missing images are simply not shown on the live site. Each needs a privacy review (`reviewed: true`) before it is published. |
| Company figures | `site.credibility` | `annualTurnover.currency` is empty until confirmed. `companiesWorkedWith` is `null`, so hidden, until the exact number is set. |
| Analytics | none | Not installed. Update the Privacy Policy first if you add any. |

Public phone number: **+389 70 699 636** (`site.contact.phoneDisplay` / `phoneHref`). It is the only phone number on the site.

---

## Project structure

```
src/
  config/site.ts          ← contact details, promises, campaign, seasonal touches, capacity, legal (edit this first)
  content/
    en/                   ← ALL English copy, one file per area
      ui.ts               navigation, buttons, form text, shared labels
      home.ts             homepage (12 sections, in order)
      services.ts         the 7 service pages (4 primary offers first, then 3 supporting)
      use-cases.ts        industry use cases
      faq.ts              FAQ (the homepage reuses selected items by id)
      pages.ts            promises, campaign, services overview, why us, about, results, contact, 404
      legal.ts            privacy policy and terms templates
    case-studies.ts       the five case studies: exact testimonials, image slots, privacy
    proof.ts              headline result shown large (Powerhouse Gym 260+)
    team.ts               team members (empty by default)
  lib/enquiries.ts        browser-side Supabase insert (publishable key only)
  i18n/                   locale registry, getContent(locale), localizePath(), routes
  views/                  page templates; take a `locale` prop
  pages/                  thin route wrappers
  components/             header, footer, form, promises, assessment, campaign/, proof/, visuals/…
  layouts/BaseLayout.astro  <head>, SEO/OG, structured data, campaign/seasonal flags, reveal & count-up script
  styles/global.css       design tokens, backgrounds, buttons, motion
supabase/migrations/      database schema + security for website enquiries
scripts/                  prepare-logo.mjs, check-links.mjs
```

### Routes

`/` · `/services` · `/services/{review-automation, ai-chatbots, lead-reactivation, custom-apps, workflow-automation, websites, ai-video}` ·
`/use-cases` · `/why-us` · `/about` · `/results` (+ `/results/<slug>` per published case study) · `/faq` · `/contact` ·
`/privacy` · `/terms` · `/404` · `/sitemap.xml`

`/contact?interest=<slug>#enquiry` pre-selects interests (repeatable). `&offer=new-year-2026` tags the enquiry with the campaign while it is live.

---

## Contact form & Supabase

### How it works
- There is one enquiry form, on `/contact` and `/mk/contact`. Every "book a consultation" button leads there, often with `?interest=` pre-selecting a service.
- The browser inserts a row into `public.website_enquiries` using the **publishable** key (`src/lib/enquiries.ts`, loaded only when someone submits).
- Saved per enquiry: name, email, company, phone, service interest, message, source page (with its `?interest/offer`), campaign, language (`en`/`mk`), `created_at`, `status` (always `new` on arrival), `updated_at` and team-only `internal_notes`.
- Security lives in the database (`supabase/migrations/`):
  - Row Level Security on. The `anon` role may **only INSERT**, and only the visitor columns (`name, email, company, phone, service_interest, message, source_page, campaign, locale`). It cannot read, update or delete anything.
  - CHECK constraints validate lengths, the email format and the language server-side. Client validation is only for convenience.
  - A trigger trims input, lowercases email, forces `status = 'new'`, rejects an identical enquiry from the same email within 10 minutes, and rate-limits (3 per email per 10 minutes, 30 per minute site-wide).
  - A hidden `website` honeypot field: if filled, nothing is sent.
- The form shows success **only** after the insert succeeds. Failures show a specific message plus the email and phone, and keep what the visitor typed. Double submits are blocked while a request is in flight, and the database rejects duplicates as well.
- Every build fails if a Supabase secret key (`sb_secret_…` or a `service_role` JWT) appears anywhere in the output (`scripts/check-secrets.mjs`).

### Connect it (one time)

What's needed: access to the production Supabase project (or permission to create one). Nothing else.

1. **Project.** In supabase.com, open the production project (or create one, region EU, e.g. Frankfurt).
2. **Apply both migrations, in order.** Dashboard → SQL Editor → New query. Paste and run the whole of each file:
   1. `supabase/migrations/20261217120000_website_enquiries.sql` (table, RLS, validation, duplicate and rate limits)
   2. `supabase/migrations/20261218100000_website_enquiries_locale_and_management.sql` (language, `updated_at`, `internal_notes`)

   Both are safe to re-run. *Or* with the Supabase CLI: `npx supabase login`, `npx supabase link --project-ref <ref>`, `npx supabase db push`.
3. **Keys.** Dashboard → Project Settings → API Keys. Copy the **Project URL** and the **publishable** key (`sb_publishable_…`). Older projects can use the legacy **anon** key instead. **Never** use the secret / `service_role` key.
4. **Local env.** Create `.env.local` in the project root (git-ignored):
   ```
   PUBLIC_SUPABASE_URL=https://<ref>.supabase.co
   PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```
5. **Live test.** Run `npm run verify:supabase`. It saves one labelled test enquiry, then confirms duplicates and invalid data are rejected and that the public key cannot read, edit or delete. Then open Table Editor → `website_enquiries`, check the "Connection test" row is there, and delete it.
6. **Hosting.** Add the same two variables in your host's environment settings (Netlify / Vercel / Cloudflare Pages…) and redeploy. `PUBLIC_` values are baked in at build time.
7. **Real form test.** On the live site, send one enquiry from `/contact` and one from `/mk/contact`. Each should show the success message and appear in the table with `locale` `en` / `mk`. Only now is the integration live.

### Reading and managing enquiries
Use the Supabase dashboard for now (Table Editor → `website_enquiries`). Sort by `created_at`, set `status` (new → contacted → qualified → proposal → won/lost, or spam/archived), and add `internal_notes`. `updated_at` updates itself.

### Ready for later (not built yet)
- **Lead dashboard / enquiry management:** a server-side app using the secret key, or staff accounts (Supabase Auth) with their own SELECT/UPDATE policies. The `status`, `internal_notes`, `updated_at` and `locale` columns and the indexes are already there.
- **Email notifications / n8n follow-up:** Supabase → Database → Webhooks → on INSERT into `website_enquiries` → your n8n webhook URL (or an Edge Function that sends email). n8n can then reply, create a CRM record and set `status`.
- **Analytics:** the form fires a `cnt:enquiry-submitted` browser event (with campaign and interests). Add analytics only after updating the Privacy Policy.

---

## Promises, campaign and seasonal touches

All in `src/config/site.ts`.

- **`promises`** — the 48-hour implementation (`fastImplementation.hours`, shown on services with `fast: true`), see-it-before-you-pay, and the money-back guarantee. Turn any off with `enabled: false`. Money-back **terms** are listed only when `termsPublished: true` and `conditions` are filled.
- **`campaign`** (New Year offer) — shown from `startsAt` until `endsAt` (`2027-01-01T00:00:00+01:00`, i.e. the end of 31 December 2026 in Skopje). It appears as the announcement bar, a homepage block after the review section, and on the review service page. It **switches itself off**: builds after the deadline don't render it, and already-deployed pages hide it in the browser once the date passes. To remove it early set `enabled: false`. Offer details come only from `details` — no discount or saving is invented.
- **`seasonal`** — a few soft rising lights in the hero and the offer block until `until` (7 January 2027). Hidden for visitors who prefer reduced motion. Set `enabled: false` to remove.
- **`capacity`** — an optional notice; off.

---

## Real work, track record and "why now"

- **Figures:** `site.credibility` in `src/config/site.ts` (turnover, companies worked with, 60%+, 100%). An empty or `null` figure is hidden. Turnover is CnT AI's own, never profit or clients' revenue.
- **Copy:** `src/content/en/track-record.ts` and `src/content/mk/track-record.ts`.
- **Components:** `WorkShowcase` (homepage), `ServiceWork` (service pages; hidden when it has no image), `TrackRecord` (homepage + About), `WhyNow` (homepage).

## Case studies & testimonials

Five real case studies with the owners' own testimonials. Pages: `/results` (overview and all five complete testimonials) and `/results/<slug>` (full story). The homepage shows all five complete testimonials plus headline tiles, and each service page shows the case studies that used it.

| Data | File |
| --- | --- |
| Exact testimonials, excerpts, slugs, privacy, image/video slots | `src/content/case-studies.ts` |
| English copy (problem, why, what we built, how, results, alt text) | `src/content/en/case-studies.ts` |
| Macedonian copy + marked translations of the testimonials | `src/content/mk/case-studies.ts` |
| Images | `src/assets/case-studies/` (see its README for every file name) |
| Videos | `public/videos/case-studies/` |

Rules built in:
- **Testimonials are never edited.** English pages show them verbatim. Macedonian pages show a translation labelled "Преведено од англиски", with the original one click away.
- **Anonymised clients:** both Skopje real estate agencies (Aleksandar, Dejan) and the Skopje car dealership (Svetlana) appear only as industry + city + first name, including in slugs, alt text and metadata. **Powerhouse Gym** (Norman, Detroit) and **Renasanz Salon** (Andreas, Berlin) are named with permission.
- **No ratings or invented figures.** Approximate starting points are shown with "~", exactly as supplied.
- **Images need a privacy review:** see `src/assets/case-studies/README.md`. `npm run media` lists what's published, pending review or missing.

Adding a sixth case study: add an entry to `caseStudies` in `case-studies.ts` (with `permission: true`), add its copy under the same id in both language files (the type check enforces this), and add the id to `caseIds`. The page, sitemap entry and links are generated automatically.

`src/content/proof.ts` holds `highlightResults`: Powerhouse Gym's 260+ five-star reviews in a little over four months. This was once shown as an anonymous gym; it is the same client, so it is now attributed to Powerhouse and links to its case study. Never show it as a separate client. It appears in the homepage review section and on the review service page. The number counts up once when scrolled into view; it is never a live counter.

## Team

Add people to `src/content/team.ts` (`name`, `role`, optional `bio` and `photo` in `public/team/`). The About page section appears when the list isn't empty.

---

## Languages (English + Macedonian)

- English lives at the root URLs (`/services`), Macedonian under `/mk` (`/mk/services`).
- All text is in `src/content/en/` and `src/content/mk/`. The two folders have the same shape; TypeScript fails the build if Macedonian is missing anything. Edit copy there, never in components.
- The EN / МК switcher in the header opens the same page in the other language and remembers the choice (localStorage key `cnt-lang`).
- Each page sets `lang`, a localized title and description, its own canonical URL and hreflang links. The sitemap lists both languages.
- To add a page: create the view, then a wrapper in `src/pages/` (locale="en") and one in `src/pages/mk/` (locale="mk").
- To add a language: copy `src/content/mk`, translate it, register it in `src/i18n/index.ts` and add wrappers under `src/pages/<code>/`.

## Logo

The original file is `src/assets/logo-original.webp`. `npm run logo` only trims the transparent margin and resizes it. It never recolours, redraws or reshapes the mark.
Outputs: `public/brand/cnt-ai-mark-{64,128,256,512}.webp`, `cnt-ai-mark-512.png`, `favicon-48.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, and `og-image.png` (1200×630 social preview).

## Deployment

`npm run build` produces a static `dist/` folder that works on Netlify, Vercel, Cloudflare Pages, GitHub Pages or any web server.
URLs use folders (`/about/index.html`), so `/about` and `/about/` both work. Serve `dist/404.html` as the not-found page (most hosts do this automatically).

## Content rules (kept deliberately)

- No invented testimonials, client names, logos, statistics or results. Illustrations are labelled as illustrative.
- The workflow calculator only multiplies the visitor's own inputs and says it is not a promise of savings.
- Review automation invites **every** customer equally. No incentives, no gating, no buying reviews.
- No invented guarantee terms, discounts, slots or countdowns. Results are described as real but not guaranteed for every business.
- The gym result never names the gym, its location or any detail beyond the approved figure and period.
