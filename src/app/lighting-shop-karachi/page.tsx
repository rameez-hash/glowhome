import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { keywordsFor, shopIntentKeywords } from "@/lib/keywords";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const shopFaqs = [
  {
    question: "Where can I find a lights shop in Karachi?",
    answer: `Glow Home is a lights shop and lighting store in Karachi with showrooms in DHA Phase 8 and Clifton. Visit for chandeliers, LED lights, track lights, pendants and decorative lighting, or call ${siteConfig.phones[0]}.`,
  },
  {
    question: "Is Glow Home a lighting shop near DHA and Clifton?",
    answer:
      "Yes. Glow Home has a lighting showroom in DHA Phase 8 (Al Murtaza Commercial) and another in Block 9 Clifton (Parsa Classic). Both locations offer lighting consultation for homes and commercial projects.",
  },
  {
    question: "What can I buy at a lighting shop like Glow Home in Karachi?",
    answer:
      "You can explore chandeliers, pendant and hanging lights, ceiling lights, wall lights, LED downlights, spotlights, track and magnetic track lights, LED strips, floor lamps, table lamps and décor, plus guidance for smart lighting and projects across Pakistan.",
  },
] as const;

export const metadata: Metadata = pageMetadata({
  title: "Lights Shop Karachi | Lighting Shop DHA & Clifton | Glow Home",
  description:
    "Glow Home is a lights shop and lighting store in Karachi with showrooms in DHA Phase 8 and Clifton. Shop chandeliers, LED lights, track lights and decorative lighting, or book a consultation.",
  path: "/lighting-shop-karachi",
  keywords: [
    ...shopIntentKeywords,
    ...keywordsFor(
      "Lighting by City",
      "Lighting in Pakistan",
      "DHA & Clifton Local",
      "Buying Intent",
    ),
  ],
  image: "/media/glow-home-showroom-exterior-transparent.png",
});

export default function LightingShopKarachiPage() {
  return (
    <>
      <PageHero
        eyebrow="Karachi showrooms"
        title="Visit Glow Home in DHA & Clifton"
        description="Looking for a lights shop or lighting shop in Karachi? Glow Home is a premium lighting store in DHA Phase 8 and Clifton for chandeliers, LED lights, track lighting and décor."
      />

      <section className="section bg-bg">
        <div className="container-site max-w-3xl">
          <h2 className="display text-[clamp(1.75rem,3.5vw,2.5rem)]">
            DHA Phase 8 &amp; Clifton showrooms
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-muted">
            Glow Home is a branded outlet of FIAM Lighting Pakistan and a trusted
            lights shop Karachi clients visit for residential and commercial
            lighting. Whether you search for a lighting shop Karachi, lights store
            Karachi, or chandelier shop near DHA and Clifton, our team helps with
            product selection, sizing and installation planning.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Walk into our showrooms to see FIAM commercial lighting and MACY
            decorative indoor lighting, including modern chandeliers, pendant
            lights, LED ceiling lights, wall lights, downlights, magnetic track
            systems and LED strips.
          </p>

          <h2 className="mt-12 display text-[clamp(1.75rem,3.5vw,2.5rem)]">
            Why visit Glow Home
          </h2>
          <ul className="mt-5 space-y-3 text-base leading-relaxed text-ink-muted">
            <li>
              Two showrooms: DHA Phase 8 and Clifton  -  easy to visit for
              samples and consultation.
            </li>
            <li>
              Full range: from statement chandeliers to everyday LED downlights
              and track lights.
            </li>
            <li>
              Project support across Pakistan when you need lighting beyond
              Karachi.
            </li>
          </ul>

          <h2 className="mt-12 display text-[clamp(1.75rem,3.5vw,2.5rem)]">
            Visit or call
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
            {siteConfig.locations.map((place) => (
              <p key={place.label}>
                <span className="text-ink">{place.label}:</span> {place.address}.{" "}
                <a
                  href={place.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brass-soft underline-offset-4 hover:underline"
                >
                  Open in Google Maps
                </a>
              </p>
            ))}
            <p>
              Phone:{" "}
              <a href={`tel:${siteConfig.phoneRaw[0]}`} className="text-ink">
                {siteConfig.phones[0]}
              </a>
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="btn">
              Contact / directions
            </Link>
            <Link href="/products" className="btn btn-ghost">
              Browse products
            </Link>
            <Link href="/lighting-shop-pakistan" className="btn btn-ghost">
              Lighting shop Pakistan
            </Link>
          </div>

          <div className="mt-14 space-y-8">
            {shopFaqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-[family-name:var(--font-display)] text-xl text-ink">
                  {faq.question}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Lights Shop Karachi", path: "/lighting-shop-karachi" },
          ]),
          faqJsonLd(shopFaqs),
        ]}
      />
    </>
  );
}
