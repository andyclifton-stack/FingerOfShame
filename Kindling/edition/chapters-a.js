/* Original field-guide text. Sources are attached to the spreads they inform. */
window.CHAPTERS_A = (() => {
  const reference = (title, url) => ({ title, url });
  const nps = "https://www.nps.gov/";
  const museum = "https://collection.sciencemuseumgroup.org.uk/objects/";
  const greenwich = "https://www.rmg.co.uk/stories/time/";
  const sources = {
    water: reference("Lowell National Historical Park · Water Power", nps + "articles/lowell-handbook-waterpower.htm"),
    head: reference("National Renewable Energy Laboratory · Flow and Head", "https://www.energy.gov/documents/28assessingresourcespdf"),
    race: reference("Lowell National Historical Park · The Canal System", "https://home.nps.gov/articles/lowell-handbook-lowells-canals.htm"),
    layout: reference("National Park Service · Inside the Boott Mills", nps + "articles/building-america-s-industrial-revolution-the-boott-cotton-mills-of-lowell-massachusetts-teaching-with-historic-places.htm"),
    turbines: reference("Lowell National Historical Park · Water Power in the Mills", nps + "lowe/learn/historyculture/water-power-in-the-mills.htm"),
    wind: reference("Burwell Museum & Windmill · How the Mill Works", "https://burwellmuseum.org.uk/about/mill-works/"),
    stones: reference("Tring Local History Museum · The Windmill Machinery", "https://tringlocalhistorymuseum.org.uk/morehistory/Windmills/c_chapter_03.htm"),
    polders: reference("World Heritage Kinderdijk · Windmills and Pumping Stations", "https://kinderdijk.nl/en/windmills-pumping-stations/"),
    gears: reference("National Trust · White Mill Heritage Record", "https://heritagerecords.nationaltrust.org.uk/HBSMR/MonRecord.aspx?uid=MNA138800"),
    pole: reference("Science Museum Group · A Whitechapel Pole Lathe", museum + "co46289/wooden-pole-lathe"),
    lathe: reference("Science Museum Group · Eighteenth-Century Turning Lathe", museum + "co47975/turning-lathe"),
    arch: reference("Pont du Gard · The History of the Aqueduct", "https://pontdugard.fr/en/discover/history"),
    voussoir: reference("Pennsylvania Department of Transportation · Stone Arch Bridges", "https://www.pa.gov/content/dam/copapwp-pagov/en/penndot/documents/programs-and-doing-business/cultural-resources/documents/stone-arch-bridge-maintenance-manual.pdf"),
    cantilever: reference("The Forth Bridges · The Human Cantilever", "https://www.theforthbridges.org/visit-the-forth-bridges/forth-bridges-trail/forth-bridges-viewpoint/"),
    forth: reference("The Forth Bridge · World Heritage Nomination", "https://www.theforthbridges.org/media/rvrb40ql/forth-bridge-world-heritage-nomination-document.pdf"),
    suspension: reference("Golden Gate Bridge District · Anatomy of a Suspension Bridge", "https://www.goldengate.org/exhibits/how-the-bridge-spans-the-golden-gate/"),
    newcomen: reference("Science Museum Group · Newcomen Atmospheric Engine", museum + "co50900/newcomen-atmospheric-engine"),
    condenser: reference("Science Museum Group · Watt’s Second Condenser", museum + "co50928/watts-second-separate-condenser-1765"),
    planet: reference("Science Museum Group · Boulton and Watt Engine Model", museum + "co50950"),
    gearing: reference("Science Museum Group · Sun and Planet Gearing", museum + "co51167/model-of-sun-and-planet-gearing"),
    sundial: reference("Horniman Museum · The Sundial Trail", "https://www.horniman.ac.uk/plan-your-visit/around-the-horniman/sundial-trail/"),
    sun: reference("NASA · The Sundial", "https://cdaweb.gsfc.nasa.gov/pub/documents/archived_websites/pwg.gsfc.nasa.gov/stargaze/Sundial.htm"),
    clock: reference("NIST · From Sundials to Atomic Clocks", "https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nbsmonograph155.pdf"),
    pendulum: reference("NIST · Measuring Time and Frequency", "https://tf.nist.gov/general/pdf/2835.pdf"),
    longitude: reference("Royal Museums Greenwich · What Is Longitude?", greenwich + "what-longitude"),
    harrison: reference("Royal Museums Greenwich · Harrison’s Timekeepers", greenwich + "harrisons-clocks-longitude-problem")
  };
  function spread(title, subtitle, paragraphs, noteTitle, note, figureTitle, figureText, references) {
    return { title, subtitle, paragraphs, noteTitle, note, figureTitle, figureText, sources: references };
  }
  return [
    {
      id: "water", title: "Water Power", shortTitle: "Water", spreads: [
        spread("The Waterwheel", "Harnessing the work of a falling stream", [
          "A sack of grain stands at the mill door. Outside, water spills from a wooden trough and fills the buckets of a great wheel. A shaft turns through the wall. Inside, the upper millstone begins to move.",
          "Two things govern the power available from the stream. Flow is the amount of water passing each second. Head is the height through which it falls. A small stream with a good drop can rival a broad one on flatter ground. Gears carry the wheel’s motion to the stones."
        ], "Reading a Mill Site", "Look for two water levels. Their difference tells you how much fall the mill could use.", "Water Into Work", "Follow the water to the rim, then follow the shaft through the wall. Water and motion leave the wheel by different routes.", [sources.water, sources.head]),
        spread("The Millrace", "A river given a second course", [
          "Trace a mill upstream and its machinery begins well outside the building. A channel called the headrace borrows water from higher ground and carries it beside the river. At the mill the two levels part company. Water drops through the machinery and returns downstream by a tailrace.",
          "At Lowell in Massachusetts, the canal map reads like a diagram of the city’s working day. Branches supplied whole groups of textile mills. Some wheels used one stage of the fall and discharged into a lower canal, leaving another drop for the next mill. The same water could do a second shift."
        ], "A Clue on the Map", "Two parallel blue lines may mark the original river and the gentler course cut for the mill.", "Two Levels of Water", "The useful drop is the difference between the incoming and outgoing water levels at the mill.", [sources.race, sources.layout]),
        spread("Inside the Turbine", "A wheel small enough to hide beneath a mill", [
          "The old wheel announced itself with a turning rim and dripping buckets. Its successor could disappear beneath the floor. A turbine guides water among curved blades fastened around a shaft. The passing water changes direction and pushes the runner round. Above the floor, the machinery still receives rotary power.",
          "At the Suffolk Mills in Lowell, replacement turbines installed in 1897 occupied about half the space of their predecessors while delivering comparable power. Two could fit in a single wheel pit. A later step coupled turbines to generators, letting a wire carry power beyond the reach of the old shafts and belts."
        ], "The Runner", "Turbine vocabulary calls the blade-bearing part that rotates the runner. Fixed guides steer the incoming water.", "Curved Blades", "A turbine extracts energy as its passages turn the water and the water turns the runner.", [sources.turbines, sources.water])
      ]
    },
    {
      id: "wind", title: "Wind Power", shortTitle: "Wind", spreads: [
        spread("Facing the Wind", "The tower that turns only its hat", [
          "Watch a tower mill through a change of weather. Its body stays planted while the cap and the great sails turn together to meet the wind. At Stevens’ Mill in Burwell a small, six-bladed wheel at the rear does the steering. A crosswind catches this fantail and slowly brings the cap round.",
          "Inside the cap, the sails drive a near-horizontal windshaft. A wheel on that shaft engages a second gear at the top of an upright shaft. Follow that shaft down through the tower and you meet the machines it serves, from the revolving stones to the hoist that lifts heavy sacks of grain."
        ], "Spot the Fantail", "Look behind the cap for a little fan set at right angles to the main sails.", "A Turning Cap", "The main sails collect power. On a fantail mill, the small rear wheel keeps those sails facing the wind.", [sources.wind, sources.stones]),
        spread("Between the Millstones", "The journey from grain to meal", [
          "The miller empties grain into a hopper. A little trough called the shoe shakes kernels into the eye, a hole in the upper stone. This runner turns over a fixed bedstone. Grain travels outward between their dressed faces and emerges round the rim as meal inside a wooden case.",
          "On the mill floor, a small adjustment changes what comes out of the sack chute. The miller can vary the feed and the clearance between the stones. The machinery also makes its own music. On a traditional mill the shoe chatters against a revolving fitting, keeping the grain trickling into the eye."
        ], "Read the Route", "Grain enters at the centre of the pair. Meal leaves around the circumference.", "Runner and Bedstone", "The stationary lower stone and turning upper stone enclose a shallow, grooved grinding surface.", [sources.stones, sources.wind]),
        spread("Draining the Polder", "When the windmill lifts water", [
          "At Kinderdijk in the Netherlands, a miller’s work might leave no flour on the floor. Here the wind worked a lifting wheel that moved drainage water towards a higher basin. The fields lay below the level where water could easily leave by itself. Their harvest depended on lifting water out.",
          "Look at the row of eight Nederwaard mills built in 1738. They stand slightly staggered so one has a better chance of catching wind past its neighbour. The basin gave water somewhere to wait before it could pass into the river. Mills, embankments and water levels belong on the same map."
        ], "Polder", "A polder is land enclosed and managed so that the water level within it can be controlled.", "A Mill for Drainage", "Wind drives the lifting machinery. The higher basin provides temporary storage before discharge to the river.", [sources.polders])
      ]
    },
    {
      id: "motion", title: "Transmitting Motion", shortTitle: "Motion", spreads: [
        spread("Counting Teeth", "How a mill changes speed", [
          "At Burwell the great spur wheel carries 138 wooden cogs. A smaller wheel beside it, the stone nut, carries 24 metal teeth. Each tooth arriving on the big wheel advances a tooth on the small one. For every turn of the spur wheel, the stone nut turns five and three-quarter times.",
          "That little arithmetic tells you something you cannot see in a still drawing. A large wheel driving a small one gains speed and gives up turning force. Reverse the pair and the trade reverses. Millwrights could choose the speed of the stones without asking the wind to blow at a different rate."
        ], "A Millwright’s Sum", "138 ÷ 24 = 5¾. The same number of teeth must pass the point of contact on both wheels.", "The Spur Wheel", "Interlocking teeth exchange motion. Tooth counts reveal the speed ratio even when the gears stand still.", [sources.wind, sources.gears]),
        spread("The Line Shaft", "Distributing power across a room", [
          "Imagine one engine in the basement and a floor full of looms overhead. A line shaft carried rotation along the ceiling. Belts dropped from pulleys on that shaft to the machines beneath. Look up in an old workshop photograph and the apparent tangle often resolves into rows, one belt for each machine.",
          "At Lowell, Paul Moody developed a belt-and-pulley system for the mills in 1828. Leather belts made a smoother connection than long trains of meshing gears. They also left a signature in the architecture. The route from the prime mover to the farthest machine ran through floors, between columns and over the workers’ heads."
        ], "Prime Mover", "The prime mover is the original source of mechanical motion, such as a wheel or an engine.", "Power Along the Ceiling", "The shaft carries rotation along a row. A belt takes a share down to a particular machine.", [sources.layout, sources.turbines]),
        spread("The Treadle Lathe", "A foot supplies motion while two hands guide the cut", [
          "In a pole lathe the turner presses a treadle. A cord wrapped round the work pulls tight and bends a springy pole overhead. Release the pedal and the pole pulls the cord back, reversing the work. The turner cuts on the working stroke and eases the tool away on the return.",
          "A crank and flywheel changed that rhythm. The crank turns the rise and fall of the treadle into rotation, and the spinning wheel carries the movement past the ends of each stroke. A surviving eighteenth-century lathe in the Science Museum collection has a flywheel cut from one piece of timber."
        ], "A Flywheel’s Job", "Stored energy in a spinning wheel helps the mechanism carry on between individual pushes.", "Two Kinds of Rotation", "The pole lathe alternates direction. The flywheel lathe can keep the work turning the same way.", [sources.pole, sources.lathe])
      ]
    },
    {
      id: "bridges", title: "Spanning Rivers", shortTitle: "Bridges", spreads: [
        spread("The Stone Arch", "A crossing held together by compression", [
          "Follow the joints around a stone arch. Each wedge leans on its neighbours, carrying the load outwards and down towards the supports at either side. The opening below stays clear. In a long arcade, neighbouring arches push against the piers between them, while the ends need firm ground to receive the thrust.",
          "The Roman Pont du Gard carried water high above the river Gardon on three storeys of arches. The aqueduct route from the spring near Uzès to Nîmes extended roughly fifty kilometres, with an average fall of only about a quarter of a metre per kilometre. The great height kept a remarkably gentle slope."
        ], "Read the Silhouette", "At the Pont du Gard, the water channel follows the top of the structure.", "An Arch in Compression", "The curve allows stone to carry much of the load by pushing from block to block.", [sources.arch, sources.voussoir]),
        spread("The Cantilever", "Arms reaching out across the water", [
          "A cantilever projects beyond its support. In Scotland’s Forth Bridge, great steel arms reach out from the towers to carry shorter suspended spans between their tips. Follow one tower upwards from the water. The arms that extend on either side help explain the extraordinary width of its base.",
          "An 1887 photograph made the arrangement memorable. Two seated men represented towers, with weights outside them and the Japanese engineer Kaichi Watanabe suspended between them. Watanabe later supervised work on one of the towers. In the picture, the span that bears his weight rests on the extended arms to either side."
        ], "Find the Joint", "A short span between projecting arms can look like a small bridge carried by two much larger ones.", "The Balanced Arms", "A cantilever carries a load at a distance from its support, creating a turning effect at that support.", [sources.cantilever, sources.forth]),
        spread("The Hanging Road", "Tracing a traveller’s weight from deck to ground", [
          "Stand on a suspension bridge and trace the weight of a passing cart. The deck receives it first. Vertical hangers carry it to curving main cables, and those cables cross the tops of the towers. The towers carry load downwards, while the anchorages at the ends resist the cables’ pull.",
          "On the Golden Gate Bridge the trusses along the roadway have a job of their own. Their triangles stiffen the deck between the places where it hangs from the cables. Seen from far away, the main cable draws one long curve. Seen from the footway, the crossing breaks into many small repeated supports."
        ], "Suspension or Cable-Stayed?", "Vertical hangers leading up to a sweeping main cable are a familiar sign of a suspension bridge.", "The Load Path", "Deck, hangers, cables, towers and anchorages all contribute to carrying the crossing.", [sources.suspension, sources.cantilever])
      ]
    },
    {
      id: "steam", title: "The Steam Engine", shortTitle: "Steam", spreads: [
        spread("The Atmospheric Engine", "Letting the weight of the air do a stroke of work", [
          "A Newcomen engine looks like a seesaw built into a house. At one end of the overhead beam hang long pump rods descending into a mine. At the other, a piston travels in a cylinder. Steam fills the space below it. When the steam condenses, the pressure beneath the piston falls.",
          "Ordinary air pressing on the piston now pushes it down, lifting the pump rods at the far end of the beam. Their weight helps return the beam for another stroke. A surviving engine built in 1791 preserves the arrangement in iron. Earlier builders often made the great rocking beam from timber."
        ], "Why “Atmospheric”?", "Air pressure outside the cylinder supplies the power stroke when condensation lowers the pressure inside.", "The Rocking Beam", "The beam transfers the piston’s downward movement to an upward movement of the pump rods.", [sources.newcomen]),
        spread("The Separate Condenser", "Giving heat and cold their own chambers", [
          "An early steam cylinder spent each working cycle doing two contrary jobs. It filled with hot steam, then cooled as the steam condensed. Fresh steam met cold metal on the next stroke and part of it immediately turned back into water. Fuel was being spent warming the same cylinder wall again and again.",
          "James Watt gave condensation a chamber of its own. Steam could pass out of the working cylinder to a cooler vessel while the cylinder stayed warm. A small 1765 model in the Science Museum collection records the experiment. Its altered parts and pasteboard seal show the idea in the awkward stage of becoming a machine."
        ], "A Useful Question", "In a machine that repeats a cycle, look for something repeatedly warmed, lifted or accelerated without doing useful work.", "Heat Kept Apart", "Keeping the working cylinder warm reduces the steam lost to condensation on its walls.", [sources.condenser]),
        spread("From Beam to Flywheel", "Teaching a pump engine to drive a workshop", [
          "A pump is content with an upstroke and a downstroke. A mill shaft needs to go round. Boulton and Watt engines could couple a rocking beam to a wheel by means of sun-and-planet gearing. A toothed wheel carried by the connecting rod travelled around a gear on the drive shaft.",
          "The flywheel carried rotation through the uneven parts of the stroke. Once the shaft turned steadily, a workshop could draw power from it for many different tasks. A surviving model from around 1800 includes a circular saw, a small accessory that makes the point more clearly than the engine alone."
        ], "Turning a Corner", "Read an engine drawing from the piston to its load. The change from a straight stroke to rotation happens in between.", "Sun and Planet", "The travelling gear and the shaft gear convert the beam’s repeated strokes into rotary motion.", [sources.planet, sources.gearing])
      ]
    },
    {
      id: "time", title: "Keeping Time", shortTitle: "Time", spreads: [
        spread("Reading the Sun", "A shadow gives the day a scale", [
          "On a clear day a post and its shadow make an observatory. A sundial gives the shadow an edge to follow, the gnomon, and a surface marked with hours. As Earth turns, the shadow moves across the marks. The instrument gives the time for the place where it stands.",
          "In London’s Horniman Gardens different dials give this familiar idea quite different forms. One lets a line of light through a slit at solar noon. Another casts a thin shadow across a circular scale. Comparing them reveals a choice every dial maker faces. First decide exactly which edge, line or spot the reader should follow."
        ], "Local Noon", "Solar noon occurs when the Sun crosses the local meridian. Its clock time varies with place and date.", "A Shadow as a Pointer", "A dial can turn the movement of either a dark edge or a narrow patch of light into a reading.", [sources.sundial, sources.sun]),
        spread("The Pendulum Clock", "Counting swings one tooth at a time", [
          "A clock needs a dependable beat and a way to count it. In a pendulum clock a falling weight can supply the energy. The escapement lets the gear train advance in small steps and gives the pendulum gentle impulses. Hands on the dial report how many of those steps have passed.",
          "For small swings the pendulum’s length sets its rhythm. Make it longer and each swing takes more time. Temperature can therefore matter to a clock even in a quiet room. A metal rod lengthens as it warms. Precision makers devised arrangements of different metals to keep the effective length steadier through the seasons."
        ], "The Tick", "The escapement alternately catches and releases the moving train. The familiar ticking sound comes from those contacts.", "An Oscillator and a Counter", "The pendulum supplies the rhythm. The geared wheels count swings and move the hands.", [sources.clock, sources.pendulum]),
        spread("Longitude at Sea", "Carrying a distant noon aboard a ship", [
          "A navigator at sea can mark local noon as the Sun reaches its highest daily altitude. A clock set to a known meridian preserves a second time, the hour at home. Once both readings refer to the same kind of solar time, their difference gives longitude. One hour corresponds to fifteen degrees of the turning Earth.",
          "The challenge was taking a steady clock aboard a moving ship. John Harrison’s fourth marine timekeeper resembled a large pocket watch and beat five times per second. His son William carried it on a voyage to Jamaica in 1761. A comparison between an observation and a remembered time had become a practical navigational measurement."
        ], "A Clock as a Map", "A four-minute time difference corresponds to one degree of longitude. The ground distance changes with latitude.", "The Travelling Clock", "A marine timekeeper preserves the time at a reference meridian while the ship changes longitude.", [sources.longitude, sources.harrison])
      ]
    }
  ];
})();
