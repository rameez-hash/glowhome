/**
 * Visible SEO content (H1, intro, FAQs)  -  keywords woven in naturally per category.
 */

export type CategoryFaq = { question: string; answer: string };

export type ProductCategoryContent = {
  intro: string;
  faqs: readonly CategoryFaq[];
};

export const productCategoryContent: Record<string, ProductCategoryContent> = {
  "ceiling-lights": {
    intro:
      "Looking for a ceiling light shop in Karachi or LED ceiling lights Pakistan-wide? Glow Home offers modern ceiling lights, false ceiling lights, flush mount and surface mounted lights for living rooms, bedrooms and offices. Visit our DHA Phase 8 or Clifton showroom, or inquire for projects across Pakistan.",
    faqs: [
      {
        question: "Where can I buy ceiling lights in Karachi?",
        answer:
          "Glow Home is a ceiling light shop in Karachi with showrooms in DHA Phase 8 and Clifton. Explore LED ceiling lights, modern ceiling lights and false ceiling lights in person, then order for your project across Pakistan.",
      },
      {
        question: "Do you sell LED ceiling lights and recessed ceiling lights in Pakistan?",
        answer:
          "Yes. We stock LED ceiling lights Pakistan customers use for homes and offices, including recessed ceiling lights, flush mount ceiling lights and surface mounted lights, with consultation on layout and dimming.",
      },
      {
        question: "Which ceiling lights suit living rooms and bedrooms?",
        answer:
          "Living room ceiling lights Pakistan homes often prefer ambient flush or panel options; bedrooms usually need softer LED ceiling lights. Our team helps match output, colour temperature and false ceiling depth.",
      },
      {
        question: "Can I buy ceiling lights online in Pakistan through Glow Home?",
        answer:
          "You can inquire to buy ceiling lights online Pakistan-wide via phone or our contact form. We confirm models from the Karachi showrooms and arrange project supply and guidance for your city.",
      },
    ],
  },
  "pendant-lights": {
    intro:
      "Glow Home is a pendant light shop in Karachi for modern pendant lights, hanging lights, kitchen pendant lights and glass pendant lights. Whether you need dining pendant lights Pakistan projects or kitchen island pendant lights, visit DHA Phase 8 or Clifton, or inquire nationwide.",
    faqs: [
      {
        question: "Where can I find a pendant light shop in Karachi?",
        answer:
          "Glow Home showrooms in DHA Phase 8 and Clifton display modern pendant lights Karachi homeowners and designers choose for islands, dining tables and feature zones, with LED pendant lights and decorative hanging lights.",
      },
      {
        question: "Do you offer designer and luxury pendant lights in Pakistan?",
        answer:
          "Yes. We offer designer pendant lights Pakistan interiors need, including luxury pendant lights, glass pendant lights and decorative hanging lights Pakistan clients use for dining and kitchen spaces.",
      },
      {
        question: "Can I buy pendant lights online in Pakistan?",
        answer:
          "Inquire to buy pendant lights online Pakistan-wide. Share ceiling height and island or table size; we recommend hanging ceiling lights and LED pendant lights from our Karachi range for delivery or project supply.",
      },
      {
        question: "What hanging lights work for kitchens?",
        answer:
          "Kitchen pendant lights Karachi and kitchen island pendant lights Pakistan projects usually need focused light without glare. We help pick height, finish and LED output for islands and dining tables.",
      },
    ],
  },
  "wall-lights": {
    intro:
      "Shop wall lights in Karachi and Pakistan at Glow Home: decorative wall lights, LED wall lights, wall sconces, indoor wall lights and outdoor wall lights. Ideal for bedrooms, hallways and façades  -  DHA Phase 8, Clifton, or nationwide consultation.",
    faqs: [
      {
        question: "Where is a wall light shop in Karachi?",
        answer:
          "Glow Home’s Karachi showrooms (DHA Phase 8 and Clifton) stock decorative wall lights Karachi projects need, plus LED wall lights, outdoor wall lights Karachi homes use for gates and elevations, and contemporary wall sconces.",
      },
      {
        question: "Do you sell outdoor wall lighting in Pakistan?",
        answer:
          "Yes. Outdoor wall lighting Pakistan and outdoor wall lamps Pakistan options include up-down wall lights suitable for façades. We also advise on indoor wall lights Pakistan bedrooms and hallways.",
      },
      {
        question: "Can I buy wall lights online in Pakistan?",
        answer:
          "Contact us to buy wall lights online Pakistan-wide. We match bedroom wall lights, luxury wall lights and LED wall lamps Pakistan interiors need, based on showroom samples in Karachi.",
      },
      {
        question: "Do you have wall sconces for bedrooms?",
        answer:
          "Yes. Wall sconces Pakistan clients often choose for bedside or corridor accent. Decorative wall lights Pakistan and modern wall lights Pakistan ranges are available for consultation in our lighting shop Karachi locations.",
      },
    ],
  },
  "ceiling-spotlights": {
    intro:
      "Ceiling spotlights Karachi and LED spotlights Pakistan for art, shelving and task zones. Glow Home offers adjustable spotlights, COB spots and spotlight track lighting Pakistan retail and home projects  -  see samples in DHA Phase 8 and Clifton.",
    faqs: [
      {
        question: "Where can I buy spotlights in Karachi?",
        answer:
          "Glow Home stocks spotlight Karachi options including ceiling spotlights Karachi designers use for displays and living spaces. Visit DHA Phase 8 or Clifton for adjustable COB and LED spotlights.",
      },
      {
        question: "Do you supply LED spotlights and adjustable spotlights in Pakistan?",
        answer:
          "Yes. LED spotlights Pakistan and adjustable spotlights Pakistan are available for homes, showrooms and retail, including spotlight track lighting Pakistan layouts with magnetic or track systems.",
      },
      {
        question: "Are ceiling spotlights good for galleries and shops?",
        answer:
          "Ceiling spotlights Pakistan retail and gallery spaces use aimable beams for merchandise and art. We help plan showroom lighting and retail lighting with the right beam angles.",
      },
    ],
  },
  "floor-lamps": {
    intro:
      "Floor lamps Karachi and Pakistan at Glow Home: modern floor lamps, luxury floor lamps, living room floor lamps and contemporary standing lamps. Visit our lights shop Karachi showrooms or inquire for delivery guidance nationwide.",
    faqs: [
      {
        question: "Where can I buy floor lamps in Karachi?",
        answer:
          "Glow Home showrooms in DHA Phase 8 and Clifton display floor lamps Karachi living rooms need  -  modern floor lamps Karachi lounges, arc and tripod styles, and luxury floor lamps for reading corners.",
      },
      {
        question: "Do you sell luxury and designer floor lamps in Pakistan?",
        answer:
          "Yes. Luxury floor lamps Pakistan and designer lamps Pakistan collections include contemporary floor lamps Pakistan homes use with sofas and TV lounges, plus living room floor lamps Pakistan projects.",
      },
      {
        question: "Are floor lamps available across Pakistan?",
        answer:
          "Floor lamps Pakistan clients outside Karachi can inquire for project supply. We confirm finishes from the Karachi lighting store and guide placement for living room floor lamps.",
      },
    ],
  },
  "table-lamps": {
    intro:
      "Table lamps Karachi and Pakistan: bedside lamps, decorative table lamps, modern table lamps and bedroom table lamps at Glow Home. See decorative lamps Karachi showrooms in DHA Phase 8 and Clifton.",
    faqs: [
      {
        question: "Where can I buy table lamps in Karachi?",
        answer:
          "Glow Home offers table lamps Karachi bedrooms and consoles need  -  bedside lamps Karachi, decorative lamps Karachi, and modern styles for desks and study areas.",
      },
      {
        question: "Do you sell bedside and decorative table lamps in Pakistan?",
        answer:
          "Yes. Bedside lamps Pakistan, decorative table lamps Pakistan, modern table lamps Pakistan and bedroom table lamps Pakistan are available with consultation from our Karachi lighting shop.",
      },
      {
        question: "Can I pair table lamps with lamp shades?",
        answer:
          "Yes. Decorative lamps and lamp shades can be matched in-showroom so bedside and console lighting feels soft, finished and coordinated with your interior.",
      },
    ],
  },
  chandeliers: {
    intro:
      "Chandelier shop and showroom Karachi: crystal chandeliers, modern chandeliers, luxury chandeliers and LED chandeliers for living and dining rooms. Glow Home also serves chandeliers Pakistan projects from DHA Phase 8 and Clifton  -  including designer and dining room chandeliers.",
    faqs: [
      {
        question: "Where can I find a chandelier shop in Karachi?",
        answer:
          "Glow Home is a chandelier shop Karachi clients visit in DHA Phase 8 and Clifton. Explore crystal chandelier Karachi options, modern chandeliers Karachi homes, luxury chandeliers Karachi villas and LED chandeliers for contemporary spaces.",
      },
      {
        question: "Do you sell crystal and luxury chandeliers in Pakistan?",
        answer:
          "Yes. Crystal chandeliers Pakistan, luxury chandeliers Pakistan, modern chandeliers Pakistan and designer chandeliers Pakistan are available, including dining room chandeliers Pakistan and living room chandeliers Pakistan with sizing advice.",
      },
      {
        question: "Can I buy a chandelier online in Pakistan?",
        answer:
          "You can inquire to buy chandelier online Pakistan or buy chandeliers online Pakistan after selecting from our Karachi chandelier showroom range. We confirm dimensions, finish and delivery for your city.",
      },
      {
        question: "Do you have chandeliers for DHA homes?",
        answer:
          "Yes. Chandeliers DHA Karachi residences often need scale for double-height foyers and dining halls. Visit our lighting showroom near DHA Phase 8 for crystal jhumar-style and modern statement pieces.",
      },
    ],
  },
  downlights: {
    intro:
      "LED downlights Karachi and Pakistan for false ceilings: recessed lights, COB downlights, anti glare downlights and commercial downlights. Glow Home helps with modern recessed lighting Pakistan homes and offices from our Karachi showrooms.",
    faqs: [
      {
        question: "Where can I buy LED downlights in Karachi?",
        answer:
          "Glow Home stocks LED downlights Karachi projects use for false ceilings, plus recessed lights Karachi offices and homes. See COB and trimless options in DHA Phase 8 and Clifton.",
      },
      {
        question: "What downlights do you offer in Pakistan?",
        answer:
          "LED downlights Pakistan, recessed LED lights Pakistan, COB downlights Pakistan, anti glare downlights Pakistan, deep recessed downlights Pakistan and commercial downlights Pakistan  -  with guidance on spacing and glare control.",
      },
      {
        question: "How much do downlights cost in Pakistan?",
        answer:
          "Downlights price in Pakistan varies by wattage, COB vs SMD, trimless vs trim, and brand. Visit the showroom or call for current LED downlights Pakistan options suited to your ceiling.",
      },
      {
        question: "Are recessed lights good for modern homes?",
        answer:
          "Modern recessed lighting Pakistan interiors keep ceilings clean. Recessed lights Karachi apartments and villas often combine downlights with strips or track for layered light.",
      },
    ],
  },
  "track-lighting": {
    intro:
      "Track lights Karachi and magnetic track lights Karachi for homes, shops and galleries. Glow Home supplies track lighting Pakistan, magnetic track lighting Pakistan, LED track lights and commercial track lighting for restaurants, hotels and offices.",
    faqs: [
      {
        question: "Where can I buy track lights in Karachi?",
        answer:
          "Glow Home is a track light shop Karachi designers use  -  track lighting Karachi, magnetic lights Karachi and magnetic track lights Karachi for living rooms, kitchens and retail. Visit DHA Phase 8 or Clifton.",
      },
      {
        question: "Do you sell magnetic track lighting in Pakistan?",
        answer:
          "Yes. Magnetic track lighting Pakistan, magnetic track lights Pakistan, magnetic lighting system Pakistan and architectural track lighting Pakistan are available for modern interiors and commercial spaces.",
      },
      {
        question: "Can I buy track lights online in Pakistan?",
        answer:
          "Inquire to buy track lights online Pakistan. We confirm LED track lights Pakistan, linear track lights Pakistan and modern track lighting Pakistan from showroom samples for your project city.",
      },
      {
        question: "Is track lighting suitable for shops and hotels?",
        answer:
          "Commercial track lighting Pakistan and spotlight track lighting Pakistan layouts work well for retail store lighting, showroom lighting, restaurant lighting and hotel lighting where aimable heads matter.",
      },
    ],
  },
  "lamp-shades": {
    intro:
      "Decorative lamp shades for table lamps and floor lamps at Glow Home Pakistan. Soften glare and refresh bedside or living room lamps  -  see options with our decorative lamps in Karachi showrooms.",
    faqs: [
      {
        question: "Where can I buy lamp shades in Karachi?",
        answer:
          "Glow Home Karachi showrooms help match lamp shades with table lamps and floor lamps so decorative lamps look finished and glare-free.",
      },
      {
        question: "Do lamp shades come in modern and classic styles?",
        answer:
          "Yes. Modern lights, classic and vintage-inspired shades are available to refresh existing lamp bases without replacing the whole fixture.",
      },
    ],
  },
  "led-strips": {
    intro:
      "LED strip lights Karachi and Pakistan: COB LED strip, RGB LED strip lights, LED profile lights and aluminium LED profile for coves and niches. Glow Home is an LED strip light shop Karachi clients trust for linear LED lighting and smart LED strip lights Pakistan projects.",
    faqs: [
      {
        question: "Where can I buy LED strip lights in Karachi?",
        answer:
          "Glow Home offers LED strip lights Karachi homes and villas use  -  LED strip light shop Karachi service for COB LED strip Karachi, RGB LED strip lights Karachi and LED profile lights Karachi in DHA Phase 8 and Clifton.",
      },
      {
        question: "What LED strip options do you have in Pakistan?",
        answer:
          "LED strip lights Pakistan, COB LED strip lights Pakistan, RGB LED strip lights Pakistan, LED profile lighting Pakistan, aluminium LED profile Pakistan, recessed LED profile Pakistan, linear LED lighting Pakistan, flexible LED strip Pakistan and smart LED strip lights Pakistan.",
      },
      {
        question: "What is the LED strip lights price in Pakistan?",
        answer:
          "LED strip lights price in Pakistan depends on COB vs SMD, RGB, IP rating and aluminium profile. Ask for current best LED lights and premium LED options with drivers from our Karachi lighting store.",
      },
      {
        question: "Do you sell LED lights and strips for DHA homes?",
        answer:
          "Yes. LED lights DHA Karachi projects often use cove strips with profiles. We also advise on buy LED lights online Pakistan inquiries linked to showroom-quality strip and profile systems.",
      },
    ],
  },
  decor: {
    intro:
      "Decorative lights DHA Karachi and fancy lights for living spaces at Glow Home. Buy decorative lights online Pakistan through consultation, or visit our premium lighting store Karachi for mirrors, accents and décor styled with light.",
    faqs: [
      {
        question: "Where can I buy decorative lights in Karachi?",
        answer:
          "Glow Home’s lighting showroom Karachi locations (DHA Phase 8 and Clifton) carry decorative lights DHA Karachi homes love  -  statement décor styled with ambient lighting.",
      },
      {
        question: "Can I buy decorative or modern lights online in Pakistan?",
        answer:
          "Yes. Inquire to buy decorative lights online Pakistan or buy modern lights online Pakistan after selecting pieces with our team; we support project supply beyond Karachi.",
      },
      {
        question: "Is Glow Home a premium lighting store for décor?",
        answer:
          "Glow Home is a premium lighting store Karachi and luxury lighting showroom Karachi clients visit for décor and lighting together  -  fancy lights, mirrors and accents that finish a room.",
      },
    ],
  },
};

export function getProductCategoryContent(slug: string) {
  return productCategoryContent[slug];
}
