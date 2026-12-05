export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

const articles: Record<string, readonly ArticleBlock[]> = {
  "best-led-lights-for-homes-in-pakistan": [
    {
      type: "p",
      text: "The best LED lights for homes in Pakistan are the ones that stay comfortable at night, not the ones that look brightest in a shop. Most houses in Karachi, Lahore and Islamabad need warm white light for living and sleeping, and a cleaner, slightly brighter light only where people cook, read or work.",
    },
    {
      type: "p",
      text: "At [[Glow Home|/]], we shortlist LED fixtures the same way: room first, then colour temperature, then the fitting that suits the ceiling. A good home plan usually mixes [[ceiling lights|/products/ceiling-lights]], [[downlights|/products/downlights]], [[LED strips|/products/led-strips]] and a few decorative pieces.",
    },
    {
      type: "h2",
      text: "What to look for in home LED lighting",
    },
    {
      type: "ul",
      items: [
        "Warm white, around 2700K to 3000K, for bedrooms, lounges and dining.",
        "Neutral white, around 4000K, only for kitchens, studies and utility areas if you want a crisper look.",
        "A diffused face or deep recess so you do not see a harsh LED dot.",
        "Dimming, even on one circuit, so evening light can drop without changing the whole room.",
        "A driver and fitting you can service, not a sealed unit that has to be thrown away.",
      ],
    },
    {
      type: "h2",
      text: "Best LED types room by room",
    },
    {
      type: "h3",
      text: "Living rooms",
    },
    {
      type: "p",
      text: "Use a soft ceiling layer, then add a chandelier, wall lights or a floor lamp. Recessed LEDs alone make a lounge feel like an office. Keep the ceiling lights dimmable and let the decorative fitting carry the character.",
    },
    {
      type: "h3",
      text: "Bedrooms",
    },
    {
      type: "p",
      text: "One even ceiling light plus bedside lamps is enough for most rooms. Avoid cool white over the bed. If the ceiling is a false ceiling, a hidden cove strip gives a softer night glow than a bright centre fitting.",
    },
    {
      type: "h3",
      text: "Kitchens",
    },
    {
      type: "p",
      text: "Light the counter, not only the middle of the room. Pendants over an island and a strip under wall cabinets do more useful work than a single ceiling light.",
    },
    {
      type: "h2",
      text: "Buying LED lights in Pakistan",
    },
    {
      type: "p",
      text: "Compare fittings in person when you can. Photos hide glare. Glow Home showrooms in DHA Phase 8 and Clifton, Karachi, are set up so you can see warm and brighter LEDs side by side before you order for a house in Karachi or another city.",
    },
    {
      type: "p",
      text: "If you want a wider product overview, also read our guide to the [[best LED lights in Pakistan|/blog/best-led-lights-in-pakistan]].",
    },
  ],
  "how-to-choose-lighting-for-your-home": [
    {
      type: "p",
      text: "Choosing lighting for your home is easier if you decide the job of each room before you fall for a fixture. A beautiful pendant in the wrong place still leaves the kitchen dark and the bedroom harsh.",
    },
    {
      type: "p",
      text: "Start with three layers. Ambient light fills the room. Task light sits where you cook, read or dress. Accent light picks out a wall, niche or piece of furniture. Most Pakistani homes only plan the first layer, then wonder why the room feels flat.",
    },
    {
      type: "h2",
      text: "A simple order that works",
    },
    {
      type: "ul",
      items: [
        "Note ceiling height and whether the ceiling is solid or false.",
        "Mark where people sit, cook, sleep and walk.",
        "Pick a colour temperature and keep it consistent in connected rooms.",
        "Choose the statement piece after the practical lights are placed.",
        "Leave switching in groups so you are not forced to turn everything on.",
      ],
    },
    {
      type: "h2",
      text: "Match the light to the room",
    },
    {
      type: "p",
      text: "Living rooms want a mix of ceiling light and something lower, such as a [[floor lamp|/products/floor-lamps]] or [[wall lights|/products/wall-lights]]. Bedrooms want warm light and a lamp you can reach from the bed. Kitchens want light on the worktop. Dining rooms can take a lower [[pendant|/products/pendant-lights]] or chandelier because the table is the focus.",
    },
    {
      type: "p",
      text: "Corridors and stairs should be even and not too bright. A line of small lights or a discreet [[track|/products/track-lighting]] is kinder than one glaring fitting.",
    },
    {
      type: "h2",
      text: "Finishes, scale and control",
    },
    {
      type: "p",
      text: "Repeat one metal finish through a floor if the rooms open into each other. Brass, black and champagne gold all work in current Pakistani interiors. Do not mix all three in one view.",
    },
    {
      type: "p",
      text: "Scale matters as much as style. A small flush light disappears in a 20-foot lounge. A huge chandelier crowds an apartment dining corner. If you are unsure, bring a floor plan to Glow Home. For a room-by-room walkthrough, see [[how to choose lighting for every room|/blog/how-to-choose-perfect-home-lighting]].",
    },
  ],
  "best-lights-for-living-room": [
    {
      type: "p",
      text: "The best lights for a living room are rarely a single product. Guests, television, reading and late tea all want a different level of light. Plan a ceiling layer you can dim, then add one feature and one lower light near the seating.",
    },
    {
      type: "h2",
      text: "A ceiling layer that stays quiet",
    },
    {
      type: "p",
      text: "Recessed [[downlights|/products/downlights]] or a wide [[ceiling light|/products/ceiling-lights]] should wash the room evenly. Space them so the sofa is not sitting under a hard beam. Warm white, about 3000K, keeps skin tones and wood looking natural.",
    },
    {
      type: "h2",
      text: "One feature the room is remembered for",
    },
    {
      type: "p",
      text: "That might be a [[chandelier|/products/chandeliers]] over the coffee table, a row of [[pendants|/products/pendant-lights]], or a [[magnetic track|/products/track-lighting]] if the ceiling is low and you want to aim light at art. Pick one feature. Two competing centrepieces make the ceiling busy.",
    },
    {
      type: "h2",
      text: "Light at sitting height",
    },
    {
      type: "p",
      text: "A [[floor lamp|/products/floor-lamps]] in a corner and a pair of [[wall lights|/products/wall-lights]] beside the sofa do more for comfort than extra ceiling spots. This is the light people actually live in after 8pm.",
    },
    {
      type: "h2",
      text: "Layouts we see often in Karachi homes",
    },
    {
      type: "ul",
      items: [
        "DHA and Clifton lounges with higher ceilings: a chandelier plus a dimmed downlight grid.",
        "Apartments on Shahrah-e-Faisal or near 3 Talwar: magnetic track or slim pendants, because the ceiling cannot take a deep fitting.",
        "Open lounge and dining: one family of finishes, with the brighter light reserved for the dining table.",
      ],
    },
    {
      type: "p",
      text: "If the chandelier is the feature, read [[how to choose the right chandelier size|/blog/how-to-choose-right-chandelier-size]] before you order.",
    },
  ],
  "best-bedroom-lighting-ideas": [
    {
      type: "p",
      text: "The best bedroom lighting ideas keep the room dimmable and warm. You need enough light to get dressed, and little enough light to fall asleep without a spotlight in your eyes.",
    },
    {
      type: "h2",
      text: "Ceiling light, but not the only light",
    },
    {
      type: "p",
      text: "A flush or semi-flush [[ceiling light|/products/ceiling-lights]] is the right ambient layer for most bedrooms. If you have a false ceiling, use fewer downlights than you would in a lounge, and keep them away from the pillow line.",
    },
    {
      type: "h2",
      text: "Bedside light you can switch without sitting up",
    },
    {
      type: "p",
      text: "[[Table lamps|/products/table-lamps]] are the easiest option when the side tables are deep enough. [[Wall sconces|/products/wall-lights]] are better when the tables are small or you want both sides to match. Put the shade at about eye level when you are sitting up.",
    },
    {
      type: "h2",
      text: "A soft second layer",
    },
    {
      type: "p",
      text: "An LED cove above the bed or along the curtain pelmet gives a night light that does not feel like a leftover bulb. Use a warm strip in a profile so you see a line of light, not a row of dots. See [[LED strip ideas|/blog/led-strip-lighting-ideas-for-homes]] for where strips work and where they look unfinished.",
    },
    {
      type: "h2",
      text: "What to skip",
    },
    {
      type: "ul",
      items: [
        "Cool white LEDs over the bed.",
        "A chandelier so low that it crowds a normal 9 or 10 foot ceiling.",
        "One switch that turns the ceiling, cove and bedside lights on together.",
        "Mirrors with no light beside them in a dressing corner.",
      ],
    },
    {
      type: "p",
      text: "Wardrobes are the exception: a small internal strip, switched with the door, is more useful than a brighter ceiling.",
    },
  ],
  "modern-kitchen-lighting-ideas": [
    {
      type: "p",
      text: "Modern kitchen lighting ideas start on the counter. If the light is only in the centre of the ceiling, you will work in your own shadow. Plan the worktop first, then the island, then the general room.",
    },
    {
      type: "h2",
      text: "Pendants over the island",
    },
    {
      type: "p",
      text: "Two or three [[pendant lights|/products/pendant-lights]] in a row suit a long island. One larger pendant suits a compact island or a breakfast table. Hang them high enough to see across the island, usually around 75 to 90 cm above the counter, and adjust if the ceiling is taller.",
    },
    {
      type: "h2",
      text: "Light on the counter",
    },
    {
      type: "p",
      text: "A concealed [[LED strip|/products/led-strips]] under the wall cabinets is the most useful kitchen light in a Pakistani home. It stays out of the way of steam and makes the backsplash look finished. Pair it with ceiling spots aimed at the hob and sink, not at the middle of the floor.",
    },
    {
      type: "h2",
      text: "Open kitchens",
    },
    {
      type: "p",
      text: "When the kitchen opens to the lounge, keep the same metal finish and a close colour temperature. The kitchen can be a little brighter, but it should still dim down when you eat. [[Magnetic track lighting|/products/track-lighting]] is a clean way to do this on a low ceiling: spots for the counter, a pendant module over the island.",
    },
    {
      type: "h2",
      text: "Finishes that stay practical",
    },
    {
      type: "p",
      text: "Glass, metal and sealed shades handle kitchen air better than open fabric. If you want a softer dining feel inside the kitchen, save the fabric shade for a separate dining pendant away from the hob.",
    },
  ],
  "best-chandeliers-for-living-rooms": [
    {
      type: "p",
      text: "The best chandeliers for living rooms are the ones that fit the ceiling and the seating, not the biggest crystal piece in the showroom. In a Karachi house that might be a wide modern LED chandelier. In a formal DHA lounge it might still be crystal. The test is the same: does the room stay balanced when the light is on?",
    },
    {
      type: "h2",
      text: "Size before style",
    },
    {
      type: "p",
      text: "Add the length and width of the room in feet, and use that total in inches as a starting diameter. A 16 by 20 foot lounge points toward a chandelier around 36 inches wide. Then check ceiling height. Under about 10 feet, choose a shallow or semi-flush chandelier. Taller ceilings can take a dropped crystal or branch design.",
    },
    {
      type: "p",
      text: "Our [[chandelier size guide|/blog/how-to-choose-right-chandelier-size]] walks through diameter and hanging height in more detail.",
    },
    {
      type: "h2",
      text: "Crystal, metal, or a modern LED ring",
    },
    {
      type: "ul",
      items: [
        "Crystal suits formal seating, dining-in-the-lounge layouts, and rooms with curtains and upholstered furniture.",
        "Black, brass or champagne metal suits apartments and newer villas where the furniture is low and simple.",
        "An LED chandelier is the right call when you want the feature and the ambient light in one fitting.",
      ],
    },
    {
      type: "h2",
      text: "Where it should hang",
    },
    {
      type: "p",
      text: "Centre it on the seating group or the rug, not always on the geometric middle of the ceiling if the sofa is offset. Keep the bottom at least 7 feet above the floor in a walkway. If it hangs over a table inside the lounge, it can come lower, the way a dining chandelier would.",
    },
    {
      type: "p",
      text: "See the [[chandelier collection|/products/chandeliers]] at Glow Home in person. Scale is hard to judge from a phone photo, and the showroom ceilings make the drop obvious.",
    },
  ],
  "how-to-choose-ceiling-lights": [
    {
      type: "p",
      text: "Choosing ceiling lights is mostly a ceiling question. A solid slab, a shallow false ceiling and a deep false ceiling each take a different fitting. Buy the look second.",
    },
    {
      type: "h2",
      text: "Flush, semi-flush, or recessed",
    },
    {
      type: "p",
      text: "Flush [[ceiling lights|/products/ceiling-lights]] sit close to the slab and suit bedrooms, corridors and apartments. Semi-flush lights give a little more presence in a living room without dropping into the walking line. Recessed [[downlights|/products/downlights]] need a false ceiling deep enough for the body of the fitting and the driver.",
    },
    {
      type: "h2",
      text: "How many, and how bright",
    },
    {
      type: "p",
      text: "One well-sized ceiling light is enough for a normal bedroom. A living room usually needs either one larger fitting plus lamps, or a planned grid of downlights. Do not fill every ceiling tile with a light. Empty ceiling is part of the design.",
    },
    {
      type: "p",
      text: "Ask for the beam, not only the wattage. A wide beam covers a bedroom. A narrow beam is for a picture or a kitchen counter. For the technical difference in the LED itself, see [[COB and SMD|/blog/difference-between-cob-and-smd-led-lights]].",
    },
    {
      type: "h2",
      text: "Colour and glare",
    },
    {
      type: "p",
      text: "Stay with 2700K to 3000K in rooms where people relax. If the fitting has a raw LED visible from the sofa, it will annoy you every evening. Look for a frosted cover, a baffle, or a deeper recess.",
    },
    {
      type: "h2",
      text: "Before you install",
    },
    {
      type: "ul",
      items: [
        "Confirm the cut-out size if the ceiling is already made.",
        "Keep drivers reachable, especially above a false ceiling.",
        "Put ceiling lights on a separate switch from strips and lamps.",
        "Match the finish to fans, curtain rods or the chandelier in the same view.",
      ],
    },
  ],
  "led-strip-lighting-ideas-for-homes": [
    {
      type: "p",
      text: "LED strip lighting ideas for homes only look expensive when the strip is hidden. A bare tape on a ceiling edge shows every diode and collects dust. Put the strip in an aluminium profile, choose the right density, and use it as a line of light.",
    },
    {
      type: "h2",
      text: "Places that work",
    },
    {
      type: "ul",
      items: [
        "A ceiling cove in the living room, washing light up so the ceiling feels higher.",
        "Above curtains or a headboard in the bedroom.",
        "Inside wardrobes, switched separately.",
        "Under kitchen cabinets, aimed at the counter.",
        "Along a stair stringer, with a profile that hides the dots from the step above.",
        "In a TV wall niche, at a low level so the screen is not fighting a bright line.",
      ],
    },
    {
      type: "h2",
      text: "COB strips for visible lines",
    },
    {
      type: "p",
      text: "If you can see the light directly, use a [[COB LED strip|/products/led-strips]]. The chips sit close together, so the line looks continuous. Standard SMD strips are fine inside a wardrobe or behind a pelmet where a cover diffuses them. The [[COB and SMD difference|/blog/difference-between-cob-and-smd-led-lights]] is worth reading before you buy metres of tape.",
    },
    {
      type: "h2",
      text: "What makes a strip installation fail",
    },
    {
      type: "p",
      text: "The usual problems are an undersized driver, no aluminium channel to pull heat away, and a cool colour next to warm downlights. Keep home strips around 2700K to 3000K unless the kitchen counter needs to look cleaner. Cut only on the marked line, and do not power a long run from one tail if the far end is going to fade.",
    },
    {
      type: "p",
      text: "Glow Home can match profile, driver and strip for a cove or wardrobe so the line stays even.",
    },
  ],
  "magnetic-track-lighting-guide": [
    {
      type: "p",
      text: "Magnetic track lighting is a low-profile track that holds spot and pendant modules with magnets. You can slide a light, add one, or take one off without opening the ceiling again. That is why it suits apartments and renovations where the furniture plan may still change.",
    },
    {
      type: "h2",
      text: "How it is built",
    },
    {
      type: "p",
      text: "The track is a slim metal housing, surface-mounted or recessed into a false ceiling. Modules click into the track and take power from it. Spots aim at art, a counter or a sofa. Linear modules wash a wall. Small pendant modules can hang over a dining table or a kitchen island from the same line.",
    },
    {
      type: "h2",
      text: "Where to run the track",
    },
    {
      type: "ul",
      items: [
        "Across a living room, parallel to the sofa, so spots can light art and the seating.",
        "Along a kitchen, with spots on the counter and pendants on the island.",
        "Down a corridor or gallery wall.",
        "In a studio or dressing room where you want to move light later.",
      ],
    },
    {
      type: "p",
      text: "Do not run a track only because it is fashionable. If the room needs one soft ceiling light and a lamp, a track will look technical. Use it when you actually need to aim light.",
    },
    {
      type: "h2",
      text: "Planning notes",
    },
    {
      type: "p",
      text: "Decide recessed or surface before the false ceiling closes. Recessed track looks quieter. Surface track is the right choice on a solid slab. Keep the driver location agreed with the electrician. Match the module finish to the other metal in the room.",
    },
    {
      type: "p",
      text: "Glow Home's [[track lighting|/products/track-lighting]] collection includes magnetic systems for homes. Bring the ceiling plan if you want the track length marked before installation.",
    },
  ],
  "difference-between-cob-and-smd-led-lights": [
    {
      type: "p",
      text: "The difference between COB and SMD LED lights is how the chips are packaged. SMD places separate diodes on a board. COB packs many chips into one dense light source. On a ceiling, that changes glare, the look of a strip, and how smooth the beam feels.",
    },
    {
      type: "h2",
      text: "SMD in plain language",
    },
    {
      type: "p",
      text: "SMD LEDs are the separate points you sometimes see on a cheap strip or behind a thin panel. They are efficient, widely available, and fine when a diffuser sits in front of them. Used bare, they can look dotted and a little harsh.",
    },
    {
      type: "h2",
      text: "COB in plain language",
    },
    {
      type: "p",
      text: "COB, or chip on board, behaves more like one lamp than a row of lamps. In a [[downlight|/products/downlights]] the beam is often cleaner and easier to shield. In a [[strip|/products/led-strips]] the line looks continuous, which is what you want in a visible cove.",
    },
    {
      type: "h2",
      text: "Which one for a home",
    },
    {
      type: "ul",
      items: [
        "Living room downlights you look up into: COB is usually the calmer choice.",
        "A bedroom cove or a shelf you can see: COB strip.",
        "Inside a wardrobe or above a curtain, hidden from view: SMD is often enough.",
        "Kitchen task light: either works if the beam is aimed at the counter and the colour matches the rest of the house.",
      ],
    },
    {
      type: "h2",
      text: "What the label does not tell you",
    },
    {
      type: "p",
      text: "COB is not automatically better. A poor COB fitting with the wrong reflector still glares. Check colour temperature, dimming and the depth of the fitting. Two 3000K lights from different batches can also look different, so buy the ceiling lights for one room together.",
    },
    {
      type: "p",
      text: "If you are planning the wider house, start with [[best LED lights for homes in Pakistan|/blog/best-led-lights-for-homes-in-pakistan]] and then choose COB or SMD for each location. Glow Home can show both in DHA Phase 8 and Clifton.",
    },
  ],
};

export function getBlogArticle(slug: string) {
  return articles[slug];
}
