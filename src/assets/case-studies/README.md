# Case-study images

Drop real project images here using **exactly** these names. `.webp` is preferred, but
`.png`, `.jpg`, `.jpeg` and `.avif` work too. Astro optimises every file automatically:
responsive sizes, WebP, lazy loading and a lightbox.

Never add stock photos, generated "screenshots" or mock-ups here. These slots are for real evidence only.

## Privacy review (required before an image goes live)

Each slot has `reviewed: false` in `src/content/case-studies.ts`. While it is false:

- **Development (`npm run dev`):** the image shows with an orange "privacy review pending" badge.
- **Live site (`npm run build`):** the image is **not published**.

Before setting `reviewed: true`, check the image for:

- **Anonymised clients** (both Skopje real estate agencies and the Skopje car dealership): the company name, logo,
  website address/domain, email addresses, signage, number plates, office photos or anything else that identifies them.
- **Everyone:** customers' personal data, such as names, phone numbers, emails, faces, and chat or booking details.
  Blur or crop it out.

`npm run media` lists every slot and its status.

## Slots

| File name | Case study | What it should show | Shape |
|---|---|---|---|
| `real-estate-dashboard` | Real estate agency (Aleksandar) | Main task-management dashboard (**prominent**) | wide, ~16:10 |
| `real-estate-client-form` | Real estate agency (Aleksandar) | The client form for call-centre staff | wide, ~16:10 |
| `real-estate-employee-view` | Real estate agency (Aleksandar) | An employee's personal task view (optional) | wide, ~16:10 |
| `real-estate-chatbot` | Real estate agency (Aleksandar) | The website chatbot | any (shown ~4:5) |
| `car-dealership-ai-video` | Car dealership (Svetlana) | A strong still from an AI-produced video | portrait, ~3:4 |
| `car-dealership-frame-1` / `-2` / `-3` | Car dealership (Svetlana) | Video thumbnails / frames (optional) | cropped to 4:5 |
| `powerhouse-before-reviews` | Powerhouse Gym (Norman) | Google review profile **before** (47 reviews) | the listing row only, 814×217, lined up with the "after" file |
| `powerhouse-after-reviews` | Powerhouse Gym (Norman) | Google review profile **now** (302 reviews) | the listing row only, 814×217, lined up with the "before" file |
| `powerhouse-gym-photo` | Powerhouse Gym (Norman) | Gym photo or branding (optional) | 16:9 (cropped) |
| `renasanz-chatbot` | Renasanz Salon (Andreas) | AI chatbot conversation | phone, ~9:16 |
| `renasanz-booking` | Renasanz Salon (Andreas) | Reservation / booking process | phone, ~9:16 |
| `renasanz-before-reviews` | Renasanz Salon (Andreas) | Google review profile before (~400) | any, ~3:4 |
| `renasanz-after-reviews` | Renasanz Salon (Andreas) | Google review profile after (600+) | any, ~3:4 |
| `renasanz-salon-photo` | Renasanz Salon (Andreas) | Salon photo (optional) | 16:9 (cropped) |
| `real-estate-website-desktop` | Real estate agency (Dejan) | Full desktop screenshot of the new website | wide, ~16:10 |
| `real-estate-website-mobile` | Real estate agency (Dejan) | Mobile screenshot of the new website | phone, tall |
| `real-estate-website-old` | Real estate agency (Dejan) | Previous website (optional: enables a before/after layout) | wide, ~16:10 |
| `real-estate-booking-chatbot` | Real estate agency (Dejan) | The AI chatbot | any (shown ~4:5) |
| `real-estate-booking-flow` | Real estate agency (Dejan) | Consultation booking flow (optional) | wide, ~16:10 |
| `workflow-n8n` | CnT AI's own workflow | n8n workflow (automation service page + homepage) | wide |

Screenshots keep their own shape (nothing is cut off). "Cropped" slots are trimmed to the shape shown, and the
lightbox always shows the full image. Optional slots and missing files never appear on the live site.

## Videos (car dealership)

Put video files in `public/videos/case-studies/`:
`car-dealership-video-1.mp4`, `car-dealership-video-2.mp4`, `car-dealership-video-3.mp4`.
Use H.264 MP4, ideally under ~20 MB each. Frames `-1`/`-2`/`-3` above are used as their poster images.
To use YouTube or Vimeo instead, set `youtube: 'VIDEO_ID'` or `vimeo: '123456'` on the video in
`src/content/case-studies.ts`. Videos need `reviewed: true` too: check them for logos and number plates.
