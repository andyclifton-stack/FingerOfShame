// Plates retain the historical source and credit even when a printed border is trimmed.
window.ARCHIVE_PLATES = (() => {
  const mirror = "https://www.mirrorservice.org/sites/ftp.ibiblio.org/pub/docs/books/gutenberg/";
  const makeBook = (title, author, id) => ({
    title, credit: author + " · Project Gutenberg",
    url: mirror + id.slice(0, -1).split("").join("/") + "/" + id + "/" + id + "-h/" + id + "-h.htm",
    rights: "Public-domain historical illustration"
  });
  const trades = makeBook("The Boy’s Book of Trades (1866)", "George Routledge and Sons", "69841");
  const mechanics = makeBook("Mechanics (1922)", "A. Russell Bond", "49445");
  const stories = makeBook("Stories of Useful Inventions (1911)", "S. E. Forman", "41219");
  const sketchbook = makeBook("The Engineer’s Sketch-Book (1902)", "Thomas Walter Barber", "58391");
  const ceramics = makeBook("History of Ancient Pottery, volume I (1905)", "H. B. Walters", "48154");
  const atlas = makeBook("Narrative and Critical History of America, volume II (1886)", "Justin Winsor, editor", "50883");
  const paper = makeBook("The Manufacture of Paper (1908)", "R. W. Sindall", "46449");
  const binding = makeBook("Bookbinding, and the Care of Books (1910 printing)", "Douglas Cockerell, with drawings by Noel Rooke", "26672");
  const railway = makeBook("The American Railway (1889)", "Charles Scribner’s Sons", "54383");
  const engines = makeBook("The Steam Engine Explained and Illustrated (1840)", "Dionysius Lardner", "42602");
  const clocks = makeBook("Time and Its Measurement (1909)", "James Arthur", "44838");
  const shelters = makeBook("Shelters, Shacks and Shanties (1914)", "D. C. Beard", "28255");
  const ramelli = {
    title: "Le diverse et artificiose machine (1588)", credit: "Agostino Ramelli · Courtesy of Science History Institute",
    url: "https://digital.sciencehistory.org/works/kk91fk80h", rights: "Public Domain Mark 1.0"
  };
  function met(title, credit, number) {
    return {title, credit, url: "https://www.metmuseum.org/art/collection/search/" + number, rights: "Public domain · The Met Open Access"};
  }
  function plate(id, title, description, book, anchor = "") {
    return {id, title, description, src: "assets/archive/" + id + ".webp", sourceTitle: book.title,
      sourceUrl: book.url + (anchor ? "#" + anchor : ""), credit: book.credit, rights: book.rights};
  }
  return [
    plate("waterwheel", "The mill by the bridge", "An outdoor waterwheel turns beside the mill wall. The stone bridge and trees establish the scale of the machinery.", trades, "illus198"),
    plate("ramelli-mill", "Ramelli’s double mill", "The cutaway shows a single installation designed for both grinding grain and sawing stone. Ramelli published the design in Paris in 1588.", ramelli),
    plate("wheel-types", "Three waterwheel sections", "From left to right, an undershot wheel, an overshot wheel and a breast wheel. Each meets the water at a different height.", mechanics, "Page_77"),
    plate("turbine", "Water through a runner", "Two plan views compare inward and outward flow. The arrows show the route taken by water between the curved blades.", mechanics, "Page_82"),
    plate("windmill", "The Windmill, Amsterdam", "Rembrandt etched a mill on Amsterdam’s city wall in 1641. Its owner, the leatherworkers’ guild, used it to soften tanned hides.", met("The Windmill (1641)", "Rembrandt van Rijn · The Metropolitan Museum of Art, gift of Felix M. Warburg and his family, 1941", "364149")),
    plate("millstones", "The miller’s hopper", "The hopper sits above the stones, which work inside the round wooden casing. The engraving cuts the view close to the grain feed.", trades, "illus199"),
    plate("wind-machinery", "Wind and feathering mechanisms", "A millwright’s reference sheet compares sail arrangements, turntables and mechanisms for altering blade angle.", sketchbook, "Plate102"),
    plate("gears", "A millwright’s gear patterns", "The tooth profiles and paired gears show how two rotating parts can meet, engage and carry a load.", sketchbook, "Plate86"),
    plate("lathe", "A foot-driven pole lathe", "The treadle pulls a cord round the work. The spring of the overhead pole winds the cord back for the next stroke.", mechanics, "Page_43"),
    plate("bridge", "Ponte Sant’Angelo, Rome", "Piranesi drew the bridge arches spanning the Tiber, with Castel Sant’Angelo at the right. The etching dates to about 1754.", met("The Bridge and Castel S. Angelo (c. 1754)", "Giovanni Battista Piranesi · The Metropolitan Museum of Art, The Elisha Whittelsey Collection, 1959", "365057")),
    plate("arch", "A Roman masonry arch", "Wedge-shaped stones trace a curve above the opening. The ring of masonry bears against its two supports.", stories, "Page_134"),
    plate("steam", "The Newcomen engine", "A diagram links the rocking beam, cylinder and pump rod. The beam crosses the top of the engraving like a seesaw.", stories, "Page_63"),
    plate("water-clock", "Ctesibius’s water clock", "An illustrator reconstructed the relationship between the vessel, float, indicator and rotating scale of the ancient clock.", mechanics, "Page_61"),
    plate("pendulum", "A pendulum escapement", "The pallets of the anchor rock alternately against the teeth of the escape wheel, allowing the gear to advance in small steps.", mechanics, "Page_73"),
    plate("pottery", "Inside the potter’s workshop", "Drawings after two painted vessels preserve scenes of work. The lower image shows the furniture and people in a pottery.", ceramics, "fig067"),
    plate("hydria", "A painted water jar", "The two side handles of the Meidias hydria frame its painted body. The tall rear handle rises behind its neck.", ceramics, "pl41"),
    plate("spinning", "Spinning at a wheel", "A spinner works beside a large drive wheel. Drawing out the fibres and adding twist produces a continuous thread.", trades, "illus166"),
    plate("loom", "Weaving by hand", "A weaver sits within the timber frame of the loom. The warp runs beneath the shafts in front of the bench.", trades, "illus164"),
    plate("jacquard", "A Jacquard loom", "The pattern mechanism sits above the loom. The long harness connects its selections to the threads below.", stories, "Page_121"),
    plate("printing", "The hand press", "The platen, bed and hinged frames of a hand press are shown separately enough to follow a sheet into the machine.", stories, "Page_220"),
    plate("scribes", "A room for copying books", "This historical illustration pictures a small group of scribes preparing manuscripts, each with a writing surface and a separate task.", stories, "Page_217"),
    plate("sailing", "A cross-Channel sailing vessel", "A square sail fills the centre of a historical artist’s rendering of the Norman crossing of 1066.", stories, "Page_174"),
    plate("navigation", "A mariner’s astrolabe", "The instrument hangs from a ring. A rotating sight crosses its graduated circle to read the altitude of a celestial body.", atlas, "i97"),
    plate("chart", "Tabula Terre Nove", "In this reproduction of a 1513 map, the coastline and names make the shore legible to the reader.", atlas, "i112"),
    plate("grain", "Harvest in a cornfield", "A rural engraving shows the gathering of cut grain in the field. The binder works beside loose stalks and a standing sheaf.", trades, "illus210"),
    plate("carpentry", "At the carpenter’s bench", "Carpenters work under an open timber roof. The long bench supports a piece while a worker shapes it.", trades, "illus027"),
    plate("brickmaking", "The brickfield", "An open-sided shelter protects work at a brickfield. Stacks of bricks and kiln buildings stand beyond it.", trades, "illus001"),
    plate("masonry", "The stonemasons’ yard", "Workers shape masonry laid out at working height. Heavy blocks on the ground show the material before finishing.", trades, "illus008"),
    plate("timber-house", "A timber-framed street front", "The gable exposes the pattern of the timber frame. Its enclosed panels form the face of the upper storey.", stories, "Page_137"),
    plate("factory-loom", "A powered Jacquard loom", "An early workshop photograph shows a loom and its card mechanism. The belt of cards holds the sequence for a woven pattern.", mechanics, "i224"),
    plate("water-lift", "A chain of water pots", "This photograph shows an Egyptian installation for lifting water in a chain of containers. The water emerges at a higher level.", mechanics, "i32a"),
    plate("papermaking", "Mould and deckle", "The removable deckle defines the edge of the wet sheet. The mesh supported by the mould lets water escape while fibres collect at its surface.", paper, "Fig_14"),
    plate("book-folding", "A sheet for an octavo", "An imposition diagram shows the positions and orientations of sixteen pages across both sides of a sheet. Folding brings the numbers into reading order.", binding, "Fig_3"),
    plate("cantilever", "Cantilever arms under construction", "The work platforms advance above the partially built bridge. The gap between the two projecting structures has yet to be closed.", railway, "Page_37"),
    plate("suspension", "Towers at Niagara", "The cables of the Niagara suspension bridge pass over stone towers on the banks. Suspended vertical elements support the deck below.", railway, "Page_82"),
    plate("sun-planet", "Sun-and-planet wheels", "Lardner’s diagram shows the connecting rod bringing the planet gear around the shaft gear to turn the flywheel.", engines, "Fig032"),
    plate("sundial", "A horizontal garden dial", "At the centre, the gnomon rises above the numbered dial. The hour lines are laid out for a specified latitude.", clocks, "fig-4"),
    plate("seed-drill", "A seed drill in several views", "An eighteenth-century plate shows the assembled drill and details of its working parts. A hopper feeds the outlets as the wheels advance.", {
      title: "Horse-Hoeing Husbandry, eighteenth-century plate", credit: "Jethro Tull · Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Jethro_Tull_seed_drill_(1762).png", rights: "Public Domain Mark 1.0"
    }),
    plate("chronometer", "Inside Harrison’s timekeeper", "A plate published in 1767 shows separate views of the watch mechanism. The arrangement of parts can be compared across the drawings.", {
      title: "The Principles of Mr. Harrison’s Time-Keeper (1767)", credit: "John Harrison · Library of Congress, Prints and Photographs Division",
      url: "https://www.loc.gov/item/2006691764/", rights: "Public-domain engraving"
    }),
    plate("threshing", "Man threshing wheat", "A farm worker lifts a jointed flail above cut stalks. The print captures the upward motion just before the beater falls.", met("Man Threshing Wheat (1853)", "Jacques-Adrien Lavieille after Jean-François Millet · The Metropolitan Museum of Art, Harris Brisbane Dick Fund, 1927", "371535")),
    plate("thatch", "Laying a roof of thatch", "A 1914 drawing sets the roof beside smaller views of the straw bundles, the fastenings and the overlapping layers.", shelters, "Fig_57")
  ];
})();
