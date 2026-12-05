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
          <ReviewCard
            key={`${review.id}-${index}`}
            review={review}
            className="w-[min(85vw,22rem)] shrink-0 md:w-[24rem]"
          />
        ))}
      </div>
    </div>
  );
}
