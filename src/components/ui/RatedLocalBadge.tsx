import { BUSINESS } from "@/lib/business";

// "Rated on RatedLocal" review-profile badge. The SVG is served by RatedLocal and
// updates itself as reviews come in. Kept as a plain branded <a><img> (business
// name as alt text, no keyword anchor), the way review-site badges are meant to
// be embedded. Shown only on the homepage reviews band and the Contact page.
export function RatedLocalBadge({ className = "" }: { className?: string }) {
  const { url, slug } = BUSINESS.ratedLocal;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener"
      title={`${BUSINESS.name} reviews on RatedLocal`}
      className={`inline-block ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- external live SVG badge */}
      <img
        src={`https://ratedlocal.ca/badge/${slug}.svg`}
        alt={`${BUSINESS.name} on RatedLocal`}
        width={220}
        height={60}
        loading="lazy"
      />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
