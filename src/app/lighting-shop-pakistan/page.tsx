import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { keywordsFor, shopIntentKeywords, seoCities } from "@/lib/keywords";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const shopFaqs = [
  {
    question: "Where can I find a lighting shop in Pakistan?",
    answer: `Glow Home is a lighting shop and lighting store in Pakistan based in Karachi (DHA Phase 8 and Clifton), supporting clients in ${seoCities.slice(0, 5).join(", ")} and other cities with consultation, fixtures and project supply. Call ${siteConfig.phones[0]}.`,
  },
  {
    question: "Is Glow Home only a lights shop Karachi, or nationwide?",
    answer:
      "Glow Home showrooms are in Karachi, and the team supplies lighting projects across Pakistan  -  including Lahore, Islamabad and beyond  -  for homes, offices, retail and hospitality.",
  },
  {
    question: "What should I look for in a lights shop Pakistan buyers trust?",
    answer:
      "Look for clear product categories (chandeliers, LED, track, strips), showroom experience, brand partners such as FIAM and MACY, and a team that can advise on room size, finish and installation. Glow Home combines showroom shopping with project consultation.",
  },
] as const;

export const metadata: Metadata = pageMetadata({
  title: "Lights Shop Pakistan | Lighting Shop & Store | Glow Home",
  description:
    "Glow Home is a lights shop and lighting store in Pakistan for chandeliers, LED lights, track lights and decorative lighting. Karachi showrooms in DHA and Clifton, with project support nationwide.",
  path: "/lighting-shop-pakistan",
  keywords: [
    ...shopIntentKeywords,
    ...keywordsFor(
      "Lighting in Pakistan",
      "Lighting by City",
      "Buying Intent",
      "LED & Technical Lighting",
      "Commercial & Office Lighting",
    ),
  ],
  image: "/media/glow-home-showroom-exterior-transparent.png",
});

export default function LightingShopPakistanPage() {
  return (
    <>
      <PageHero
        eyebrow="Pakistan"
        title="Lighting for homes and projects nationwide"
        description="Searching for a lights shop Pakistan or lighting shop Pakistan? Glow Home is a premium lighting store serving Karachi showrooms and projects across the country."
      />

      <section className="section bg-bg">
        <div className="container-site max-w-3xl">
          <h2 className="display text-[clamp(1.75rem,3.5vw,2.5rem)]">
            From Karachi showrooms to nationwide projects
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-muted">
            Glow Home operates as a lighting shop Pakistan homeowners, designers
            and businesses use for decorative and architectural lighting. Our
            Karachi showrooms let you see products in person; our team also
            supports lighting selection and supply for projects in Lahore,
            Islamabad, Rawalpindi and other cities.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Categories include chandeliers, pendant lights, ceiling lights, wall
            lights, LED downlights, spotlights, track and magnetic track lights,
            LED strip lights, floor lamps, table lamps and décor  -  with FIAM for
            commercial lighting and MACY for decorative indoor lighting.
          </p>

          <h2 className="mt-12 display text-[clamp(1.75rem,3.5vw,2.5rem)]">
            How to buy from Glow Home
          </h2>
          <ol className="mt-5 list-decimal space-y-3 pl-5 text-base leading-relaxed text-ink-muted">
            <li>
              Visit a Karachi lights shop location (DHA Phase 8 or Clifton) or
              call for remote consultation.
            </li>
            <li>
              Share room type, ceiling height and style  -  we guide chandeliers,
              LED layouts or track systems.
            </li>
            <li>
              Confirm products and delivery or installation planning for your
              city in Pakistan.
            </li>
          </ol>

          <h2 className="mt-12 display text-[clamp(1.75rem,3.5vw,2.5rem)]">
            Explore next
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/products" className="btn">
              All products
            </Link>
            <Link href="/lighting-shop-karachi" className="btn btn-ghost">
              Lights shop Karachi
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Contact
            </Link>
            <Link href="/blog" className="btn btn-ghost">
              Lighting guides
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
            {
              name: "Lights Shop Pakistan",
              path: "/lighting-shop-pakistan",
            },
          ]),
          faqJsonLd(shopFaqs),
        ]}
      />
    </>
  );
}
