import type { Metadata } from "next";
import { BlogGuides } from "@/components/blog/BlogGuides";
import { PageHero } from "@/components/layout/PageHero";
import { Products } from "@/components/sections/Products";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  coreCategoryStructure,
  keywordsFor,
  shopIntentKeywords,
} from "@/lib/keywords";
import { breadcrumbJsonLd, pageMetadata, productListJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Lights Shop Products Pakistan | Chandeliers, LED & More | Glow Home",
  description:
    "Shop from Glow Home  -  a lighting shop Pakistan and lights shop Karachi for chandeliers, pendant lights, LED ceiling lights, track lights, strips, lamps and décor.",
  path: "/products",
  keywords: [
    ...shopIntentKeywords,
    ...coreCategoryStructure,
    ...keywordsFor("Buying Intent", "LED & Technical Lighting"),
  ],
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Lighting categories for modern interiors"
        description="Explore curated product categories, from ceiling lights and pendants to chandeliers, track lighting, and LED strips  -  available from our Karachi showrooms and for projects across Pakistan."
      />
      <Products />
      <BlogGuides
        title="Need help choosing lighting?"
        description="Read our home lighting ideas guide and smart home automation tips before you select fixtures."
      />
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Products", path: "/products" }]),
          productListJsonLd(),
        ]}
      />
    </>
  );
}
