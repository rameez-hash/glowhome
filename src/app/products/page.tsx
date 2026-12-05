import type { Metadata } from "next";
import { BlogGuides } from "@/components/blog/BlogGuides";
import { PageHero } from "@/components/layout/PageHero";
import { Products } from "@/components/sections/Products";
import { JsonLd } from "@/components/seo/JsonLd";
import { coreCategoryStructure } from "@/lib/keywords";
import { breadcrumbJsonLd, pageMetadata, productListJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Lights Shop Products Pakistan | Chandeliers, LED & More | Glow Home",
  description:
    "Shop from Glow Home — a lighting shop Pakistan and lights shop Karachi for chandeliers, pendant lights, LED ceiling lights, track lights, strips, lamps and décor.",
  path: "/products",
  keywords: [
    ...coreCategoryStructure,
    "Lighting Fixtures",
    "Lights Shop Pakistan",
    "Lighting Shop Karachi",
    "Buy Lights Online Pakistan",
    "Online Lighting Store Pakistan",
    "LED Lights Price in Pakistan",
  ],
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Lighting categories for modern interiors"
        description="Explore curated product categories, from ceiling lights and pendants to chandeliers, track lighting, and LED strips."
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
