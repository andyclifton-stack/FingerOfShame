/* Kindling — the edition's structure.
   A spread either references an essay from the Illustrated Field Edition by `ref`
   (chapterId-index) and adds to it, or is written in full here.
   Right-hand pages carry practical cards: method, rule (rule of thumb), caution, connection. */
window.EDITION = (() => {
  const wiki = t => ({ title: "Wikipedia · " + t.replace(/_/g, " ").replace(/%27/g, "’"), url: "https://en.wikipedia.org/wiki/" + t });

  return {
    title: "Kindling",
    subtitle: "An Illustrated Field Guide to Rebuilding Civilization",
    parts: [
      /* ───────────────────────── PART I ───────────────────────── */
      {
        id: "needs", numeral: "I", word: "One", title: "First Needs", colour: "#3f6b66",
        plate: "archive:carpentry",
        intro: "A water pail, a bar of soap and a sound roof carry a household through its ordinary days. When supplies fail, the same objects show how much care those routines require. These chapters follow water from its source, trace how people learned to interrupt disease, and look inside the hearth and the shelter built around it.",
        chapters: [
          {
            id: "safewater", title: "Safe Water", spreads: [
              {
                id: "safewater-0",
                title: "Choosing a Source",
                subtitle: "What a hillside can and cannot tell you",
                paragraphs: [
                  "A roof can collect bird droppings as readily as rain. Floodwater can carry sewage into a well, and a clear stream can carry germs from animals farther upstream. Walking the catchment reveals ways contamination could travel. It takes an appropriate test to discover what actually reached the water.",
                  "During a supply disruption, check the notice from the water supplier or health authority. Use sealed bottled water or the drinking water they provide. Suspected fuel, toxic chemicals or radioactive material call for a different safe supply. Boiling cannot make that water drinkable."
                ],
                noteTitle: "A Well After Flooding",
                note: "Use another drinking supply while the well is inspected, treated as needed and tested.",
                plates: ["study:sw-0"],
                see: ["health-1"],
                sources: [
                  {"title":"CDC · Making water safe in an emergency","url":"https://www.cdc.gov/water-emergency/about/"},
                  {"title":"CDC · Drinking water advisories","url":"https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html"},
                  {"title":"CDC · Collecting rainwater","url":"https://www.cdc.gov/drinking-water/about/collecting-rainwater-and-your-health-an-overview.html"},
                  {"title":"CDC · Treating well water","url":"https://www.cdc.gov/drinking-water/safety/guidelines-for-treating-well-water.html"}
                ]
              },
              {
                id: "safewater-1",
                title: "Boiling Water",
                subtitle: "Emergency treatment when the hazard is germs",
                paragraphs: [
                  "When authorities issue a boil-water notice, use bottled water if available. Otherwise, let cloudy water settle and draw off the clearer part, or strain it through a clean cloth. Bring the clear water to a full rolling boil and time it from the moment large bubbles break continuously across the surface.",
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
            id: "health", title: "Keeping Well", spreads: [
              {
                id: "health-0",
                title: "Wash Your Hands",
                subtitle: "A doctor who counted deaths",
                paragraphs: [
                  "In the 1840s Ignaz Semmelweis compared deaths in two maternity clinics in Vienna. Doctors and students in one clinic also worked in the dissection room. After he introduced hand cleansing with chlorinated lime in 1847, deaths there fell. The substance belongs to the history of the hospital.",
                  "At home, ordinary soap and clean running water serve a different setting. Wet hands, lather the backs, palms, spaces between fingers and under nails, then scrub for at least twenty seconds. Rinse and dry with a clean towel or air. A jug that pours a stream can serve where piped water is unavailable."
                ],
                noteTitle: "When to Wash",
                note: "Wash after using the toilet or changing a nappy and before preparing food or eating.",
                plates: ["study:health-0"],
                rule: {"value":"20 s","text":"Scrub every surface with soap before rinsing."},
                see: ["hearth-1"],
                sources: [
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
                see: ["safewater-0","health-0"],
                sources: [
                  {"title":"John Snow · Broad Street investigation, 1855, via UCLA","url":"https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_d.html"},
                  {"title":"WHO · On-site sanitation and groundwater","url":"https://www.who.int/docs/default-source/wash-documents/sanitation/sanitation-system-fact-sheets/fact-sheet-1---dry-or-flush-toilet-with-onsite-disposal.pdf"}
                ]
              },
              {
                id: "health-2",
                title: "Oral Rehydration",
                subtitle: "Replacing water and salts lost in diarrhoea",
                paragraphs: [
                  "Diarrhoea can carry water and salts out of the body much faster than ordinary drinking replaces them. An oral rehydration solution provides glucose and electrolytes in measured proportions. A pharmacy sachet packages those ingredients together. Read the directions on that particular sachet before measuring the water.",
                  "Empty the whole sachet into exactly the quantity of safe water specified. Add nothing else. Offer small, frequent sips to someone awake and able to swallow. Continue breastfeeding. Follow the product’s storage and discard instructions. A person with severe dehydration may need urgent treatment with fluids given into a vein."
                ],
                noteTitle: "Get Help",
                note: "Seek urgent care for blood in the stool, inability to keep fluid down or signs of dehydration in a young child. Confusion or difficulty waking is an emergency.",
                plates: ["study:health-2"],
                rule: {"value":"1 sachet","text":"Use the exact water volume printed on that pack. Sachets can make different volumes."},
                see: ["safewater-0"],
                sources: [
                  {"title":"World Health Organization · Cholera outbreaks and rehydration","url":"https://www.who.int/news-room/questions-and-answers/item/cholera-outbreaks"},
                  {"title":"Dioralyte Relief · UK product instructions for a 200 ml sachet","url":"https://www.medicines.org.uk/emc/product/274/smpc"},
                  {"title":"NHS · Diarrhoea and vomiting","url":"https://www.nhs.uk/symptoms/diarrhoea-and-vomiting/"}
                ]
              }
            ]
          },
          {
            id: "fire", title: "Fire", spreads: [
              {
                id: "fire-0", title: "Feeding a Flame", subtitle: "Heat, fuel and air in the right order",
                paragraphs: [
                  "A fire needs three things at once: fuel, heat and oxygen. Take any one away and it dies, which is why earth smothers flames and water cools them. Lighting a fire is the art of bringing the three together in stages, from a spark that can warm only a wisp of fibre to a blaze that can dry wet logs.",
                  "Start with tinder: dry grass, birch bark or fine shavings that catch from a spark. Lean kindling over it, sticks from matchstick to thumb thickness, so that air can rise through them. Add fuel wood only when the kindling is burning well. Most failed fires are starved of air, or rushed."
                ],
                noteTitle: "Pencil, Thumb, Wrist", note: "Gather three piles before you strike a spark: pencil-thin sticks, thumb-thick sticks and wrist-thick wood.",
                plates: ["study:fire-0"],
                method: { title: "Laying a fire", steps: [
                  "Clear a patch to bare earth and ring it with stones.",
                  "Make a loose nest of tinder at the centre.",
                  "Lean kindling round it in a cone, with a gap facing the wind.",
                  "Light the tinder through the gap; feed thicker wood slowly."
                ] },
                sources: [wiki("Fire_triangle"), wiki("Tinder")]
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
                  "Ten more strokes, then lift the ember out on a leaf."
                ] },
                sources: [wiki("Bow_drill"), wiki("Fire_drill")]
              },
              {
                id: "fire-2", title: "Making Charcoal", subtitle: "Wood with the smoke cooked out",
                paragraphs: [
                  "Heat wood while starving it of air and it does not burn away. Its water and volatile substances are driven off as smoke, leaving a black, light, brittle fuel that is mostly carbon. Charcoal burns hotter and cleaner than the wood it came from, and for thousands of years it was the only fuel able to smelt metal.",
                  "Colliers stacked cut wood into a dome round a central flue, covered it with turf and earth, and lit it down the flue. For days they tended the mound, opening and closing small vents to keep the burn slow. The smoke told the story: thick and white while water left the wood, thin and bluish near the end."
                ],
                noteTitle: "Yield", note: "Expect only a small fraction of the wood’s weight back as charcoal. It is slow work that rewards patience.",
                plates: ["study:fire-2"],
                rule: { value: "Blue", text: "White smoke: the wood is still drying. Thin blue smoke: the charring is nearly done." },
                caution: "Burning charcoal gives off carbon monoxide. Never use it in a closed room or shelter.",
                see: ["iron-0"],
                sources: [wiki("Charcoal"), wiki("Charcoal_burner")]
              }
            ]
          },
          {
            id: "shelter", title: "Shelter", spreads: [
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
        intro: "Farming turned wandering bands into villages and villages into cities. Its secret is surplus: more food than the farmer eats, kept safely through the winter and sown again in spring. This part follows grain from the seed to the millstones, shows how a rotation of crops feeds the soil, and explains the oldest ways of making a harvest last.",
        chapters: [
          {
            id: "grain", title: "Field & Grain", spreads: [
              {
                ref: "grain-0",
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
                sources: [wiki("Norfolk_four-course_system"), wiki("Root_nodule"), wiki("Crop_rotation")]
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
                plates: ["study:grain-2", "archive:millstones", "study:wind-1"],
                caution: "Fine flour dust hanging in the air near a flame can explode. Keep mill floors swept.",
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
                connection: "Pack conditioned fruit in clean airtight containers, label the date and keep it cool, dry and dark.",
                sources: [
                  {"title":"University of Illinois Extension · Preserving apples","url":"https://extension.illinois.edu/food-preservation/apples"},
                  {"title":"University of Illinois Extension · Apple-drying instructions","url":"https://extension.illinois.edu/sites/default/files/fill_your_pantry_preserving_apples_handout_questions.pdf"},
                  {"title":"National Center for Home Food Preservation · Dried fruit storage","url":"https://nchfp.uga.edu/how/dry/general-information-drying/packaging-and-storing-dried-foods/"}
                ]
              },
              {
                id: "food-1",
                title: "Sauerkraut",
                subtitle: "How cabbage changes in brine",
                paragraphs: [
                  "Inside a traditional crock, shredded cabbage releases juice when salted and packed. A food-safe weight keeps the shreds beneath the brine. Lactic acid bacteria turn some of the cabbage sugars into acid. This accounts for the characteristic sourness. The recipe controls the amounts and conditions on which the process depends.",
                  "For home preparation use the complete USDA-tested cabbage recipe linked here. It specifies canning or pickling salt, a vegetable weight, compatible containers and the relationship between temperature and fermentation time. Keep fully fermented kraut refrigerated unless it has been canned using the recipe’s separate tested process."
                ],
                noteTitle: "Read the Whole Method",
                note: "A sour taste or a few bubbles cannot establish that a batch is safe. Keep the recipe’s salt proportion and temperature range.",
                plates: ["study:food-1"],
                terms: ["lactic acid","ferment","brine"],
                sources: [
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
        intro: "With food secured, hands are free to make things. Clay becomes pots and bricks; burnt stone becomes mortar; ash and fat become soap; fleece becomes cloth; red earth becomes iron. Each material opens the door to the next. Learn to read a process as a chain of transformations and you can begin to rebuild almost any of them.",
        chapters: [
          {
            id: "clay", title: "Clay & Lime", spreads: [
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
                  "Unfired clay slumps back into mud when it gets wet. Heat it beyond about 600 degrees Celsius and its minerals change for good: the pot becomes ceramic, hard and permanent. Getting there is the potter’s gamble. Water left in the clay turns to steam as it heats, and steam trapped in a thick wall can blow it apart.",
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
                rule: { value: "600 °C", text: "Above about 600 °C clay becomes ceramic. Earthenware is usually fired between 800 and 1,100 °C." },
                terms: ["kiln", "earthenware", "ceramic"],
                sources: [wiki("Pottery"), wiki("Kiln"), wiki("Pit_fired_pottery")]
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
                sources: [wiki("Lime_mortar"), wiki("Lime_kiln"), wiki("Roman_concrete")]
              }
            ]
          },
          {
            id: "hearth", title: "Lye & Soap", spreads: [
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
            id: "textiles", title: "Threads & Cloth", spreads: [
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
            id: "iron", title: "Iron", spreads: [
              {
                id: "iron-0", title: "The Bloomery", subtitle: "Iron won without melting it",
                paragraphs: [
                  "Iron ore is rock rich in iron bound to oxygen. In a bloomery, a clay chimney about as tall as a person, ore and charcoal go in at the top while bellows blow air in near the base. Burning charcoal makes carbon monoxide, which strips oxygen from the ore. Iron gathers low in the furnace as a spongy lump called a bloom.",
                  "The furnace never melts the iron itself, which needs about 1,540 °C. The rocky impurities do melt, into a glassy slag that drains away or stays trapped in the bloom. While it is still hot, the bloom is hammered again and again to squeeze out slag and weld the iron into a bar of wrought iron."
                ],
                noteTitle: "Bog Iron", note: "Rusty lumps in wetlands, beneath orange-stained water, fed many early furnaces.",
                plates: ["study:iron-0"],
                method: { steps: [
                  "Roast the ore and break it to fingernail-sized pieces.",
                  "Preheat the furnace with charcoal alone.",
                  "Charge ore and charcoal in turn, blowing steadily for hours.",
                  "Open the base, pull the bloom and hammer it while it glows."
                ] },
                caution: "Furnaces give off carbon monoxide and molten slag. Work in the open, on dry ground.",
                see: ["fire-2"],
                terms: ["bloom", "slag", "wrought iron", "bellows", "ore"],
                sources: [wiki("Bloomery"), wiki("Bog_iron"), wiki("Wrought_iron")]
              },
              {
                id: "iron-1", title: "Hard and Tough", subtitle: "Quenching and tempering steel",
                paragraphs: [
                  "Iron with a little carbon in it is steel, and steel can be made hard. Heat a blade to a bright cherry red, plunge it into water or oil, and it becomes very hard, but as brittle as glass. A quenched chisel would shatter at its first blow. The smith’s next step trades back a little hardness for toughness.",
                  "Polish a patch of the hardened steel bright and reheat it gently. A film of oxide spreads across the surface in a sequence of colours as it warms, from pale straw through brown and purple to blue. Quench again at the colour you want. Edge tools stay hard, near straw; springs and saws are taken on to blue."
                ],
                noteTitle: "The Magnet Test", note: "At hardening heat, steel stops attracting a magnet. Quench just past that point.",
                plates: ["study:iron-1"],
                method: { steps: [
                  "Heat evenly to cherry red, until a magnet no longer clings.",
                  "Quench, moving the piece up and down in the bath.",
                  "Polish a patch bright with sand or stone.",
                  "Reheat from the thick end; quench when the edge shows your colour."
                ] },
                caution: "Hot oil can flash into flame. Quench in a metal pot and keep a lid beside it.",
                terms: ["steel", "quench", "temper"],
                sources: [wiki("Tempering_(metallurgy)"), wiki("Quenching")]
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
            id: "motion", title: "Transmitting Motion", spreads: [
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
            id: "water", title: "Water Power", spreads: [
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
            id: "steam", title: "The Steam Engine", spreads: [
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
                plates: ["archive:sun-planet", "study:steam-2"],
                caution: "A boiler whose steam cannot escape is a bomb. Fit a safety valve, and never block or weight it down."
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
                sources: [wiki("Voltaic_pile"), wiki("Alessandro_Volta")]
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
                sources: [wiki("Electromagnetic_induction"), wiki("Electric_generator"), wiki("Michael_Faraday")]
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
            id: "records", title: "Keeping Records", spreads: [
              { ref: "records-0", plates: ["met"], connection: "Writing seems to have begun as bookkeeping. Counting grain came before poetry.", terms: ["tablet", "pictograph"] },
              { ref: "records-1", plates: ["met"], terms: ["cylinder seal", "seal"] },
              { ref: "records-2", plates: ["met"], terms: ["cuneiform", "ledger"] }
            ]
          },
          {
            id: "printing", title: "Paper & Print", spreads: [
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
            id: "time", title: "Keeping Time", spreads: [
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
                  "As the Earth turns, the night sky wheels around a point above the North Pole. Polaris, the Pole Star, sits very close to that point, so it hardly moves while every other star circles it. Its height above the horizon gives your latitude: on the equator it sits on the horizon, and at the North Pole it stands overhead.",
                  "Sailors measured that angle with a quadrant, an astrolabe or a cross-staff, and later a sextant. Find Polaris by following the two outer stars of the Plough’s bowl about five times their own separation. South of the equator there is no bright pole star, and navigators used the Sun’s height at noon with tables of its seasonal path."
                ],
                noteTitle: "A Hand Measure", note: "At arm’s length, a clenched fist spans about ten degrees of sky. It makes a quick check on any instrument.",
                plates: ["study:nav-lat", "archive:navigation"],
                method: { title: "A plumb-line quadrant", steps: [
                  "Cut a quarter-circle of board; mark the arc 0° to 90°.",
                  "Hang a weighted thread from the corner.",
                  "Sight Polaris along the straight edge.",
                  "Read where the thread crosses the arc: that is your latitude."
                ] },
                terms: ["latitude", "Polaris", "quadrant", "sextant"],
                sources: [wiki("Polaris"), wiki("Quadrant_(instrument)"), wiki("Celestial_navigation")]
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
      }
    ],

    /* The front-matter checklist. Each item links to the spread that teaches it. */
    firstDays: [
      { phase: "First day", title: "Drinking water", text: "Check the local notice and use a verified safe supply.", go: "safewater-0" },
      { phase: "First day", title: "Sanitation", text: "Use designated toilets. Set up handwashing with soap.", go: "health-1" },
      { phase: "First day", title: "Shelter", text: "Choose a dry sleeping place before dusk.", go: "shelter-night" },
      { phase: "First day", title: "Fire", text: "Keep tinder dry for an outdoor fire.", go: "fire-0" },
      { phase: "First week", title: "Sickness", text: "Keep oral rehydration sachets and read their directions.", go: "health-2" },
      { phase: "First week", title: "Food", text: "Use a tested method for each food.", go: "food-0" },
      { phase: "First week", title: "Shared stores", text: "Label each lot and record what comes in and goes out.", go: "mill-store" },
      { phase: "First week", title: "Repairs", text: "Give each fault an owner and a next check.", go: "mill-maintenance" },
      { phase: "First season", title: "Seed", text: "Set aside and label sound seed for the next sowing.", go: "grain-0" },
      { phase: "First season", title: "Apprentices", text: "Teach a second keeper and watch a fresh attempt.", go: "mill-apprentice" }
    ],

    /* Words for the index. Pages are found by searching each spread's text. */
    indexTerms: ["alkali", "anchorage", "aqueduct", "arch", "astrolabe", "barley", "bedstone", "bellows", "bloom", "boil", "brick", "brine", "cantilever", "carbon monoxide", "carding", "cell", "centring", "chaff", "charcoal", "cholera", "chronometer", "clinker", "clover", "coil", "compass rose", "compositor", "condenser", "crank", "cuneiform", "daub", "deckle", "dehydration", "earthenware", "escapement", "fantail", "ferment", "flail", "flow", "flywheel", "folio", "forme", "gear", "generator", "glycerol", "gnomon", "head", "headrace", "hopper", "kiln", "kindling", "lactic acid", "latitude", "latrine", "legume", "line shaft", "longitude", "loom", "lye", "magnet", "meridian", "mortar", "nitrogen", "ore", "pendulum", "piston", "Polaris", "polder", "portolan", "potash", "prime mover", "quadrant", "quarto", "quench", "quicklime", "runner", "saponification", "schmutzdecke", "scurvy", "seal", "seed drill", "slag", "soap", "spindle", "spur wheel", "strake", "sundial", "suspension", "tailrace", "tallow", "tapestry", "temper", "thatch", "threshing", "tinder", "turbine", "type", "warp", "watermark", "wattle", "weft", "winnow", "wrought iron", "zinc"]
  };
})();
