# Meta Ads Campaign Kit — Valliance Studio

Draft, 2026-11-28. Nothing here is live. Budgets are suggestions to adjust; no money is spent until you click **Publish** in Ads Manager yourself.

## Prerequisites

- [ ] Meta Pixel ID set in `VITE_META_PIXEL_ID` (`.env.local`) and the site rebuilt and deployed.
- [ ] Pixel shows a `PageView` and a test `Lead` in Events Manager → Test Events.
- [ ] Facebook Page and Instagram (`@valliance.studio`) connected to the ad account.
- [ ] Domain `valliancestudio.com` verified in Business Settings → Brand Safety → Domains.
- [ ] Payment method added in Ads Manager (you do this).

Note: the Pixel only loads after a visitor accepts cookies (UK GDPR / PECR). Ads Manager will under-count leads, so check the FormSubmit inbox as the real lead count.

## Campaign structure

**Campaign:** `VS | Leads | Website` · Objective **Leads** · Conversion location **Website** · Conversion event **Lead** · Advantage campaign budget **on**.

Suggested starting budget: **$20/day total** (about $600/month), run 7 days before judging, then move spend to whichever ad set has the lowest cost per lead.

| Ad set | Location | Audience | Landing page | Budget share |
|---|---|---|---|---|
| `US-UK | Essential site` | United States, United Kingdom | Advantage+ audience, ages 25–60. Suggestions: small business owners, Shopify, restaurant/salon/clinic owners | `/services/essential-website` | 50% |
| `US-UK | Signature site` | United States, United Kingdom | Advantage+ audience. Suggestions: startups, entrepreneurship, e-commerce | `/services/signature-website` | 30% |
| `US | AI voice receptionist` | United States | Advantage+ audience. Suggestions: HVAC, plumbing, dental practice, restaurant management | `/services/ai-voice-receptionist` | 20% |

Placements: Advantage+ placements. Exclude Audience Network if lead quality is poor after week one.

Bangladesh has its own campaign: see **Bangladesh campaign** below.

## Bangladesh campaign (running first)

**Campaign:** `VS | BD | WhatsApp | Essential` · Objective **Engagement** · Conversion location **Messaging apps → WhatsApp** (add Messenger as a second destination) · 7 days.

Why WhatsApp and not the website: Bangladeshi buyers mostly reach out by message first, and this campaign doesn't need the Pixel, so it can launch before the Pixel ID is set.

**Budget:** ৳400/day, Nov 28 – Dec 5 2026 (about ৳2,600 of the ৳3,000 week-1 budget, leaving room for VAT). At this level expect a few hundred to a couple of thousand people reached, so treat week one as a test: keep **one ad set**, with no splits.

**Ad set:** `BD | Essential | WhatsApp`
- Location: all of Bangladesh (kept wide so each message stays cheap at this budget). Narrow to Dhaka and Chattogram later only if the audience feels too broad.
- Audience as set in Ads Manager: Advantage+ audience on, **minimum age 22** (hard limit). Suggestions only (Meta may go beyond them): Small business owners, Facebook Page admins, Business Owner (job title), Entrepreneurship.
- Placements: Advantage+ (Facebook + Instagram feeds, Reels, Stories).
- Before launch: link the WhatsApp Business number (+880 1867-298258) to the Facebook Page under Page settings → Linked accounts.

**Price rule:** confirmed BDT prices are Essential **৳15,000** and Custom Commerce (online store) **৳20,000**. All other BDT prices are still `[PLACEHOLDER EST.]`, so BD ads advertise only these two. A BD visitor who clicks through to the site sees BDT automatically (timezone `Asia/Dhaka` or Bangla language).

**WhatsApp greeting (prefilled):** `আসসালামু আলাইকুম, আমি একটা ওয়েবসাইট বানানোর ব্যাপারে জানতে চাই।`

**Website link** (optional, for the Page bio or a later website-traffic ad):
```
https://valliancestudio.com/services/essential-website?utm_source=meta&utm_medium=paid_social&utm_campaign=bd_essential&utm_content={{ad.name}}
```

### BD ads

