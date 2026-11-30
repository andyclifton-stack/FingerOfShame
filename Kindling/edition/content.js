/* Kindling — the edition's structure.
   A spread either references an essay from the Illustrated Field Edition by `ref`
   (chapterId-index) and adds to it, or is written in full here.
   Right-hand pages carry practical cards: method, rule (rule of thumb), caution, connection. */
window.EDITION = (() => {
  const wiki = t => ({ title: "Wikipedia · " + t.replace(/_/g, " ").replace(/%27/g, "’"), url: "https://en.wikipedia.org/wiki/" + t });

  return {
    title: "Kindling",
    subtitle: "An Illustrated Field Guide to the Skills That Sustain a Community",
    parts: [
      /* ───────────────────────── PART I ───────────────────────── */
      {
        id: "needs", numeral: "I", word: "One", title: "First Needs", colour: "#3f6b66",
        plate: "archive:carpentry",
        intro: "A water pail, a bar of soap and a sound roof carry a household through its ordinary days. When supplies fail, the same objects show how much care those routines require. These chapters follow water from its source, trace how people learned to interrupt disease, and look inside the hearth and the shelter built around it.",
        chapters: [
          {
            id: "safewater", title: "Safe Water", leadsTo: ["health"], spreads: [
              {
                id: "safewater-0",
                title: "Choosing a Source",
                subtitle: "What a hillside can and cannot tell you",
                paragraphs: [
                  "A roof can collect bird droppings as readily as rain. Floodwater can carry sewage into a well, and a clear stream can carry germs from animals farther upstream. Walking the catchment reveals ways contamination could travel. It takes an appropriate test to discover what actually reached the water.",
                  "During a supply disruption, check any notice from the water supplier or health authority. Use sealed bottled water or the drinking water they provide. Suspected fuel, toxic chemicals or radioactive material call for a different safe supply. Boiling cannot make that water drinkable."
                ],
                noteTitle: "A Well After Flooding",
                note: "Use another drinking supply while the well is inspected, treated as needed and tested.",
                plates: ["study:sw-0"],
                connection: "Without fuel, sunlight can reduce germs in clear water. Let sediment settle or strain it out. Fill clean, clear plastic drinks bottles (up to 2 litres), lay them sideways in direct sun for 6 hours in sunny weather or 2 consecutive days if cloudy. Use another source for chemical contamination.",
                see: ["safewater-1", "health-1"],
                sources: [
                  {"title":"CDC · Making water safe in an emergency","url":"https://www.cdc.gov/water-emergency/about/"},
                  {"title":"CDC · Drinking water advisories","url":"https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html"},
                  { title: "CDC · Solar disinfection for travellers", url: "https://wwwnc.cdc.gov/travel/page/water-disinfection/" },
                  {"title":"CDC · Collecting rainwater","url":"https://www.cdc.gov/drinking-water/about/collecting-rainwater-and-your-health-an-overview.html"},
                  {"title":"CDC · Treating well water","url":"https://www.cdc.gov/drinking-water/safety/guidelines-for-treating-well-water.html"}
                ]
              },
              {
                id: "safewater-1",
                title: "Boiling Water",
                subtitle: "Emergency treatment when the hazard is germs",
                paragraphs: [
                  "When authorities issue a boil-water notice, use bottled water if available. If germs are the concern and a safe supply is unavailable, let cloudy water settle and draw off the clearer part, or strain it through a clean cloth. Bring the clear water to a full rolling boil and time it from the moment large bubbles break continuously across the surface.",
                  "CDC emergency guidance gives one minute at a rolling boil, extended to three minutes above 6,500 feet (about 1,980 metres). Follow the local notice. Cool the water safely, then store it in a clean, sanitised container with a tight cover. Pour from the container to avoid dipping hands or cups into it."
                ],
                noteTitle: "Read the Notice",
                note: "A do-not-drink or do-not-use notice can mean chemical contamination. Follow its directions and use an alternative drinking supply.",
                plates: ["study:sw-1"],
                rule: {"value":"1 minute","text":"For a germ-related boil notice, start timing at a rolling boil. Above 6,500 ft, use 3 minutes."},
                sources: [
                  {"title":"CDC · Making water safe in an emergency","url":"https://www.cdc.gov/water-emergency/about/"},
                  {"title":"CDC · Drinking water advisories","url":"https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html"}
                ]
              },
              {
                id: "safewater-2",
                title: "The Slow Sand Filter",
                subtitle: "A cross-section through a waterworks",
                paragraphs: [
                  "In a slow sand treatment plant, water settles above a bed of fine sand. As it seeps down, suspended material is caught in the bed. A living layer develops near the surface. Its German name, schmutzdecke, describes the thin skin that plays such an important part in removing microorganisms.",
                  "The outlet from the bed leads onward through the works. Operators measure flow and turbidity, monitor the filter after maintenance and manage disinfection as part of a treatment system. Clear water issuing from a barrel gives none of those assurances. A homemade sand filter cannot certify drinking water."
                ],
                noteTitle: "Reading the Plate",
                note: "The outlet shows the end of filtration. Water can still require disinfection and checks before supply.",
                plates: ["study:sw-2"],
                see: ["safewater-1"],
                sources: [
                  {"title":"US EPA · Slow sand filtration in treatment plants","url":"https://www.epa.gov/system/files/documents/2024-04/water-quality-goals-and-slow-sand-filtration.pdf"},
                  {"title":"CDC · Making water safe in an emergency","url":"https://www.cdc.gov/water-emergency/about/"}
                ]
              }
            ]
          },
          {
            id: "health", title: "Keeping Well", leadsTo: ["hearth"], spreads: [
              {
                id: "health-0",
                title: "Wash Your Hands",
                subtitle: "A doctor who counted deaths",
                paragraphs: [
                  "In the 1840s Ignaz Semmelweis compared deaths in two maternity clinics in Vienna. Doctors and students in one clinic also worked in the dissection room. After he introduced hand cleansing with chlorinated lime in 1847, deaths there fell. The substance belongs to the history of the hospital.",
                  "At home, ordinary soap and clean running water serve a different setting. Wet hands, lather the backs, palms, spaces between fingers and under nails, then scrub for at least twenty seconds. Rinse and dry with a clean towel or air. Where there is no tap, a foot pedal can tip a jug while both hands are being washed."
                ],
                noteTitle: "When to Wash",
                note: "Wash after using the toilet or changing a nappy and before preparing food or eating.",
                plates: ["study:health-0"],
                method: { title: "Set up a tippy tap", steps: [
                  "Rest a crossbar on two firm uprights. Hang a clean handled jug so it can pivot. Pierce small outlet holes near the top.",
                  "Tie a cord from the neck to a foot stick. Press to pour, release to stop. Hang soap within reach.",
                  "Fill with clean water and put gravel below the stream to drain the washing place."
                ] },
                see: ["hearth-1"],
                sources: [
                  { title: "UNICEF · Build a tippy tap", url: "https://www.unicef.org/southafrica/media/7361/file/ZAF-how-to-stay-healthy-safe-after-flood-2022-EN.pdf" },
                  {"title":"WHO · Semmelweis and the Vienna maternity clinics","url":"https://iris.who.int/bitstream/handle/10665/329865/whoseajphv1n4p477.pdf?sequence=1"},
                  {"title":"CDC · About handwashing","url":"https://www.cdc.gov/clean-hands/about/"},
                  {"title":"CDC · Personal hygiene during an emergency","url":"https://www.cdc.gov/water-emergency/safety/guidelines-for-personal-hygiene-during-an-emergency.html"}
                ]
              },
              {
                id: "health-1",
                title: "The Pump on Broad Street",
                subtitle: "Following a shared water supply",
                paragraphs: [
                  "In the London cholera outbreak of 1854, John Snow asked bereaved households where they obtained their water. He also looked for exceptions. A household farther from Broad Street might still prefer its pump. A nearby institution might draw from a different well. Those details gave the map its meaning.",
                  "A modern sanitation survey asks how waste can reach hands, food or drinking water. Groundwater flow, fractures in rock, floods and the seasonal high water table all affect siting. During an emergency use the designated toilet arrangements. A water or sanitation professional should assess new sites against local requirements."
                ],
                noteTitle: "A Useful Clue",
                note: "Ask where people actually filled their buckets. The nearest pump on a map may not be the one a family used.",
                plates: ["study:health-1"],
                method: { title: "If the toilet cannot be used", steps: [
                  "Set out a sturdy, watertight bucket with a close-fitting lid. Line it with a strong bag if available.",
                  "Cover waste with dry sawdust or shredded paper. Replace the lid after every use and wash hands with soap and water.",
                  "Contain the waste in a larger lidded bin for local collection or disposal instructions. Keep it away from water supplies."
                ] },
                see: ["safewater-0","health-0"],
                sources: [
                  {title:"New Zealand National Emergency Management Agency · Emergency toilets",url:"https://www.civildefence.govt.nz/guidance-training/consistent-messages/readiness/have-emergency-supplies"},
                  {"title":"John Snow · Broad Street investigation, 1855, via UCLA","url":"https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_d.html"},
                  {"title":"WHO · On-site sanitation and groundwater","url":"https://www.who.int/docs/default-source/wash-documents/sanitation/sanitation-system-fact-sheets/fact-sheet-1---dry-or-flush-toilet-with-onsite-disposal.pdf"}
                ]
              },
              {
                id: "health-2",
                title: "Oral Rehydration",
                subtitle: "Replacing water and salts lost in diarrhoea",
                paragraphs: [
                  "Diarrhoea can carry water and salts out of the body much faster than ordinary drinking replaces them. An oral rehydration solution provides glucose and electrolytes in measured proportions. A sachet supplies the ingredients in a measured dose. The amount of water varies between products.",
                  "Empty the whole sachet into exactly the quantity of safe water specified. Add nothing else. Offer small, frequent sips to someone awake and able to swallow. Continue breastfeeding. Follow the product’s storage and discard instructions. A person with severe dehydration may need urgent treatment with fluids given into a vein."
                ],
                noteTitle: "Get Help",
                note: "Seek urgent care for blood in the stool, inability to keep fluid down or signs of dehydration in a young child. Confusion or difficulty waking is an emergency.",
                plates: ["study:health-2"],
                method: { title: "If sachets are unavailable", steps: [
                  "For suspected cholera, WHO gives a household drink while seeking urgent care. Measure 1 litre of safe drinking water.",
                  "Stir in 6 level measuring teaspoons of sugar and half a level measuring teaspoon of salt. Measure accurately.",
                  "Offer frequent small sips if the person is alert and can swallow. Seek care promptly. Continue breastfeeding."
                ] },
                see: ["safewater-0"],
                sources: [
                  {"title":"World Health Organization · Cholera outbreaks and rehydration","url":"https://www.who.int/news-room/questions-and-answers/item/cholera-outbreaks"},
                  {title:"WHO · Household rehydration measurements, Annex 12",url:"https://iris.who.int/bitstream/handle/10665/43252/924159330X.pdf?sequence=1"},
                  {"title":"Dioralyte Relief · UK product instructions for a 200 ml sachet","url":"https://www.medicines.org.uk/emc/product/274/smpc"},
                  {"title":"NHS · Diarrhoea and vomiting","url":"https://www.nhs.uk/symptoms/diarrhoea-and-vomiting/"}
                ]
              }
            ]
          },
          {
            id: "fire", title: "Fire", leadsTo: ["clay", "iron", "hearth"], spreads: [
              {
                id: "fire-0", title: "Feeding a Flame", subtitle: "Heat, fuel and air in the right order",
                paragraphs: [
                  "A fire needs three things at once: fuel, heat and oxygen. Take any one away and it dies, which is why earth smothers flames and water cools them. Lighting a fire is the art of bringing the three together in stages, from a spark that can warm only a wisp of fibre to a blaze that can dry wet logs.",
                  "Start with tinder: dry grass, birch bark or fine shavings that catch from a spark. Lean kindling over it, sticks from matchstick to thumb thickness, so that air can rise through them. Add fuel wood only when the kindling is burning well. Most failed fires are starved of air, or rushed."
                ],
                noteTitle: "Pencil, Thumb, Wrist", note: "Gather three piles before you strike a spark: pencil-thin sticks, thumb-thick sticks and wrist-thick wood.",
                plates: ["study:fire-0"],
                method: { title: "Laying a fire", steps: [
                  "Use a designated fire ring where fires are permitted. Keep water beside it.",
                  "Make a loose nest of tinder at the centre.",
                  "Lean kindling round it in a cone, with a gap facing the wind.",
                  "Add thicker wood gradually. Stay with the fire. Drown and stir the ashes until cold before leaving."
                ] },
                sources: [{title:"National Park Service · Campfires", url:"https://www.nps.gov/articles/campfires.htm"}, wiki("Fire_triangle"), wiki("Tinder")]
              },
              {
                id: "fire-1", title: "The Bow Drill", subtitle: "Fire from friction",
                paragraphs: [
                  "Rub two pieces of wood together fast enough and they scorch. A bow drill does this with less effort. A cord looped once round an upright spindle spins it rapidly as the bow is drawn back and forth. The spindle’s lower end turns in a shallow pit in a flat hearth board, while a block held in the other hand presses down on its top.",
                  "A notch cut into the edge of the pit collects the hot, dark powder ground from the wood. When that dust keeps smoking after the drilling stops, it has become an ember. Tip it into a nest of tinder and blow gently and steadily. Dry, soft, non-resinous woods such as willow, poplar, lime and cedar work best."
                ],
                noteTitle: "The Bearing Block", note: "Grease, or a smooth pebble set into the top block, cuts friction where you do not want it.",
                plates: ["study:fire-1"],
                method: { steps: [
                  "Carve a straight spindle as thick as your thumb.",
                  "Drill a starter pit near the board’s edge; cut a V-notch into it.",
                  "Bow with long, even strokes, pressing down, until smoke pours.",
                  "Look for an ember that continues to glow after the spindle stops."
                ] },
                sources: [{"title": "University of Colorado Museum of Natural History · Fire starting", "url": "https://www.colorado.edu/cumuseum/programs/schools-and-groups/colorado-archaeology-classroom/fire-starting"}, wiki("Bow_drill"), wiki("Fire_drill")]
              },
              {
                id: "fire-2", title: "Making Charcoal", subtitle: "Wood with the smoke cooked out",
                paragraphs: [
                  "Heat wood while starving it of air and it does not burn away. Its water and volatile substances are driven off as smoke, leaving a black, light, brittle fuel that is mostly carbon. At Hopewell Furnace in Pennsylvania the ironworks kept a charcoal shed, and colliers tended the wooded slopes that supplied it.",
                  "Colliers stacked cut wood into a dome round a central flue, covered it with turf and earth, and lit it down the flue. For days they tended the mound, opening and closing small vents to keep the burn slow. The smoke told the story: thick and white while water left the wood, thin and bluish near the end."
                ],
                noteTitle: "Yield", note: "Expect only a small fraction of the wood’s weight back as charcoal. It is slow work that rewards patience.",
                plates: ["study:fire-2"],
                rule: { value: "Blue", text: "White smoke: the wood is still drying. Thin blue smoke: the charring is nearly done." },
                caution: "Burning charcoal gives off carbon monoxide. Never use it in a closed room or shelter.",
                see: ["iron-0"],
                sources: [{title:"Hopewell Furnace · Charcoal",url:"https://home.nps.gov/hofu/learn/historyculture/charcoal.htm"},{title:"CDC · Carbon monoxide and charcoal",url:"https://www.cdc.gov/natural-disasters/psa-toolkit/avoiding-carbon-monoxide-poisoning.html"}, wiki("Charcoal"), wiki("Charcoal_burner")]
              }
            ]
          },
          {
            id: "shelter", title: "Shelter", leadsTo: ["bridges"], spreads: [
              {
                id: "shelter-night",
                title: "A Dry First Night",
                subtitle: "A dry roof and a layer beneath you",
                paragraphs: [
                  "Set your pack down and walk a little before unpacking. Look above for dead limbs and underfoot for hollows that collect rain. Avoid stream channels, ravines and exposed crests. A level patch of durable ground with some shelter from the wind makes a better sleeping place than the smooth sand at the river’s edge.",
                  "With a rope and a tarpaulin you can make a sloping roof. Secure the high edge first, then peg the low edge so rain drains away from the bed. A roof keeps rain off your shoulders. A dry insulating layer underneath, such as a foam mat, limits the heat you lose to the ground. Choose warmer shelter if the weather demands it."
                ],
                noteTitle: "Read the rain",
                note: "Stand at the sleeping place and look uphill. A shallow groove in bare soil can show where runoff crossed the site last time.",
                plates: ["study:shelter-night"],
                caution: "Cook outside, well clear of the sleeping place. Keep flames away from the cover.",
                terms: ["tarpaulin", "runoff"],
                sources: [
                  { title: "National Park Service · Emergency shelters", url: "https://home.nps.gov/subjects/camping/before-the-trip.htm" },
                  { title: "U.S. National Park Service · Finding and Setting Up a Campsite", url: "https://www.nps.gov/subjects/camping/finding-and-setting-up-a-campsite.htm" },
                  { title: "U.S. National Park Service · What to Bring", url: "https://www.nps.gov/subjects/camping/what-to-bring.htm" }
                ]
              },
              {
                ref: "architecture-0",
                plates: ["archive:timber-house", "study:architecture-0"],
                rule: { value: "3 · 4 · 5", text: "Mark 3 units along one timber and 4 along the other. When the diagonal measures exactly 5, the corner is square." },
                terms: ["wattle", "daub"]
              },
              {
                ref: "architecture-1",
                plates: ["archive:brickmaking", "study:architecture-1"],
                method: { steps: [
                  "Dig clay and pick out stones; weather it over winter if you can.",
                  "Temper with water and sand; throw it hard into a sanded mould.",
                  "Dry the green bricks under cover for several weeks.",
                  "Fire gently at first, then hard, for days in a clamp or kiln."
                ] },
                caution: "Damp bricks burst in the fire as their water turns to steam.",
                see: ["clay-1"]
              },
              {
                ref: "architecture-2",
                plates: ["archive:thatch", "study:architecture-2"],
                rule: { value: "45°", text: "Thatch sheds rain best on a steep roof, pitched at about forty-five degrees or more." }
              }
            ]
          }
        ]
      },

      /* ───────────────────────── PART II ───────────────────────── */
      {
        id: "field", numeral: "II", word: "Two", title: "The Field", colour: "#6f6d34",
        plate: "archive:grain",
        intro: "At harvest, one sack goes to the mill and another is put aside for sowing. Follow the grain from seed to stone, then into a store that must last through winter. An orchard tray and a cabbage crock show two other ways households keep part of a harvest.",
        chapters: [
          {
            id: "grain", title: "Field & Grain", leadsTo: ["records", "food", "wind", "mill-community"], spreads: [
              {
                ref: "grain-0",
                additionalSources: [{title:"University of Minnesota Extension · Saving seed",url:"https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-minnesota/saving-vegetable-seeds"}],
                plates: ["archive:seed-drill", "study:grain-0"],
                method: { title: "Saving seed", steps: [
                  "Keep seed from the healthiest plants, not the leftovers.",
                  "Let seed heads ripen fully, drying on the plant if you can.",
                  "Thresh, clean and dry until seeds snap rather than bend.",
                  "Store cool, dry and sealed from mice; label crop and year."
                ] }
              },
              {
                id: "grain-r", title: "Rotating the Crop", subtitle: "Why clover makes the wheat grow",
                paragraphs: [
                  "Grow the same grain on the same field year after year and the harvest shrinks as the soil is drained and pests settle in. Farmers learned to rest land and to change what grew on it. In eighteenth-century Norfolk a four-year round of wheat, turnips, barley and clover raised yields without leaving fields idle.",
                  "Clover, beans and peas are legumes. Nodules on their roots house bacteria that take nitrogen from the air and turn it into a form plants can use. Ploughed in or grazed and manured, a legume crop leaves the soil richer for the grain that follows. Turnips fed the livestock through winter, and the livestock fed the fields."
                ],
                noteTitle: "Look at the Roots", note: "Dig up a healthy bean or clover plant. The small pink nodules on its roots are the nitrogen-fixing partnership at work.",
                plates: ["study:grain-r"],
                rule: { value: "4 × 4", text: "Four fields, four crops. Each field moves one step round the cycle every year." },
                terms: ["legume", "nitrogen", "clover", "rotation"],
                sources: [{"title": "Rothamsted Research · The Agdell four-course rotations", "url": "https://www.era.rothamsted.ac.uk/eradoc/article/Guide1967-25-26"}, wiki("Norfolk_four-course_system"), wiki("Root_nodule"), wiki("Crop_rotation")]
              },
              {
                ref: "grain-1",
                plates: ["archive:threshing", "study:grain-1"],
                method: { title: "Threshing and winnowing", steps: [
                  "Spread sheaves on a hard, clean floor and beat with a flail.",
                  "Lift away the long straw with a fork.",
                  "On a breezy day, toss grain and chaff up from a shallow basket.",
                  "Repeat until the grain falls clean; dry it before storing."
                ] }
              },
              {
                ref: "grain-2",
                additionalSources: [{title:"HSE · Dust in the food industry", url:"https://www.hse.gov.uk/food/safety-hazards/dustexplosion.htm"}],
                plates: ["study:grain-2", "archive:millstones", "study:wind-1"],
                caution: "Airborne flour dust can ignite. Dry sweeping raises dust. Use equipment rated for the dust hazard and keep ignition sources away.",
                terms: ["millstone", "bedstone", "runner", "dress"]
              }
            ]
          },
          {
            id: "food", title: "Food That Keeps", spreads: [
              {
                id: "food-0",
                title: "Drying the Apple Harvest",
                subtitle: "Keeping orchard fruit beyond its season",
                paragraphs: [
                  "An apple ring offers a clean view of drying. Moisture has a shorter journey from the centre of a thin slice to the air than from the middle of a whole apple. A dehydrator moves warm air past each tray and gives the grower control over a process that damp weather can otherwise interrupt.",
                  "Wash and core firm apples, slice into even rings about six millimetres thick and spread in one layer on dehydrator trays. Illinois Extension gives 60 °C (140 °F) as a drying temperature. A cooled slice should feel leathery and fold without sticking to itself. Thickness and airflow affect the drying time."
                ],
                noteTitle: "Conditioning Fruit",
                note: "Loosely fill and seal jars of cooled fruit for 7–10 days. Shake daily. If condensation appears, dry the fruit further and recheck. Discard mouldy fruit.",
                plates: ["study:food-0"],
                method: { title: "Sun drying for fruit", steps: [
                  "Choose several hot, dry, breezy days, at least 85 °F (29 °C), ideally below 60% humidity. Lay rings on raised food-safe mesh and screen them from insects.",
                  "Shelter trays every night. Once dry, spread fruit in a single layer in a preheated 160 °F (71 °C) oven for 30 minutes to kill insect eggs.",
                  "Cool, then follow the conditioning check in the field note. Pack airtight and store in a cool, dry, dark place."
                ] },
                sources: [
                  { title: "NCHFP · Sun drying fruit", url: "https://nchfp.uga.edu/how/dry/drying-general/sun-drying/" },
                  { title: "University of Georgia Extension · Drying fruit and treating for insects", url: "https://nchfp.uga.edu/papers/UGA_Publications/uga_dry_fruit.pdf" },
                  {"title":"University of Illinois Extension · Preserving apples","url":"https://extension.illinois.edu/food-preservation/apples"},
                  {"title":"University of Illinois Extension · Apple-drying instructions","url":"https://extension.illinois.edu/sites/default/files/fill_your_pantry_preserving_apples_handout_questions.pdf"},
                  {"title":"National Center for Home Food Preservation · Dried fruit storage","url":"https://nchfp.uga.edu/how/dry/recipes/packaging-and-storing-dried-foods/"}
                ]
              },
              {
                id: "food-1",
                title: "Sauerkraut",
                subtitle: "How cabbage changes in brine",
                paragraphs: [
                  "Salt draws juice from cut cabbage. Below the surface, bacteria convert sugars into lactic acid. This refrigerated version of the USDA recipe starts with 25 lb of firm, fresh cabbage and canning or pickling salt. Use US measures throughout. Wash the crock, plate and utensils in hot soapy water and rinse well.",
                  "Remove the outer leaves. Rinse, quarter, core and shred the heads finely. For each 5 lb of prepared cabbage, mix in 3 level US tablespoons of salt with clean hands and press firmly into a food-grade crock until juice rises. Repeat. Leave at least 4–5 inches of space above the cabbage."
                ],
                noteTitle: "Keep the shreds submerged",
                note: "If juice is short, boil water with 1½ US tablespoons of pickling salt per US quart, then cool before adding. Keep the cabbage 1–2 inches below brine.",
                plates: ["study:food-1"],
                method: { title: "Ferment, then refrigerate", steps: [
                  "Lay a close-fitting plate over the cabbage. Weight it with clean, sealed jars of water. Cover the crock with a clean towel.",
                  "At 70–75 °F (21–24 °C), allow about 3–4 weeks. Check 2–3 times weekly, skim surface scum and keep cabbage submerged.",
                  "When fermentation has finished and bubbling stops, cover tightly and refrigerate. Discard mouldy, slimy or foul-smelling kraut without tasting."
                ] },
                terms: ["lactic acid","ferment","brine"],
                sources: [
                  { title: "Penn State Extension · Checking fermented cabbage", url: "https://extension.psu.edu/lets-preserve-sauerkraut" },
                  { title: "NCHFP · Containers, covers and weights", url: "https://nchfp.uga.edu/how/ferment/general-information-on-fermenting/suitable-containers-covers-and-weights-for-fermenting-food" },
                  {"title":"National Center for Home Food Preservation · USDA sauerkraut recipe","url":"https://nchfp.uga.edu/how/ferment/recipes/sauerkraut/"}
                ]
              }
            ]
          }
        ]
      },

      /* ───────────────────────── PART III ───────────────────────── */
      {
        id: "making", numeral: "III", word: "Three", title: "Materials & Making", colour: "#94533a",
        plate: "archive:masonry",
        intro: "Pick up a brick, a scrap of wool or a bar of soap. Each carries evidence of work that is usually hidden by the time it reaches a household. These pages follow the materials through kilns, workshops and the laundry yard. The leaching stone is a museum study of an old trade.",
        chapters: [
          {
            id: "clay", title: "Clay & Lime", leadsTo: ["bridges", "records"], spreads: [
              {
                ref: "pottery-0",
                plates: ["study:pottery-0", "archive:pottery", "archive:hydria"],
                method: { title: "Preparing clay", steps: [
                  "Soak dug clay and sieve out stones and roots.",
                  "Wedge it, kneading and slamming, to drive out air.",
                  "Mix in sand or crushed old pots so the walls survive firing.",
                  "Roll coils and build, smoothing each join inside and out."
                ] }
              },
              {
                id: "clay-1", title: "Fire Into Stone", subtitle: "The change that cannot be undone",
                paragraphs: [
                  "Unfired clay slumps back into mud when it gets wet. Firing changes the clay minerals permanently. The potter chooses a firing suited to the clay body. Getting there is the potter’s gamble. Water left in the clay turns to steam as it heats, and steam trapped in a thick wall can blow it apart.",
                  "So pots are first dried until they are ‘bone dry’, then heated slowly. A bonfire or pit firing can reach the temperatures needed for simple earthenware. A kiln, a chamber that holds the heat around the pots, climbs higher and fires more evenly, with less fuel and fewer losses."
                ],
                noteTitle: "Ring True", note: "Tap a fired pot with a knuckle. A clear ring suggests a sound body; a dull note can mean a hidden crack.",
                plates: ["study:clay-1"],
                method: { steps: [
                  "Dry pots for days, first in shade and then in sun.",
                  "Warm them beside the fire before the firing proper.",
                  "Raise the heat gradually, then build to a full blaze.",
                  "Let everything cool slowly before unloading."
                ] },
                connection: "Compare the firebox, perforated floor and flue. Follow the hot gases from the fuel to the ware.",
                terms: ["kiln", "earthenware", "ceramic"],
                sources: [{"title": "University of Illinois · Ceramic materials and firing", "url": "https://psap.library.illinois.edu/collection-id-guide/objectmaterials"}, wiki("Pottery"), wiki("Kiln"), wiki("Pit_fired_pottery")]
              },
              {
                id: "clay-2", title: "Burning Lime", subtitle: "The stone that becomes mortar and returns to stone",
                paragraphs: [
                  "Limestone, chalk and seashells are all calcium carbonate. Heat them to around 900 degrees Celsius and carbon dioxide is driven out, leaving quicklime. Wet quicklime hisses, swells and grows very hot as it slakes into a soft white powder or putty. This slaked lime is the heart of traditional mortar, plaster and whitewash.",
                  "Mixed with sand and laid between stones or bricks, lime mortar slowly draws carbon dioxide back out of the air and hardens into something close to limestone again. The cycle closes. Roman builders added volcanic ash to make a lime concrete that could set even under water."
                ],
                noteTitle: "Lime Putty", note: "Slaked lime kept under water improves for months. Old builders let it mature before use.",
                plates: ["study:clay-2"],
                rule: { value: "1 : 3", text: "A common traditional mortar: one part lime putty to about three parts sharp sand." },
                caution: "Quicklime burns skin and eyes, and slaking can spit boiling water. Protect your eyes.",
                see: ["bridges-0"],
                terms: ["quicklime", "slaked lime", "mortar", "limestone"],
                sources: [{title:"CDC/NIOSH · Calcium oxide",url:"https://www.cdc.gov/NIOSH/NPG/npgd0093.html"}, {"title": "National Park Service · Repointing historic masonry", "url": "https://www.nps.gov/orgs/1739/upload/preservation-brief-02-repointing.pdf"}, wiki("Lime_mortar"), wiki("Lime_kiln"), wiki("Roman_concrete")]
              }
            ]
          },
          {
            id: "hearth", title: "Soap in the Laundry", spreads: [
              {
                id: "hearth-0",
                title: "The Ash Hopper",
                subtitle: "An object from the laundry yard",
                paragraphs: [
                  "A shallow groove in a stone can be the surviving trace of a vanished trade. At Mansfield Historical Society a leaching stone once sat beneath an ash hopper. Its channel gathered the liquid that ran from the wood ash. The household could turn a residue from the hearth into an ingredient for the laundry.",
                  "Historical accounts describe soft soap made from grease and an alkaline liquor. The liquor varied with the ash and the process. Its colour, feel or the buoyancy of a floating object cannot establish a safe concentration. Caustic liquid can severely burn skin and eyes. Use manufactured soap for handwashing."
                ],
                noteTitle: "Museum Study",
                note: "Trace the channel in the stone. It records where liquid once ran, without recording its composition or strength.",
                plates: ["study:hearth-0"],
                terms: ["potash","alkali"],
                see: ["hearth-1"],
                sources: [
                  {"title":"Mansfield Historical Society · The leaching stone","url":"https://mansfieldct-history.org/leaching-stone-added-to-museum-grounds/"},
                  {"title":"Fort Scott National Historic Site · The laundress and soap","url":"https://home.nps.gov/fosc/learn/education/laundress7.htm"},
                  {"title":"NHS · Acid and chemical burns","url":"https://www.nhs.uk/conditions/acid-and-chemical-burns/"}
                ]
              },
              {
                id: "hearth-1",
                title: "How Soap Lifts Grease",
                subtitle: "A molecule with two different ends",
                paragraphs: [
                  "Soapmakers traditionally transformed animal fat, such as tallow, or plant oil with an alkali. The reaction, saponification, releases glycerol and produces salts of fatty acids. Each soap molecule has a long hydrocarbon tail and a charged head. The two ends behave differently in a bowl of water.",
                  "The tails can gather in an oily droplet while the charged heads face the water. Rubbing helps break grease into smaller droplets that remain dispersed long enough to rinse away. With a bar of finished soap, the chemistry is already done. Clean running water carries away the soap and loosened material."
                ],
                noteTitle: "A Chemical Splash",
                note: "For liquid lye on skin or in an eye, start rinsing immediately with plenty of cool or lukewarm running water and get emergency help. In the UK call 999.",
                plates: ["study:hearth-1"],
                terms: ["saponification","glycerol","tallow"],
                see: ["health-0"],
                sources: [
                  {"title":"American Chemical Society · Fat, soap and micelles","url":"https://www.acs.org/content/dam/acsorg/education/resources/highschool/chemmatters/documents/2025-october-tg.pdf"},
                  {"title":"CDC · About handwashing","url":"https://www.cdc.gov/clean-hands/about/"},
                  {"title":"NHS · Acid and chemical burns","url":"https://www.nhs.uk/conditions/acid-and-chemical-burns/"}
                ]
              }
            ]
          },
          {
            id: "textiles", title: "Threads & Cloth", leadsTo: ["printing"], spreads: [
              {
                ref: "textiles-0",
                plates: ["study:textiles-0", "archive:spinning"],
                method: { title: "On a drop spindle", steps: [
                  "Card or comb the wool so its fibres lie open.",
                  "Tie a leader yarn to the spindle and set it spinning.",
                  "Let twist run up into the fibres as you draw them out.",
                  "When the spindle nears the floor, wind the new yarn on."
                ] }
              },
              {
                ref: "textiles-1",
                plates: ["archive:loom", "study:textiles-1"]
              },
              {
                ref: "textiles-2",
                plates: ["archive:jacquard", "study:textiles-2", "archive:factory-loom"],
                connection: "Punched cards outlived the loom. They later carried census data and the programs of early computers.",
                see: ["records-0"]
              }
            ]
          },
          {
            id: "iron", title: "Iron", leadsTo: ["motion", "steam"], spreads: [
              {
                id: "iron-0", title: "The Bloomery", subtitle: "Iron won without melting it",
                paragraphs: [
                  "Iron ore is rock rich in iron bound to oxygen. In a bloomery, a clay chimney about as tall as a person, ore and charcoal go in at the top while bellows blow air in near the base. Burning charcoal makes carbon monoxide, which strips oxygen from the ore. Iron gathers low in the furnace as a spongy lump called a bloom.",
                  "The furnace never melts the iron itself, which needs about 1,540 °C. The rocky impurities do melt, into a glassy slag that drains away or stays trapped in the bloom. While it is still hot, the bloom is hammered again and again to squeeze out slag and weld the iron into a bar of wrought iron."
                ],
                noteTitle: "Bog Iron", note: "Rusty lumps in wetlands, beneath orange-stained water, fed many early furnaces.",
                plates: ["study:iron-0"],
                connection: "Read the section drawing from the air inlet to the bloom. The bellows supply the blast; the opening lower down lets molten slag leave the shaft.",
                see: ["fire-2"],
                terms: ["bloom", "slag", "wrought iron", "bellows", "ore"],
                sources: [{title:"Historic England · Pre-industrial ironworks",url:"https://historicengland.org.uk/images-books/publications/iha-preindustrial-ironworks/heag221-pre-industrial-ironworks/"}, wiki("Bloomery"), wiki("Bog_iron"), wiki("Wrought_iron")]
              },
              {
                id: "iron-1", title: "Hard and Tough", subtitle: "Quenching and tempering steel",
                paragraphs: [
                  "A set of steel samples can look alike on the bench and behave quite differently under a load. The difference can lie inside the metal. In a suitable steel, rapid cooling from a hot state can form martensite, a hard structure that can also be brittle.",
                  "Tempering changes that structure by reheating the steel under controlled conditions. In plain carbon steel this usually reduces hardness and can improve toughness. Alloy steels can behave differently. An engineer needs the composition, the treatment record and a test before assigning a part to a job."
                ],
                noteTitle: "Read the sample label", note: "Two things to record alongside a test result are the grade of steel and its treatment history.",
                plates: ["study:iron-1"],
                terms: ["steel", "quench", "temper", "martensite"],
                sources: [{title:"University of Cambridge · Tempered martensite",url:"https://www.phase-trans.msm.cam.ac.uk/2004/Tempered.Martensite/tempered.martensite.html"}]
              }
            ]
          },
          {
            id: "bridges", title: "Spanning Rivers", spreads: [
              {
                ref: "bridges-0",
                plates: ["archive:bridge", "study:bridges-0", "archive:arch"],
                method: { title: "Turning an arch", steps: [
                  "Build a timber frame, the centring, to the curve of the arch.",
                  "Lay wedge-shaped stones from both sides at once.",
                  "Drive the keystone home at the crown.",
                  "Only then strike the centring: the arch now carries itself."
                ] },
                terms: ["voussoir", "keystone", "centring", "aqueduct", "compression"]
              },
              {
                ref: "bridges-1",
                plates: ["archive:cantilever", "study:bridges-1"]
              },
              {
                ref: "bridges-2",
                plates: ["archive:suspension", "study:bridges-2"]
              }
            ]
          }
        ]
      },

      /* ───────────────────────── PART IV ───────────────────────── */
      {
        id: "power", numeral: "IV", word: "Four", title: "Power & Motion", colour: "#4a5874",
        plate: "archive:ramelli-mill",
        intro: "Muscles tire; falling water, moving air and burning fuel do not. The machines in this part share a few ideas: gears that trade speed for force, shafts that carry motion across a room, and the turning of a straight push into steady rotation. The last chapter turns that rotation into electricity, which a wire can carry anywhere.",
        chapters: [
          {
            id: "motion", title: "Transmitting Motion", leadsTo: ["water", "wind", "time"], spreads: [
              {
                ref: "motion-0",
                plates: ["archive:gears", "study:motion-0"],
                rule: { value: "A ÷ B", text: "Speed gained = teeth on the driving wheel ÷ teeth on the driven wheel. Turning force falls by the same ratio." }
              },
              {
                ref: "motion-1",
                plates: ["study:motion-1"]
              },
              {
                ref: "motion-2",
                plates: ["archive:lathe", "study:motion-2"]
              }
            ]
          },
          {
            id: "water", title: "Water Power", leadsTo: ["electricity", "mill-community"], spreads: [
              {
                ref: "water-0",
                plates: ["study:water-0", "archive:wheel-types", "hero", "archive:waterwheel"],
                rule: { value: "10 × Q × H", text: "Power in watts ≈ 10 × flow (litres a second) × head (metres), before losses. A good overshot wheel returns well over half." },
                terms: ["head", "flow", "overshot"]
              },
              {
                ref: "water-1",
                plates: ["study:water-1", "archive:ramelli-mill"],
                terms: ["headrace", "tailrace"]
              },
              {
                ref: "water-2",
                plates: ["archive:turbine", "study:water-2"],
                see: ["elec-1"]
              }
            ]
          },
          {
            id: "wind", title: "Wind Power", spreads: [
              {
                ref: "wind-0",
                plates: ["archive:windmill", "study:wind-0", "archive:wind-machinery"],
                rule: { value: "v³", text: "Wind power rises with the cube of wind speed: double the wind and the sails gain eight times the power." }
              },
              {
                ref: "wind-2",
                plates: ["study:wind-2", "archive:water-lift"]
              }
            ]
          },
          {
            id: "steam", title: "The Steam Engine", leadsTo: ["electricity"], spreads: [
              {
                ref: "steam-0",
                plates: ["archive:steam", "study:steam-0"]
              },
              {
                ref: "steam-1",
                plates: ["study:steam-1"],
                rule: { value: "¼", text: "Watt’s engines burned roughly a quarter of the coal of a Newcomen engine doing the same work." }
              },
              {
                ref: "steam-2",
                additionalSources: [{title:"HSE · Safe management of boilers", url:"https://www.hse.gov.uk/pubns/indg436.pdf"}],
                plates: ["archive:sun-planet", "study:steam-2"],
                caution: "Stored steam can cause serious injury. Boilers need suitable protective devices, competent operators and regular examination."
              }
            ]
          },
          {
            id: "electricity", title: "Electricity", spreads: [
              {
                id: "elec-0", title: "The Voltaic Pile", subtitle: "A stack of discs that makes a current",
                paragraphs: [
                  "In 1800 Alessandro Volta built a column of alternating zinc and copper or silver discs, each pair separated by cloth or card soaked in salt water. Touch wires to the top and bottom and a steady current flows. For the first time electricity did not arrive in a single spark but kept on coming, for as long as the metals lasted.",
                  "Each zinc–copper pair with its wet separator is a cell, and each cell gives a small push of less than a volt. Stacking cells adds their pushes together. Within weeks of Volta’s report, experimenters had used piles to split water into hydrogen and oxygen. Batteries made the science of electricity, and later the telegraph, possible."
                ],
                noteTitle: "A Lemon Cell", note: "Push a strip of zinc and a strip of copper into a lemon. Several in a row can light a small LED.",
                plates: ["study:elec-0"],
                method: { steps: [
                  "Cut equal discs of zinc, copper and card or cloth.",
                  "Soak the card in strong salt water.",
                  "Stack copper, card, zinc, in exactly the same order each time.",
                  "Lead a wire from the bottom disc and another from the top."
                ] },
                terms: ["cell", "battery", "zinc", "copper", "volt"],
                sources: [{"title": "American Chemical Society · Volta’s pile", "url": "https://www.acs.org/content/dam/acsorg/education/outreach/ncw/plan-an-event/educational-resources/building-a-voltaic-pile-hist.pdf"}, wiki("Voltaic_pile"), wiki("Alessandro_Volta")]
              },
              {
                id: "elec-1", title: "From Wheel to Wire", subtitle: "Turning motion into electricity",
                paragraphs: [
                  "In 1831 Michael Faraday found that moving a magnet near a coil of wire made a current flow in the coil, but only while something was changing. Hold the magnet still and the current stops. Keep it moving, or spin a coil between the poles of a magnet, and the current keeps coming. Work had been turned into electricity.",
                  "Every generator since works on Faraday’s principle. Couple one to a waterwheel, turbine or windmill and the power of a stream can travel along wires to places the old shafts and belts could never reach. Feed current into the same arrangement instead and it turns: a motor. The same few parts make both."
                ],
                noteTitle: "More Push", note: "A stronger magnet, more turns of wire and faster motion each raise the voltage produced.",
                plates: ["study:elec-1"],
                connection: "This is where the water and wind chapters lead. A turbine and a generator together are a hydroelectric plant.",
                see: ["water-2"],
                terms: ["magnet", "coil", "generator", "motor", "induction"],
                sources: [{"title": "Royal Institution · Faraday’s ring-coil apparatus", "url": "https://www.rigb.org/index.php/explore-science/explore/collection/michael-faradays-ring-coil-apparatus"}, wiki("Electromagnetic_induction"), wiki("Electric_generator"), wiki("Michael_Faraday")]
              }
            ]
          }
        ]
      },

      /* ───────────────────────── PART V ───────────────────────── */
      {
        id: "knowledge", numeral: "V", word: "Five", title: "Knowledge", colour: "#7a3b46",
        plate: "archive:scribes",
        intro: "A civilization is what it remembers. Marks pressed into clay kept the first accounts; paper and type multiplied one page into thousands; clocks divided the day; and the stars, read with care, told a ship where it was. This part is about recording, copying and measuring: the tools that let what one person learns outlast them.",
        chapters: [
          {
            id: "records", title: "Keeping Records", leadsTo: ["printing", "mill-community"], spreads: [
              { ref: "records-0", plates: ["met"], connection: "Writing seems to have begun as bookkeeping. Counting grain came before poetry.", terms: ["tablet", "pictograph"] },
              { ref: "records-1", plates: ["met"], terms: ["cylinder seal", "seal"] },
              { ref: "records-2", plates: ["met"], terms: ["cuneiform", "ledger"] }
            ]
          },
          {
            id: "printing", title: "Paper & Print", leadsTo: ["navigation"], spreads: [
              {
                ref: "printing-0",
                plates: ["archive:papermaking", "study:printing-0"],
                method: { title: "Forming a sheet", steps: [
                  "Beat rags or plant fibre in water to a smooth pulp.",
                  "Dip the mould and deckle into the vat; lift it level.",
                  "Shake gently so the fibres knit, then let it drain.",
                  "Turn the sheet onto felt, press, and hang it to dry."
                ] },
                terms: ["watermark", "mould", "deckle"]
              },
              {
                ref: "printing-1",
                plates: ["archive:printing", "study:printing-1", "archive:scribes"],
                terms: ["compositor", "forme", "type"]
              },
              {
                ref: "printing-2",
                plates: ["archive:book-folding", "study:printing-2"],
                terms: ["folio", "quarto", "leaf"]
              }
            ]
          },
          {
            id: "time", title: "Keeping Time", leadsTo: ["navigation"], spreads: [
              {
                ref: "time-0",
                plates: ["archive:sundial", "study:time-0", "archive:water-clock"],
                rule: { value: "∠ = lat.", text: "Tilt the gnomon towards true north at an angle to the horizontal equal to your latitude." },
                terms: ["gnomon", "solar noon"]
              },
              {
                ref: "time-1",
                plates: ["archive:pendulum", "study:time-1"],
                rule: { value: "99.4 cm", text: "A pendulum this long, pivot to centre of bob, takes one second for each swing." },
                terms: ["escapement", "pendulum"]
              }
            ]
          },
          {
            id: "navigation", title: "Ships & Navigation", spreads: [
              { ref: "navigation-0", plates: ["study:navigation-0", "archive:sailing"], terms: ["strake", "clinker"] },
              { ref: "navigation-1", plates: ["archive:chart", "study:navigation-1"], terms: ["portolan", "compass rose"] },
              {
                id: "nav-lat", title: "The Height of the Pole Star", subtitle: "Finding how far north you are",
                paragraphs: [
                  "As the Earth turns, the night sky wheels around a point above the North Pole. Polaris, the Pole Star, sits very close to that point, so it hardly moves while every other star circles it. Its height above the horizon approximates your latitude: on the equator it sits on the horizon, and at the North Pole it stands overhead.",
                  "Sailors measured that angle with a quadrant, an astrolabe or a cross-staff, and later a sextant. Find Polaris by following the two outer stars of the Plough’s bowl about five times their own separation. South of the equator there is no bright pole star, and navigators used the Sun’s height at noon with tables of its seasonal path."
                ],
                noteTitle: "A Hand Measure", note: "At arm’s length, a clenched fist spans about ten degrees of sky. It makes a quick check on any instrument.",
                plates: ["study:nav-lat", "archive:navigation"],
                method: { title: "A plumb-line quadrant", steps: [
                  "Cut a quarter-circle of board; mark the arc 0° to 90°.",
                  "Hang a weighted thread from the corner.",
                  "Sight Polaris along the straight edge.",
                  "Graduate the arc so a level sight reads 0° and a vertical sight reads 90°. The star’s altitude approximates your latitude."
                ] },
                terms: ["latitude", "Polaris", "quadrant", "sextant"],
                sources: [{"title": "NASA · Finding the North Star", "url": "https://science.nasa.gov/solar-system/what-is-the-north-star-and-how-do-you-find-it/"}, wiki("Polaris"), wiki("Quadrant_(instrument)"), wiki("Celestial_navigation")]
              },
              {
                ref: "navigation-2",
                title: "Two Noons at Sea",
                subtitle: "The clock that turns a time difference into longitude",
                paragraphs: [
                  "Noon moves around the Earth. As the planet turns, the Sun crosses one meridian after another, fifteen degrees every hour. A navigator who can find local noon and also carries the time of a reference meridian holds two halves of one measurement. Their difference is longitude: two hours behind the reference means thirty degrees west.",
                  "The difficulty was keeping a clock true aboard a rolling ship. John Harrison’s fourth marine timekeeper, the size of a large pocket watch, beat five times a second. His son William carried it to Jamaica in 1761. A comparison between an observation and a remembered time had become a way to find a ship’s place."
                ],
                plates: ["study:navigation-2", "archive:chronometer", "study:time-2"],
                rule: { value: "4 min = 1°", text: "One hour of time difference is 15° of longitude; four minutes is one degree." },
                terms: ["longitude", "meridian", "chronometer"],
                sources: [
                  { title: "Royal Museums Greenwich · What Is Longitude?", url: "https://www.rmg.co.uk/stories/time/what-longitude" },
                  { title: "Royal Museums Greenwich · Harrison’s Timekeepers", url: "https://www.rmg.co.uk/stories/time/harrisons-clocks-longitude-problem" }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "harvest", numeral: "VI", word: "Six", title: "A Harvest at the Mill", colour: "#845c35",
        plate: "archive:ramelli-mill",
        intro: "For the closing pages, follow one imagined harvest. Mara keeps the accounts, Kit tends the machinery and Jo learns to weigh a sack. The mill brings earlier chapters together. The wheel can turn and the grain can be sound, yet a missing ticket still leaves a farmer short.",
        chapters: [
          {
            id: "mill-community",
            title: "The Village Mill",
            spreads: [
              {
                id: "mill-store",
                title: "The Shared Store",
                subtitle: "Harvest begins with a sack and a pencil",
                paragraphs: [
                  "Imagine a village mill in late August. Mara keeps the grain store, Kit works the stones, and Jo is learning the trade. The first sacks arrive in carts from three farms. Each farmer keeps a claim on the grain delivered. Seed for spring goes into a separate marked bay, beyond the reach of a hurried miller.",
                  "Mara writes a ticket for each delivery and gives the farmer a copy. On the card beside the milling wheat she enters the date, weight and ticket number. With 120 kilograms on hand, 60 received and 25 issued to Kit, she expects to find 155. At closing time Jo weighs the stock while Mara checks the book."
                ],
                noteTitle: "Whose grain?",
                note: "Record the owner and the purpose of each lot. A full store can still leave a family short if seed and milling wheat share one account.",
                plates: ["study:mill-store"],
                method: { title: "Keep the balance", steps: [
                  "Use the same unit on tickets, stock cards and ledger.",
                  "Enter every receipt and issue as it happens.",
                  "Compare the physical stock with the book. Record and investigate any difference."
                ] },
                see: ["records-0", "grain-0"],
                sources: [
                  { title: "Global Logistics Cluster · Physical Storage Guidelines", url: "https://log.logcluster.org/en/physical-storage-guidelines" }
                ]
              },
              {
                id: "mill-maintenance",
                title: "A Day of Repairs",
                subtitle: "The morning the mill stopped grinding",
                paragraphs: [
                  "Three weeks into harvest, Kit spots a loose guard on the mill drive. There are six sacks waiting. He stops work, marks the machine out of use and calls the millwright. While she isolates and secures the drive, Mara has useful work for the waiting hands. Two people tell the farmers about the delay. Jo checks the delivery tickets.",
                  "After the repair, the millwright checks the guard and confirms that everyone is clear before the controlled return to service. Kit enters the date, the fault, the work done and the next inspection in the mill book. The following week a different keeper can check the same guard and recognise a recurring fault."
                ],
                noteTitle: "Give the job an owner",
                note: "A note reading ‘loose guard’ can sit for weeks. Add the person responsible, the machine’s current status and the date of the next check.",
                plates: ["study:mill-maintenance", "archive:gears"],
                caution: "Moving water can drive machinery back into motion. Only a competent person should isolate, secure and verify the equipment before work begins.",
                see: ["motion-0", "mill-store"],
                sources: [
                  { title: "Health and Safety Executive · Safe Maintenance", url: "https://www.hse.gov.uk/agriculture/topics/maintenance-1.htm" },
                  { title: "Health and Safety Executive · Inspection of Work Equipment", url: "https://www.hse.gov.uk/work-equipment-machinery/inspection.htm" }
                ]
              },
              {
                id: "mill-apprentice",
                title: "Teaching the Next Keeper",
                subtitle: "A harvest’s work changes hands",
                paragraphs: [
                  "By October, Jo has watched dozens of deliveries. Mara lays a full sack, a matching empty sack and a blank ticket on the bench. She weighs the full sack and subtracts the weight of the empty one, called the tare. Then she writes the grain weight against the farmer’s name. Jo takes the next sack and explains each entry aloud.",
                  "The first ticket says 27 kilograms. Mara points to the 2-kilogram empty sack. Jo catches the missed subtraction, corrects the ticket and enters 25 kilograms in the ledger. At the next delivery Jo works from a fresh ticket while Mara watches. Before winter, either keeper can receive a load and explain the figures to its owner."
                ],
                noteTitle: "A fair test",
                note: "Give the learner different weights on the next turn. Ask them to show how another keeper could verify the entry from the ticket.",
                plates: ["study:mill-apprentice", "archive:scribes"],
                method: { title: "Teach one task", steps: [
                  "Name the result and demonstrate one complete example.",
                  "Let the learner do the work and explain the choices.",
                  "Give specific feedback, then observe a fresh example."
                ] },
                see: ["mill-store", "records-1"],
                sources: [
                  { title: "International Labour Organization · Organizing Apprenticeship Training", url: "https://www.ilo.org/sites/default/files/wcmsp5/groups/public/%40ed_emp/%40ifp_skills/documents/publication/wcms_748751.pdf" },
                  { title: "Global Logistics Cluster · Physical Storage Guidelines", url: "https://log.logcluster.org/en/physical-storage-guidelines" }
                ]
              }
            ]
          }
        ]
      }
    ],

    /* The front-matter checklist. Each item links to the spread that teaches it. */
    firstDays: [
      { phase: "First day", title: "Drinking water", text: "For germs, boil 1 min (3 min above 6,500 ft).", go: "safewater-1" },
      { phase: "First day", title: "Sanitation", text: "Scrub soapy hands for at least 20 seconds.", go: "health-0" },
      { phase: "First day", title: "Shelter", text: "Sleep above runoff, with insulation underneath.", go: "shelter-night" },
      { phase: "First day", title: "Fire", text: "Gather tinder, kindling and fuel before lighting.", go: "fire-0" },
      { phase: "First day", title: "Sickness", text: "Mix a whole sachet with its labelled water volume.", go: "health-2" },
      { phase: "First week", title: "Food", text: "Shake jars of dried apples daily; check for moisture.", go: "food-0" },
      { phase: "First week", title: "Shared stores", text: "Label each lot and record what comes in and goes out.", go: "mill-store" },
      { phase: "First week", title: "Repairs", text: "Give each fault an owner and a next check.", go: "mill-maintenance" },
      { phase: "First season", title: "Seed", text: "Set aside and label sound seed for the next sowing.", go: "grain-0" },
      { phase: "First season", title: "Apprentices", text: "Teach a second keeper and watch a fresh attempt.", go: "mill-apprentice" }
    ],

    /* Words for the index. Pages are found by searching each spread's text. */
    indexTerms: ["apprentice", "ledger", "maintenance", "stock card", "tare", "tippy tap", "tarpaulin", "alkali", "anchorage", "aqueduct", "arch", "astrolabe", "barley", "bedstone", "bellows", "bloom", "boil", "brick", "brine", "cantilever", "carbon monoxide", "carding", "cell", "centring", "chaff", "charcoal", "cholera", "chronometer", "clinker", "clover", "coil", "compass rose", "compositor", "condenser", "crank", "cuneiform", "daub", "deckle", "dehydration", "earthenware", "escapement", "fantail", "ferment", "flail", "flow", "flywheel", "folio", "forme", "gear", "generator", "glycerol", "gnomon", "head", "headrace", "hopper", "kiln", "kindling", "lactic acid", "latitude", "latrine", "legume", "line shaft", "longitude", "loom", "lye", "magnet", "meridian", "mortar", "nitrogen", "ore", "pendulum", "piston", "Polaris", "polder", "portolan", "potash", "prime mover", "quadrant", "quarto", "quench", "quicklime", "runner", "saponification", "schmutzdecke", "scurvy", "seal", "seed drill", "slag", "soap", "spindle", "spur wheel", "strake", "sundial", "suspension", "tailrace", "tallow", "tapestry", "temper", "thatch", "threshing", "tinder", "turbine", "type", "warp", "watermark", "wattle", "weft", "winnow", "wrought iron", "zinc"]
  };
})();
