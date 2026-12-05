import type { Review } from "@/lib/reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={i < rating ? "text-brass" : "text-line"}
          aria-hidden
        >
          ★
        </span>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="w-[min(85vw,22rem)] shrink-0 border border-line bg-bg-elevated p-6 md:w-[24rem] md:p-7">
      <Stars rating={review.rating} />
      <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-[0.95rem]">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="mt-6 border-t border-line pt-4">
        <p className="font-[family-name:var(--font-display)] text-base tracking-tight text-ink">
          {review.name}
        </p>
        <p className="mt-1 text-[0.65rem] uppercase tracking-[0.16em] text-brass-soft">
          {review.city}
        </p>
      </div>
    </article>
  );
}

type ReviewsMarqueeProps = {
  reviews: readonly Review[];
  reverse?: boolean;
};

export function ReviewsMarquee({
  reviews,
  reverse = false,
}: ReviewsMarqueeProps) {
  if (reviews.length === 0) return null;

  const loop = [...reviews, ...reviews];

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-bg to-transparent md:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-bg to-transparent md:w-20" />
      <div
        className={`flex w-max gap-4 md:gap-5 ${
          reverse ? "reviews-marquee-track-reverse" : "reviews-marquee-track"
        }`}
      >
        {loop.map((review, index) => (
          <ReviewCard key={`${review.id}-${index}`} review={review} />
        ))}
      </div>
    </div>
  );
}
