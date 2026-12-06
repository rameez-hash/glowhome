import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogGuides } from "@/components/blog/BlogGuides";
import { OrviboAutomation } from "@/components/sections/OrviboAutomation";
import { SmartLiving } from "@/components/sections/SmartLiving";
import { JsonLd } from "@/components/seo/JsonLd";
import { keywordsFor } from "@/lib/keywords";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Smart Home Automation in Pakistan | Glow Home",
  description:
    "Glow Home brings Orvibo smart home technology to Pakistan: lighting scenes, smart switches, curtain control and app-ready living. Consult in DHA Phase 8 and Clifton, Karachi.",
  path: "/automation",
  keywords: [
    ...keywordsFor("Smart Lighting"),
    "Smart Home Automation Pakistan",
    "Orvibo Pakistan",
    "Orvibo smart home",
    "Smart Lighting Control",
    "Smart Switches",
    "Lighting Scenes",
    "Smart Sensors",
  ],
  image: "/media/glow-home-automation-hero.jpg",
});

const features = [
  {
    title: "Lighting scenes",
    text: "Day, evening, and night atmospheres set once, then recalled with a tap or schedule.",
  },
  {
    title: "Smart switches",
    text: "Quiet wall controls and app-ready switches that replace clutter with refined command.",
  },
  {
    title: "Sensors & presence",
    text: "Motion and presence detection for comfort, safety, and energy-aware rooms.",
  },
  {
    title: "Whole-home control",
    text: "Lighting, climate cues, and security awareness planned as one living experience.",
  },
];

const previewSpaces = [
  {
    title: "Residences",
    text: "Villas and apartments with layered light and invisible automation.",
    image: "/media/glow-home-solution-luxury-residence.jpg",
  },
  {
    title: "Workspaces",
    text: "Offices tuned for focus, wellbeing, and efficient daily operation.",
    image: "/media/glow-home-solution-office-workspace.jpg",
  },
  {
    title: "Hospitality",
    text: "Showrooms, cafes, and hotels where atmosphere becomes part of the brand.",
    image: "/media/glow-home-solution-commercial-space.jpg",
  },
];

export default function AutomationPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-bg pt-[calc(var(--header-h)+3rem)] pb-16 md:pb-24">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_85%_15%,rgba(196,164,106,0.1),transparent_55%)]"
          aria-hidden
        />

        <div className="container-site relative grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 xl:gap-20">
          <div className="max-w-xl">
            <p className="eyebrow">Automation</p>

            <h1 className="mt-7 display text-[clamp(2.4rem,5.5vw,4.25rem)]">
              Intelligent living,{" "}
              <span className="text-brass-soft">effortless</span> control
            </h1>
            <p className="mt-6 text-base leading-relaxed text-ink-muted md:text-lg">
              Glow Home pairs premium lighting with Orvibo smart home systems
              for Karachi residences and projects across Pakistan - scenes,
              switches, sensors and calm control from one tap.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-dim md:text-base">
              Pair automation with Glow Home fixtures, or start with a
              consultation at our DHA Phase 8 or Clifton showrooms for projects
              nationwide.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/contact" className="btn">
                Book a consultation
              </Link>
              <Link href="/products" className="btn btn-ghost">
                Browse lighting
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-lg xl:max-w-xl">
            <div className="relative overflow-hidden border border-line bg-bg-elevated">
              <div className="relative aspect-[5/4] sm:aspect-[16/11]">
                <Image
                  src="/media/glow-home-automation-hero.jpg"
                  alt="Orvibo-style smart scene panel for Lights, Relax, Daylight and Shades in a luxury home"
                  fill
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover object-[62%_center]"
                  loading="eager"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <p className="text-[0.65rem] uppercase tracking-[0.18em] text-brass-soft">
                    Smart control
                  </p>
                  <p className="mt-2 max-w-sm font-[family-name:var(--font-display)] text-xl tracking-tight text-ink md:text-2xl">
                    Control that stays invisible until you need it
                  </p>
                </div>
              </div>
              <div className="geo-frame opacity-40" />
            </div>
          </div>
        </div>
      </section>

      <OrviboAutomation />

      <SmartLiving className="border-t border-line" />

      <section className="border-t border-line bg-bg-soft py-16 md:py-20">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow">Capabilities</p>
            <h2 className="mt-4 display text-[clamp(1.9rem,4vw,3rem)]">
              Automation shaped around light
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              Systems that make Glow Home lighting smarter, not louder -
              planned with the same design discipline as our fixtures and
              showrooms.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <article
                key={feature.title}
                className="border border-line bg-bg p-6"
              >
                <span className="text-[0.65rem] tracking-[0.2em] text-brass">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl tracking-tight">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {feature.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-bg py-16 md:py-20">
        <div className="container-site">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow">Built for spaces</p>
              <h2 className="mt-4 display text-[clamp(1.9rem,4vw,3rem)]">
                Homes, offices, and commercial interiors
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              Explore lighting collections and book a consultation to plan
              automation for your residence or commercial space.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {previewSpaces.map((space) => (
              <article
                key={space.title}
                className="group relative overflow-hidden border border-line bg-bg-elevated"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={space.image}
                    alt={space.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
                </div>
                <div className="relative -mt-16 px-6 pb-6 pt-2">
                  <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-tight text-brass-soft">
                    {space.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {space.text}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-line pt-10 sm:flex-row sm:flex-wrap">
            <Link href="/contact" className="btn">
              Talk to our team
            </Link>
            <Link href="/products" className="btn btn-ghost">
              Browse lighting
            </Link>
          </div>
        </div>
      </section>

      <BlogGuides
        title="Learn more about smart living"
        description="Read our guide to smart home automation in Pakistan and room-by-room lighting ideas."
      />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Automation", path: "/automation" },
        ])}
      />
    </>
  );
}
