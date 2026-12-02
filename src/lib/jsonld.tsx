import { BUSINESS, mapsLinkHref } from "@/lib/business";
import { REVIEWS } from "@/lib/reviews";
import { SERVICES, formatPrice, type Service } from "@/lib/services";
import type { Post } from "@/lib/posts";

// The old site had no LocalBusiness type at all — only Organization + Place with
// PostalAddress fields shifted one position, so no hours, geo, price range or
// rating. This is the corrected AutoRepair / TireShop entity.

// A fixed price publishes as `price`; a "starting at" price publishes as a
// PriceSpecification with minPrice, so search engines don't read it as exact.
function priceFields(s: Service) {
  if (s.price === undefined) return {};
  if (s.startingAt) {
    return {
      priceCurrency: "CAD",
      priceSpecification: { "@type": "PriceSpecification", minPrice: s.price, priceCurrency: "CAD" },
    };
  }
  return { price: s.price, priceCurrency: "CAD" };
}

export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["AutoRepair", "TireShop", "LocalBusiness"],
    "@id": `${BUSINESS.url}/#business`,
    name: BUSINESS.name,
    url: BUSINESS.url,
    telephone: BUSINESS.phoneRaw,
    email: BUSINESS.email,
    image: `${BUSINESS.url}/photos/caliper.jpg`,
    logo: `${BUSINESS.url}/logo.png`, // raster — Google's logo guidance rejects SVG
    priceRange: "$$",
    slogan: BUSINESS.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.locality,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    hasMap: mapsLinkHref,
    // Named places, not one free-text string, so Google can tie the shop to
    // the cities people search ("tire shop scarborough", "... toronto").
    areaServed: [
      { "@type": "City", name: "Scarborough", containedInPlace: { "@type": "City", name: "Toronto" } },
      { "@type": "City", name: "Toronto" },
      { "@type": "AdministrativeArea", name: "Greater Toronto Area" },
    ],
    openingHoursSpecification: BUSINESS.hours.schedule.map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...s.days],
      opens: s.open,
      closes: s.close,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: REVIEWS.rating,
      reviewCount: REVIEWS.count,
      bestRating: 5,
      worstRating: 1,
    },
    makesOffer: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name },
      ...(s.price !== undefined
        ? {
            ...priceFields(s),
            description: s.priceNote ? `${formatPrice(s.price)} ${s.priceNote}` : formatPrice(s.price),
          }
        : {}),
    })),
    sameAs: [
      BUSINESS.socials.facebook,
      BUSINESS.socials.instagram,
      BUSINESS.ratedLocal.url,
    ],
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${BUSINESS.url}${item.path}`,
    })),
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function ServiceJsonLd({ service }: { service: Service }) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.blurb,
    provider: {
      "@type": "AutoRepair",
      "@id": `${BUSINESS.url}/#business`,
      name: BUSINESS.name,
      telephone: BUSINESS.phoneRaw,
      url: BUSINESS.url,
    },
    areaServed: BUSINESS.areaServed,
    serviceType: service.name,
  };
  if (service.price !== undefined) {
    data.offers = { "@type": "Offer", ...priceFields(service) };
  }
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function ArticleJsonLd({ post }: { post: Post }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: `${BUSINESS.url}${post.image}`,
    datePublished: post.published,
    dateModified: post.updated ?? post.published,
    author: { "@id": `${BUSINESS.url}/#business` },
    publisher: { "@id": `${BUSINESS.url}/#business` },
    mainEntityOfPage: `${BUSINESS.url}/blog/${post.slug}`,
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function FaqJsonLd({ faqs }: { faqs: { q: string; a: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
