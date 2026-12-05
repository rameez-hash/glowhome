import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { shopIntentKeywords } from "@/lib/keywords";
import {
  getAllReviews,
  getProductReviews,
  globalReviews,
} from "@/lib/reviews";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { productCategories } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Client Reviews | Glow Home Lighting Karachi & Pakistan",
  description:
    "Read Glow Home client reviews from Karachi and across Pakistan - chandeliers, LED lights, track lighting, pendants and more from our DHA Phase 8 and Clifton showrooms.",
  path: "/reviews",
  keywords: [
    ...shopIntentKeywords,
    "Glow Home reviews",
    "Lighting shop Karachi reviews",
  ],
});

export default function ReviewsPage() {
  const all = getAllReviews();

  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="Stories from lit spaces"
        description="Clients across Karachi and Pakistan share how Glow Home lighting transformed their homes, offices and commercial projects."
      />

      <ReviewsSection
        reviews={globalReviews}
        eyebrow="Glow Home"
        title="Showroom & project feedback"
        description="Global reviews from customers who visited our lights shop in Karachi or worked with us nationwide."
        showLink={false}
        dualRow
      />

      {productCategories.map((category) => {
        const reviews = getProductReviews(category.slug);
        if (reviews.length === 0) return null;
        return (
          <ReviewsSection
            key={category.slug}
            reviews={reviews}
            eyebrow={category.title}
            title={category.title}
            description={`Feedback from clients who chose ${category.title.toLowerCase()} with Glow Home.`}
            showLink={false}
            dualRow={reviews.length >= 4}
            className="!pt-8 !pb-10 border-t border-line"
          />
        );
      })}

      <section className="border-t border-line bg-bg-soft py-14 md:py-16">
        <div className="container-site flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-sm leading-relaxed text-ink-muted md:text-base">
            {all.length}+ voices and counting. Ready to plan your lighting?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn">
              Book a consultation
            </Link>
            <Link href="/products" className="btn btn-ghost">
              Browse products
            </Link>
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbJsonLd([{ name: "Reviews", path: "/reviews" }])}
      />
    </>
  );
}
