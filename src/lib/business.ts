// ─── Business facts — the single source of truth ────────────────────────────
// Resolved from the content-transfer-manifest (2026-08-18). The old WordPress
// site contradicted itself on nearly every field; these are the corrected,
// canonical values and nothing on the new site should say otherwise.
//
//  - Phone: 647-871-2393. The old header/footer printed 416-691-0426 on 23 of
//    24 pages; the schema, the GBP and Boss Tire's own promo graphics all use
//    647. The 416 number was wrong as the PRIMARY number and was dropped from
//    site-wide use, but it's a working secondary/forwarding line (confirmed
//    2026-09-16) — shown only on the Contact page, never as the main number.
//  - Email: bossttires@gmail.com — the shop's real, working Gmail inbox
//    (confirmed by Shabir 2026-08-31). Earlier notes calling the double-t a
//    typo were WRONG; the display-only info@boss-tire.ca is dropped.
//  - Name: "Boss Tire" (the old site used five spellings; this is the one).

export const BUSINESS = {
  name: "Boss Tire",
  shortName: "Boss Tire",
  legalNote: "Wheel Alignment & Muffler Repair", // descriptor, not part of the name
  phoneDisplay: "(647) 871-2393",
  phoneRaw: "+16478712393",
  // Secondary/forwarding line — Contact page only, never the primary CTA number.
  phoneSecondaryDisplay: "(416) 691-0426",
  phoneSecondaryRaw: "+14166910426",
  email: "bossttires@gmail.com",
  areaServed: "Scarborough & the Greater Toronto Area, Ontario, Canada",
  tagline: "Your Tire Partner",
  url: "https://boss-tire.ca", // site canonicalises to the bare domain (www 301s to non-www)
  address: {
    street: "375 Danforth Rd, Unit 3", // owner holds units 1/3/8; standardised on 3 to match the GBP (2026-08-31)
    locality: "Scarborough",
    region: "ON",
    postalCode: "M1L 3X8",
    country: "CA", // ISO 3166-1 alpha-2 — JSON-LD only, never rendered
  },
  // Real storefront geo (from the Google Business Profile) for LocalBusiness schema.
  geo: { latitude: 43.7048237, longitude: -79.2685917 },
  // Hours changed 2026-11-14: open seven days (was Mon–Sat 9–7, Sunday closed).
  hours: {
    weekdays: "Mon–Sat: 9:00 AM – 9:00 PM",
    weekend: "Sunday: 11:00 AM – 6:00 PM",
    // Compact form for tight spots (mobile call bar, form footers).
    short: "Mon–Sat 9–9 · Sun 11–6",
    // Prose form for sentences and FAQ answers.
    sentence: "Monday to Saturday 9 AM to 9 PM, Sunday 11 AM to 6 PM",
    // Machine form: openingHoursSpecification and the live open/closed status.
    schedule: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        open: "09:00",
        close: "21:00",
      },
      { days: ["Sunday"], open: "11:00", close: "18:00" },
    ],
  },
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61556088204894",
    instagram: "https://www.instagram.com/bosstire0",
  },
  // Claimed RatedLocal directory profile (2026-12-02). Linked from the homepage
  // reviews band and the Contact page badge, and listed in sameAs.
  ratedLocal: {
    slug: "boss-tires-scarborough",
    url: "https://ratedlocal.ca/biz/boss-tires-scarborough",
  },
  // Verified Google listing — reviews, hours, service area entity.
  // query_place_id pins the link to the verified listing itself, not a search.
  googlePlaceId: "ChIJf3QGdO_P1IkRrhtJ4YJP-B4",
  googleBusinessProfile:
    "https://www.google.com/maps/search/?api=1&query=Boss+Tire+375+Danforth+Rd+Scarborough&query_place_id=ChIJf3QGdO_P1IkRrhtJ4YJP-B4",
  // GBP "Ask for reviews" share link. boss-tire.ca/review redirects here (next.config.ts),
  // so the counter card and texts to customers use a short link that never changes.
  googleReviewLink: "https://g.page/r/Ca4bSeGCT_geEBM/review",
  // GA4 measurement ID carried over from the old site so history stays continuous.
  ga4: "G-39PPPBKJC6",
  // Google Ads conversion tracking. The old site had none. To turn it on, set
  // `id` to the account's conversion ID (e.g. "AW-1234567890") and paste the
  // per-action conversion labels from Google Ads → Goals → Conversions. Left
  // empty, the Ads tag and Ads conversions stay off and only GA4 records events.
  googleAds: {
    id: "AW-11049816816",
    labels: { phoneCall: "AjA6CKni3eccEPCl-5Qp", lead: "6vOICKzi3eccEPCl-5Qp" },
    // "Website — Calls 60s+ (forwarding number)". For visitors who arrived from
    // an ad, gtag swaps phoneDisplay for a Google forwarding number and counts
    // the call only if it lasts a minute. Everyone else, and the static HTML,
    // still gets the real number. See TRACKING.md.
    websiteCallLabel: "ouZeCIa47osdEPCl-5Qp",
  },
} as const;

export const telHref = `tel:${BUSINESS.phoneRaw}`;
export const telHrefSecondary = `tel:${BUSINESS.phoneSecondaryRaw}`;
export const mailHref = `mailto:${BUSINESS.email}`;

// "375 Danforth Rd, Unit 3, Scarborough, ON M1L 3X8"
export const addressDisplay = `${BUSINESS.address.street}, ${BUSINESS.address.locality}, ${BUSINESS.address.region} ${BUSINESS.address.postalCode}`;

// Interactive Google Map embed — the `output=embed` form needs no API key.
export const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(addressDisplay)}&output=embed`;
export const mapsLinkHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressDisplay)}`;
