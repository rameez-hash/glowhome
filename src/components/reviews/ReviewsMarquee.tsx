import { ReviewCard } from "@/components/reviews/ReviewCard";
import type { Review } from "@/lib/reviews";

type ReviewsMarqueeProps = {
  reviews: readonly Review[];
  reverse?: boolean;
};

export function ReviewsMarquee({
  reviews,
  reverse = false,
}: ReviewsMarqueeProps) {
  if (reviews.length === 0) return null;

  // Duplicate once so translateX(-50%) lands on an identical frame.
  // Use margin (not flex gap) so half-width equals exactly one set.
  const loop = [...reviews, ...reviews];

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-bg to-transparent md:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-bg to-transparent md:w-20" />
      <div
        className={`flex w-max ${
          reverse ? "reviews-marquee-track-reverse" : "reviews-marquee-track"
        }`}
      >
        {loop.map((review, index) => (
          <ReviewCard
            key={`${review.id}-${index}`}
            review={review}
            className="mr-4 w-[min(85vw,22rem)] shrink-0 md:mr-5 md:w-[24rem]"
          />
        ))}
      </div>
    </div>
  );
}
