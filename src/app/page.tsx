import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Solutions } from "@/components/sections/Solutions";
import { FeatureSpotlight } from "@/components/sections/FeatureSpotlight";
import { Services } from "@/components/sections/Services";
import { SmartLiving } from "@/components/sections/SmartLiving";
import { Products } from "@/components/sections/Products";
import { Decor } from "@/components/sections/Decor";
import { Brands } from "@/components/sections/Brands";
import { Process } from "@/components/sections/Process";
import { Clients } from "@/components/sections/Clients";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { BlogGuides } from "@/components/blog/BlogGuides";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { BrandMarquee } from "@/components/ui/BrandMarquee";
import { JsonLd } from "@/components/seo/JsonLd";
import { globalReviews } from "@/lib/reviews";
import { faqJsonLd, productListJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute:
      "Glow Home | Lights Shop Karachi & Lighting Shop Pakistan | Chandeliers & LED",
  },
  description:
    "Glow Home is a lights shop in Karachi and lighting shop in Pakistan for chandeliers, LED lights, track lights and smart lighting. Showrooms in DHA Phase 8 and Clifton.",
  alternates: { canonical: "/" },
  keywords: [
    "Lights Shop Karachi",
    "Lighting Shop Karachi",
    "Lights Shop Pakistan",
    "Lighting Shop Pakistan",
    "Lighting Store Karachi",
    "Lighting Store Pakistan",
  ],
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <BrandMarquee />
      <Process />
      <FeatureSpotlight />
      <Solutions />
      <Services />
      <SmartLiving />
      <Products />
      <Decor />
      <Brands />
      <Clients />
      <ReviewsSection
        reviews={globalReviews}
        title="What clients say"
        description="Homeowners and project clients share their Glow Home lighting experience across Karachi and Pakistan."
        dualRow
      />
      <BlogGuides />
      <FAQ />
      <Contact showShowrooms={false} />
      <JsonLd data={[faqJsonLd(), productListJsonLd(), ...serviceJsonLd()]} />
    </>
  );
}
