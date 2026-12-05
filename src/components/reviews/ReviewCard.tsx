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

export function ReviewCard({
  review,
  className = "",
}: {
  review: Review;
  className?: string;
}) {
  return (
    <article
      className={`border border-line bg-bg-elevated p-6 md:p-7 ${className}`.trim()}
    >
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
