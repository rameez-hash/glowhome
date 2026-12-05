import Link from "next/link";
import { ReviewsMarquee } from "@/components/reviews/ReviewsMarquee";
import type { Review } from "@/lib/reviews";

type ReviewsSectionProps = {
  reviews: readonly Review[];
  eyebrow?: string;
  title?: string;
  description?: string;
  showLink?: boolean;
  dualRow?: boolean;
  className?: string;
};

export function ReviewsSection({
  reviews,
  eyebrow = "Reviews",
  title = "What clients say",
  description = "Real feedback from homes and projects lit with Glow Home across Karachi and Pakistan.",
  showLink = true,
  dualRow = true,
  className = "",
}: ReviewsSectionProps) {
  if (reviews.length === 0) return null;

  const mid = Math.ceil(reviews.length / 2);
  const rowA = dualRow ? reviews.slice(0, mid) : reviews;
  const rowB = dualRow ? reviews.slice(mid) : [];

  return (
    <section className={`section overflow-hidden bg-bg ${className}`.trim()}>
      <div className="container-site">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="mt-4 display text-[clamp(1.9rem,4vw,3rem)]">
              {title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              {description}
            </p>
          </div>
          {showLink ? (
            <Link
              href="/reviews"
              className="text-xs uppercase tracking-[0.18em] text-brass transition-colors hover:text-brass-soft"
            >
              All reviews →
            </Link>
          ) : null}
        </div>
      </div>

      <div className="mt-10 space-y-4 md:mt-12 md:space-y-5">
        <ReviewsMarquee reviews={rowA.length ? rowA : reviews} />
        {rowB.length > 0 ? (
          <ReviewsMarquee reviews={rowB} reverse />
        ) : null}
      </div>
    </section>
  );
}