**BD0 — E-commerce post (main ad, owner's creative, English)**
- Image: owner's "Custom Ecommerce Website — starts from 20,000 TK" post (valliance_feed_4x5_1080x1350.png). English, so the copy is English too.
- Primary text: Ready to sell online? Get a premium, high-performing custom e-commerce website with a product catalog, cart and mobile-friendly checkout. Starts from 20,000 TK. Send us a message to get started.
- Headline: Custom Ecommerce Website from 20,000 TK
- CTA: Send message
- Crop: set to **Original** for every placement (Stories, Reels, Search); Meta's default 9:16 and 1.91:1 crops cut the post. Advantage+ creative enhancements (music, animation, Flex media) are all off.
- Chat template: Meta's recommended English template (greeting + 3 questions, no automated answers, reply manually).

**BD1 — Bangla, speed**
- Primary text: আপনার ব্যবসার Facebook পেজ আছে, কিন্তু ওয়েবসাইট নেই? Valliance Studio ৫–৭ দিনে মোবাইল-ফ্রেন্ডলি প্রফেশনাল ওয়েবসাইট বানিয়ে দেয়, মাত্র ৳১৫,০০০ থেকে। WhatsApp, কল বুকিং আর লিড ফর্ম সেটআপসহ। কোডের পুরো মালিকানা আপনার।
- Headline: ৫–৭ দিনে আপনার ব্যবসার ওয়েবসাইট
- CTA: Send WhatsApp message
- Creative: 9:16 phone screen recording scrolling a live project, with "৫–৭ দিন · ৳১৫,০০০ থেকে" as on-screen text in crimson.

**BD2 — Bangla, page vs. own site**
- Primary text: শুধু পেজ দিয়ে নতুন কাস্টমারের বিশ্বাস জেতা কঠিন। নিজের ওয়েবসাইট থাকলে আপনার ব্র্যান্ড আরও প্রফেশনাল দেখায়, আর Google-এ সার্চ করলেও আপনাকে পাওয়া যায়। ৫টি পেজ পর্যন্ত, SEO সেটআপসহ, ৳১৫,০০০ থেকে শুরু।
- Headline: পেজের পাশাপাশি নিজের ওয়েবসাইট
- CTA: Send WhatsApp message
- Creative: 1:1 split, a Facebook page on the left and the finished website on the right.

**BD3 — English, for founders**
- Primary text: Ready to look as professional as the brands you compete with? Valliance Studio builds fast, mobile-first websites in 5–7 days, from ৳15,000. WhatsApp, booking and lead forms included. Message us for a quote.
- Headline: Your business website in 5–7 days
- CTA: Send WhatsApp message
- Creative: Carousel of 3 portfolio screens from `/work`.

**After 7 days:** keep the ad with the lowest cost per messaging conversation, turn off the others, and count real enquiries on WhatsApp (Ads Manager counts conversations started, not serious leads).

## Tracking links

Paste as the website URL. `{{ad.name}}` is filled in by Meta automatically.

```
https://valliancestudio.com/services/essential-website?utm_source=meta&utm_medium=paid_social&utm_campaign=vs_leads_essential&utm_content={{ad.name}}
https://valliancestudio.com/services/signature-website?utm_source=meta&utm_medium=paid_social&utm_campaign=vs_leads_signature&utm_content={{ad.name}}
https://valliancestudio.com/services/ai-voice-receptionist?utm_source=meta&utm_medium=paid_social&utm_campaign=vs_leads_ai_voice&utm_content={{ad.name}}
```

The site already stores these UTMs and adds them to the contact-form email and the Pixel `Lead` event.

## Ads

Prices quoted below are the confirmed site prices. The AI voice price is still marked placeholder in `geoPricing.ts`, so its ads don't quote a price.

### Essential site (2 ads)

**E1 — Speed**
- Primary text: Your business needs a website that brings in calls, not one that takes three months. Valliance Studio builds fast, mobile-first sites in 5–7 days, from $500 (£400 in the UK). Booking, WhatsApp and lead forms set up. You own the code.
- Headline: A real business website in 5–7 days
- Description: From $500 · 2 revision rounds
- CTA: Learn more
- Creative: 1:1 and 9:16 screen recording scrolling a live project (The Featured Magazine or ATROCITY™) on a phone, price and "5–7 days" as on-screen text in the site's crimson.

**E2 — Instagram to enquiries**
- Primary text: Getting followers on Instagram but no enquiries? Send them to a site built to turn visitors into calls and WhatsApp messages. Up to 5 pages, SEO set up, live in about a week.
- Headline: Turn followers into enquiries
- Description: Essential Website from $500
- CTA: Get quote
- Creative: Before/after split: an Instagram profile → the finished site's contact section.

### Signature site (2 ads)

**S1 — Flagship**
- Primary text: For service brands, restaurants and startups that need more than a template. Custom UI/UX, booking calendar, CRM and UTM lead tracking, built in 2–3 weeks. From $900.
- Headline: A flagship site that tracks every lead
- Description: Custom design · 3 revision rounds
- CTA: Book now (goes to the page; the page links to the 15-min call)
- Creative: Carousel of 3–5 portfolio screens from `/work`, one per card.

**S2 — Process**
- Primary text: Discovery, Design, Build, Launch. You work directly with the studio on 50/50 milestone terms, and you get the full source code at the end.
- Headline: Work directly with the studio
- Description: Signature Website from $900
- CTA: Learn more
- Creative: 4-frame motion graphic of the four process steps.

### AI voice receptionist (2 ads)

**V1 — Missed calls**
- Primary text: Every missed call is a job that goes to a competitor. Our AI voice receptionist answers 24/7, qualifies the job and books the appointment, with transcripts and urgent escalation.
- Headline: Never send a customer to voicemail again
- Description: Built for HVAC, clinics & restaurants
- CTA: Learn more
- Creative: 9:16 video, phone ringing at night → AI answers → booking appears in a calendar. `[PLACEHOLDER: real demo call recording]`

**V2 — After hours**
- Primary text: Your phones stop at 5pm. Your customers don't. Set up a human-sounding phone agent that takes bookings around the clock.
- Headline: A receptionist that never clocks out
- Description: Setup in 2–3 weeks
- CTA: Learn more
- Creative: Static 1:1 — clock showing 2:47 AM with "Call answered. Job booked."

## What to watch

- Week 1: cost per `Lead`, click-through rate, landing page views. Turn off any ad with CTR under ~0.7% after ~1,000 impressions.
- Compare Ads Manager leads with FormSubmit emails that contain `source=meta`.
- Don't change budgets or targeting more than once every 3–4 days, so the ad sets can finish learning.

## Rules carried over from the site

- No made-up testimonials, client names, results or stats in any ad. Add social proof only once it is real.
- `[PLACEHOLDER]` items above need real assets before those ads go live.
