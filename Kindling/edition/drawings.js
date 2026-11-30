/* New explanatory drawings for this edition, in the manner of the field edition's studies.
   Every figure uses a 400 × 310 plate. */
window.DRAWINGS = (() => {
  const ink = "#463e30", light = "#938773", ochre = "#a76534", wash = "#c9b996", pale = "#ece2cb",
        earth = "#e3d6ba", water = "#b7c6bf", waterDeep = "#8fa7a0", ember = "#c0612f";
  const d = {};
  const r = n => Math.round(n * 10) / 10;
  const path = (p, s = ink, w = 1.7, f = "none", x = "") => `<path d="${p}" stroke="${s}" stroke-width="${w}" fill="${f}" ${x}/>`;
  const line = (x1, y1, x2, y2, s = ink, w = 1.7, x = "") => path(`M${r(x1)} ${r(y1)} L${r(x2)} ${r(y2)}`, s, w, "none", x);
  const circle = (cx, cy, rad, s = ink, w = 1.7, f = "none") => `<circle cx="${r(cx)}" cy="${r(cy)}" r="${rad}" stroke="${s}" stroke-width="${w}" fill="${f}"/>`;
  const ellipse = (cx, cy, rx, ry, s = ink, w = 1.7, f = "none") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" stroke="${s}" stroke-width="${w}" fill="${f}"/>`;
  const rect = (x, y, w, h, s = ink, sw = 1.7, f = "none", rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" stroke="${s}" stroke-width="${sw}" fill="${f}"/>`;
  const poly = (pts, s = ink, w = 1.7, f = "none") => `<polygon points="${pts.map(p => p.map(r).join(",")).join(" ")}" stroke="${s}" stroke-width="${w}" fill="${f}"/>`;
  const label = (x, y, t, a = "middle", c = ink, size = 17, extra = "") =>
    `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" stroke="none" font-family="Cormorant, Georgia, serif" font-weight="600" font-size="${size}" ${extra}>${t}</text>`;
  const note = (x, y, t, a = "middle") => label(x, y, t, a, light, 16, 'font-style="italic"');
  const leader = p => path(p, light, 1);
  const dot = (x, y, c = ink, rad = 2.2) => circle(x, y, rad, c, 0, c);
  const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  function arrow(x1, y1, x2, y2, c = ochre, w = 2) {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 7 + w;
    const foot = s => [x2 - h * Math.cos(a + s * .45), y2 - h * Math.sin(a + s * .45)];
    return line(x1, y1, x2, y2, c, w) + poly([[x2, y2], foot(-1), foot(1)], c, 1, c);
  }
  function curveArrow(p, endFrom, endTo, c = ochre, w = 2) { // a curved shaft plus a head pointing along its final tangent
    return path(p, c, w) + arrow(endFrom[0], endFrom[1], endTo[0], endTo[1], c, w).replace(/<path[^>]*\/>/, "");
  }
  const ground = (x1, x2, y) => line(x1, y, x2, y) + rep(Math.floor((x2 - x1) / 9), i => line(x1 + 4 + 9 * i, y + 1, x1 + 9 * i, y + 7, light, .9));
  const flame = (x, y, s = 1) => path(`M${x} ${y} q${-9 * s} ${-14 * s} ${-2 * s} ${-30 * s} q${2 * s} ${10 * s} ${8 * s} ${12 * s} q${3 * s} ${-12 * s} ${-1 * s} ${-22 * s} q${16 * s} ${14 * s} ${8 * s} ${40 * s} Z`, ochre, 1.4, "#e2b07c");
  const wisp = (x, y, h = 40) => path(`M${x} ${y} q-8 ${-h / 4} 0 ${-h / 2} q8 ${-h / 4} 0 ${-h / 2}`, light, 1.2);
  const stipple = (x, y, w, h, n, c = light, seed = 1) => {
    let s = seed, out = "";
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) out += dot(r(x + rnd() * w), r(y + rnd() * h), c, .9);
    return out;
  };
  function add(key, title, description, body) {
    d[key] = { title, description,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 310" role="img" aria-label="${title}" preserveAspectRatio="xMidYMid meet"><title>${title}</title><desc>${description}</desc><g stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>` };
  }

  /* ── Safe water ── */
  {
    const profile = "M10 108 C90 100 150 112 210 140 S300 196 312 204 Q335 222 358 204 C370 199 380 199 390 199";
    add("sw-0", "Tracing Possible Contamination", "A well, a roof collection tank and a stream share a catchment. Runoff and seepage are possible routes of contamination. A cross-section cannot establish that a source is safe.",
      path(profile + " L390 300 L10 300 Z", "none", 0, earth) + path(profile, ink, 2.2) +
      path("M10 196 C120 194 230 202 312 210", waterDeep, 1.4, "none", 'stroke-dasharray="6 5"') +
      path("M314 205 Q335 220 356 205 Z", waterDeep, 1, water) +
      rep(6, i => line(34 + i * 22, 18 + (i % 2) * 6, 28 + i * 22, 38 + (i % 2) * 6, waterDeep, 1.2)) +
      rect(70, 100, 14, 102, ink, 1.6, pale) + rect(71.5, 186, 11, 15, "none", 0, waterDeep) +
      line(66, 100, 66, 78) + line(88, 100, 88, 78) + poly([[60, 80], [77, 68], [94, 80]], ink, 1.6, wash) +
      label(76, 58, "Well") +
      rect(128, 84, 38, 28, ink, 1.6, pale) + poly([[123, 85],[147,64],[171,85]], ink, 1.6, wash) + rect(170,96,12,18,ink,1.3,water) +
      label(217, 56, "Roof runoff") + leader("M207 63 L167 84") +
      rect(229, 124, 20, 26, ink, 1.6, pale) + line(225,124,253,120,ink,2) + rect(231,151,16,22,ink,1.2,wash) +
      label(259,105,"Waste pit") + path("M244 173 Q277 189 312 206",ochre,1.6,"none",'stroke-dasharray="3 4"') +
      arrow(302,201,314,207,ochre,1.3) + label(219,219,"Possible seepage") + label(344,249,"Stream") +
      note(198,286,"source type alone cannot establish safety"));
  }
  {
    const pot = "M58 150 L142 150 L136 220 Q100 236 64 220 Z";
    add("sw-1", "Boil, Cool and Cover", "For a boil-water notice, time the rolling boil for one minute, or three minutes above 6,500 feet. Once cooled, protect water in a clean sanitised container with a tight lid.",
      path(pot,ink,2,wash) + line(52,150,148,150,ink,3) + path("M66 162 H134",waterDeep,1.4) +
      rep(6,i=>circle(74+i*10,170+(i%2)*9,3+i%3,waterDeep,1.1)) + rep(3,i=>wisp(82+i*18,138,46)) +
      line(58,262,142,246,"#6b4f36",6) + line(58,246,142,262,"#6b4f36",6) +
      flame(86,248,.9) + flame(104,246,1.1) + flame(120,248,.85) +
      label(100,53,"Rolling boil") + label(100,79,"1 minute", "middle",ochre) +
      arrow(166,189,222,189) +
      path("M249 137 Q245 146 245 161 V241 Q246 252 255 252 H337 Q347 251 347 241 V161 Q347 146 338 137 Z",ink,2,pale) +
      rect(252,124,81,13,ink,1.7,wash,3) + line(259,151,329,151,light,1) +
      label(297,59,"Cool and cover") + leader("M300 73 V110") +
      note(200,291,"above 6,500 feet, boil for 3 minutes"));
  }
  {
    add("sw-2", "Inside a Slow Sand Bed", "At a treatment works water moves slowly through a biological layer, sand and gravel. The outlet carries it to the next treatment stage and monitoring.",
      rect(118,62,132,192,ink,2,pale) + rect(120,74,128,42,"none",0,water) +
      rect(120,119,128,95,"none",0,earth) + stipple(121,122,126,90,100,light,4) +
      rep(17,i=>circle(127+(i%8)*16,222+Math.floor(i/8)*10,5,light,1,wash)) +
      path("M120 117 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0",ochre,2.3) +
      path("M132 243 H299 V211 H334",ink,3.1) + arrow(324,211,346,211,ochre,1.8) +
      arrow(183,72,183,105,waterDeep,1.8) + arrow(183,144,183,193,waterDeep,1.8) +
      label(107,97,"Inlet water","end") + leader("M110 92 H129") +
      label(105,132,"Living layer","end") + leader("M108 128 L131 117") +
      label(102,177,"Fine sand","end") + leader("M105 173 H130") +
      label(102,232,"Gravel","end") + leader("M106 228 H124") +
      label(313,154,"To further") + label(313,181,"treatment") + leader("M319 187 V202") +
      note(200,286,"one stage in a monitored waterworks"));
  }

  /* ── Keeping well ── */
  {
    add("health-0", "A Tippy Tap", "A jug hangs from a stick between two forked posts. A cord runs from the jug to a foot pedal, so pressing the pedal tips a thin stream of water without touching the jug. Soap hangs on a string.",
      ground(30, 380, 270) + line(80, 270, 80, 84, "#6b4f36", 5) + path("M80 86 L70 64 M80 86 L90 64", "#6b4f36", 4) +
      line(300, 270, 300, 84, "#6b4f36", 5) + path("M300 86 L290 64 M300 86 L310 64", "#6b4f36", 4) +
      line(64, 72, 318, 72, "#6b4f36", 5) +
      line(174, 72, 176, 104, ink, 1.4) + line(190, 72, 192, 102, ink, 1.4) +
      path("M156 112 Q150 160 166 192 L206 192 Q224 160 214 112 Q200 100 184 102 Q166 102 156 112 Z", ink, 2, "#e7ded0") +
      path("M214 116 Q232 112 236 122", ink, 1.6) +
      path("M236 122 Q242 181 232 246", waterDeep, 2, "none", 'stroke-dasharray="1 5"') + rep(3, i => ellipse(232 + i * 2, 214 + i * 14, 2, 3.4, waterDeep, 1, water)) +
      ellipse(236, 266, 30, 7, light, 1.2, "#d9cdb2") + stipple(210, 261, 52, 9, 20, ink, 4) +
      line(162, 130, 128, 252, ink, 1.4) + line(98, 262, 160, 252, "#6b4f36", 4) + dot(98, 262, ink, 3) +
      line(268, 72, 268, 136, ink, 1.2) + rect(257, 136, 22, 15, ink, 1.4, wash, 3) +
      label(110, 136, "Jug", "end") + leader("M114 132 L152 132") +
      label(268, 172, "Soap", "middle") + label(150, 294, "Foot pedal", "middle") + leader("M140 280 L128 262") +
      label(66, 206, "Cord", "end") + leader("M69 202 L139 204") +
      label(318, 294, "Drainage stones", "middle", ink, 15) + leader("M300 282 L262 268"));
  }
  {
    // Interpretive map, deliberately without case counts or a claim to historic scale.
    add("health-1","Asking Where Water Came From","An illustrative street plan shows households that used a shared pump and a neighbouring institution supplied by its own well. It is a reading aid for Snow’s account.",
      rect(27,52,85,64,ink,1.2,earth,4)+rect(27,150,85,77,ink,1.2,earth,4)+
      rect(149,52,75,64,ink,1.2,earth,4)+rect(149,150,75,77,ink,1.2,earth,4)+
      rect(260,52,113,64,ink,1.2,earth,4)+rect(260,150,113,77,ink,1.2,earth,4)+
      path("M69 104 L69 133 H129 M183 103 L183 133 H129 M189 169 L189 136 H129",ochre,1.7,"none",'stroke-dasharray="3 4"') +
      [ [69,103],[183,103],[189,169] ].map(([x,y])=>dot(x,y,ochre,4)).join("")+
      circle(129,132,6,ink,1.5,waterDeep)+circle(316,182,6,ink,1.5,waterDeep)+
      label(128,29,"Shared pump") + leader("M128 35 V119")+
      label(314,138,"Institution") + label(315,209,"Own well","middle",ink,14)+
      label(137,253,"Homes using the pump") + leader("M87 236 L69 177 L69 111")+
      note(200,289,"illustrative street plan, not a case map"));
  }
  {
    add("health-2", "Read the Sachet, Then Measure", "The complete packet is added to the amount of safe water printed on its own label. The diagram gives no universal mixing volume.",
      poly([[47,86],[153,77],[164,205],[59,214]],ink,2,pale) +
      path("M49 96 L153 87 M58 203 L162 194",light,1.1) + label(104,133,"Oral") + label(105,154,"rehydration","middle",ink,14) + label(104,175,"salts") +
      arrow(174,153,219,153) +
      path("M238 89 H339 L332 220 Q290 232 246 220 Z",ink,2,pale) +
      path("M242 137 Q291 141 336 137 L331 218 Q290 228 247 218 Z","none",0,water) +
      path("M338 108 Q371 102 362 140 Q357 159 337 163",ink,2) + rep(4,i=>line(245,119+i*21,260,119+i*21,ink,1.2)) +
      label(105,247,"One whole sachet") + label(301,247,"Safe water") +
      note(200,285,"measure the volume specified on this pack"));
  }

  /* ── Fire ── */
  {
    add("fire-0", "The Triangle and the Lay", "Left, the fire triangle of heat, fuel and oxygen. Right, a cone of kindling over a tinder nest, with fuel wood outside and air drawn in at the base.",
      poly([[30, 236], [170, 236], [100, 114]], ink, 2.4, "#efe4cb") + flame(100, 220, 1.3) +
      label(56, 168, "Heat", "end") + label(144, 168, "Oxygen", "start") + label(100, 262, "Fuel") +
      note(100, 294, "take one away and it dies") +
      ground(212, 380, 254) + ellipse(296, 246, 24, 9, ink, 1.2, "#e8d6a6") + rep(9, i => path(`M${276 + i * 5} 246 q3 -6 6 0`, light, .9)) +
      rep(9, i => (i === 4 ? "" : line(296 + (i - 4) * 12, 252, 296 + (i - 4) * 2.2, 150, "#6b4f36", 2.2))) +
      line(232, 254, 290, 166, "#5b4330", 6) + line(360, 254, 302, 166, "#5b4330", 6) +
      arrow(214, 230, 270, 240, ochre, 1.6) + arrow(296, 146, 296, 98, ochre, 1.6) +
      label(214, 216, "Air", "start") + label(296, 88, "Heat rises") +
      label(324, 172, "Kindling", "start", ink, 16) + leader("M322 168 L309 180") +
      label(358, 212, "Fuel", "start", ink, 16) + label(358, 228, "wood", "start", ink, 16) +
      label(296, 288, "Tinder nest") + leader("M296 276 V256"));
  }
  {
    add("fire-1", "Parts of a Bow Drill", "A cord looped round a spindle turns it as the bow moves. A bearing block presses the spindle into a pit in the hearth board. Hot dust gathers in a notch and becomes an ember on a leaf.",
      rect(70, 228, 260, 18, ink, 1.8, wash) + path("M190 228 L200 246 L210 228 Z", ink, 1.2, "#f6efde") +
      ellipse(200, 262, 26, 5, ink, 1.2, "#b9b07a") + circle(200, 255, 4.5, ember, 1, "#e07b3c") + rep(3, i => wisp(194 + i * 6, 250, 18)) +
      rect(194, 112, 12, 118, ink, 1.6, "#e4d6b6") + path("M194 112 L200 104 L206 112", ink, 1.4) +
      rect(176, 88, 48, 20, ink, 1.8, wash, 5) + path("M60 160 Q195 116 340 160", "#5b4330", 3.5) +
      line(62, 160, 194, 168, ink, 1.2) + line(206, 172, 338, 160, ink, 1.2) + ellipse(200, 170, 9, 4, ink, 1.2) +
      arrow(200, 40, 200, 82, ochre, 2) + label(200, 30, "Press down") +
      arrow(140, 204, 90, 204, ochre, 1.6) + arrow(276, 204, 326, 204, ochre, 1.6) + label(115, 196, "back") + label(301, 196, "forth") +
      label(236, 84, "Bearing block", "start", ink, 16) + leader("M234 88 L222 94") +
      label(214, 192, "Spindle", "start", ink, 15) + leader("M212 188 L207 184") +
      label(64, 152, "Bow", "end", ink, 16) +
      label(108, 276, "Hearth board", "middle", ink, 16) + leader("M108 262 L108 248") +
      label(292, 276, "Notch and ember", "middle", ink, 16) + leader("M270 270 L222 260"));
  }
  {
    const rows = [[238, 84, 316, 13], [222, 98, 302, 13], [206, 116, 284, 13], [190, 140, 260, 13], [176, 164, 236, 13]];
    add("fire-2", "An Earth-Covered Clamp", "Wood is stacked in a dome round a central flue and covered with turf and earth. Small vents at the base admit just enough air for the wood to char slowly.",
      ground(30, 370, 252) + path("M46 252 Q200 54 354 252 Z", ink, 2.2, "#cbb995") +
      path("M70 252 Q200 84 330 252 Z", ink, 1.2, "#efe3c8") +
      rows.map(([y, a, b, s]) => rep(Math.floor((b - a) / s) + 1, i => (Math.abs(a + i * s - 200) < 10 ? "" : circle(a + i * s, y, 6, "#6b4f36", 1.2, "#e2cfa8")))).join("") +
      rect(192, 150, 16, 102, ink, 1.4, "#f6efde") + rep(3, i => wisp(193 + i * 7, 146, 70)) +
      arrow(28, 244, 62, 244, ochre, 1.6) + arrow(372, 244, 338, 244, ochre, 1.6) +
      label(92, 118, "Turf and earth", "middle") + leader("M100 124 L118 162") +
      label(286, 94, "Central flue", "start", ink, 16) + leader("M284 90 L212 140") +
      label(280, 56, "White smoke, then blue", "middle", light, 15, 'font-style="italic"') +
      label(200, 282, "Stacked wood") + label(30, 282, "Air vent", "start", ink, 15) + label(370, 282, "Air vent", "end", ink, 15));
  }

  /* ── Food ── */
  {
    const ring = (x,y) => ellipse(x,y,21,10,ink,1.35,"#dec49c") + ellipse(x,y,6,3.4,ochre,1.2,pale);
    add("food-0","Apple Rings on a Dehydrator Tray","Cored apple slices sit in a single layer with space between them for airflow. Cooled fruit is conditioned in a jar before final packing.",
      poly([[29,123],[183,91],[222,174],[68,210]],ink,2,earth) +
      rep(9,i=>line(43+i*16,122-i*3.35,77+i*16,198-i*3.35,light,.7)) +
      rep(5,i=>line(38+i*7,137+i*14,188+i*7,105+i*14,light,.7)) +
      ring(76,146)+ring(121,135)+ring(166,124)+ring(95,176)+ring(141,165)+ring(183,154)+
      arrow(25,220,64,211,waterDeep,1.5) + arrow(80,226,114,216,waterDeep,1.5)+
      label(111,65,"Single layer") + leader("M120 73 L125 113") +
      path("M269 119 Q261 133 261 146 V214 Q262 224 272 225 H336 Q346 225 346 214 V146 Q346 133 337 119 Z",ink,2,pale) +
      rect(266,107,75,13,ink,1.5,wash,2) + ring(297,204)+ring(312,188)+ring(292,173)+
      label(305,72,"Conditioning jar") + leader("M304 79 V100") +
      note(195,280,"cool the fruit before it goes in the jar"));
  }
  {
    add("food-1", "A Fermenting Crock", "A plate spreads the weight over the shredded cabbage. The upper brine line lies above the shreds throughout fermentation.",
      path("M108 70 L292 70 Q306 170 286 262 L114 262 Q94 170 108 70 Z", ink, 2.6, "#efe6d1") +
      path("M106 118 L294 118 Q302 190 285 258 L115 258 Q98 190 106 118 Z", "none", 0, water) +
      rep(46, i => { const x = 122 + (i * 37) % 156, y = 152 + Math.floor(i / 8) * 17 + (i % 3) * 3; return path(`M${x} ${y} q8 -5 16 0 q6 4 12 0`, "#77845a", 1.6); }) +
      rect(128, 136, 144, 8, ink, 1.4, "#e8e1d0", 3) + path("M168 136 Q170 104 200 102 Q232 104 232 136 Z", ink, 1.6, "#b8b0a0") +
      line(106, 118, 294, 118, waterDeep, 1.4) +
      rep(5, i => circle(140 + i * 30, 126 - (i % 2) * 6, 2.4, waterDeep, 1)) +
      path("M100 68 Q200 52 300 68", light, 2) + line(98, 72, 302, 72, light, 1) +
      label(352, 62, "Cloth", "middle") + leader("M334 60 L298 66") +
      label(352, 108, "Weight", "middle") + leader("M334 106 L232 118") +
      label(352, 142, "Plate", "middle") + leader("M334 140 L272 140") +
      label(64, 122, "Brine", "middle") + leader("M80 120 L106 120") +
      label(53, 199, "Cabbage", "middle") + label(53, 224, "and salt", "middle") + leader("M84 210 L118 210") +
      note(200, 296, "keep cabbage submerged as the recipe directs"));
  }

  /* ── Field ── */
  {
    const cx = 200, cy = 158, R = 108;
    const quad = (i, name, line1, line2) => {
      const a = (-45 + i * 90) * Math.PI / 180, x = cx + 58 * Math.cos(a), y = cy + 58 * Math.sin(a);
      return label(x, y - 6, name, "middle", ink, 20) + label(x, y + 12, line1, "middle", light, 14, 'font-style="italic"') + label(x, y + 27, line2, "middle", light, 14, 'font-style="italic"') +
        label(cx + (R + 22) * Math.cos(a), cy + (R + 22) * Math.sin(a) + 5, "Year " + (i + 1), "middle", ochre, 14);
    };
    const arc = i => { const a1 = (-80 + i * 90) * Math.PI / 180, a2 = (-10 + i * 90) * Math.PI / 180, rr = R + 8;
      const p = `M${r(cx + rr * Math.cos(a1))} ${r(cy + rr * Math.sin(a1))} A${rr} ${rr} 0 0 1 ${r(cx + rr * Math.cos(a2))} ${r(cy + rr * Math.sin(a2))}`;
      const t = a2 - .12; return curveArrow(p, [cx + rr * Math.cos(t), cy + rr * Math.sin(t)], [cx + rr * Math.cos(a2), cy + rr * Math.sin(a2)], ochre, 1.6); };
    add("grain-r", "The Four-Course Round", "Wheat, turnips, barley and clover follow one another on each field, one step a year. Clover returns nitrogen to the soil; turnips feed livestock through winter.",
      circle(cx, cy, R, ink, 2, "#f1e8d2") + line(cx - R, cy, cx + R, cy, ink, 1.2) + line(cx, cy - R, cx, cy + R, ink, 1.2) +
      circle(cx, cy, 22, ink, 1.4, wash) + rep(4, arc) +
      quad(0, "Wheat", "grain for", "bread") + quad(1, "Turnips", "winter fodder", "for stock") +
      quad(2, "Barley", "grain, sown", "with clover") + quad(3, "Clover", "grazed; fixes", "nitrogen"));
  }

  /* ── Clay & lime ── */
  {
    const pot = (x, y, s) => path(`M${x - 10 * s} ${y} Q${x - 18 * s} ${y - 16 * s} ${x - 8 * s} ${y - 30 * s} L${x + 8 * s} ${y - 30 * s} Q${x + 18 * s} ${y - 16 * s} ${x + 10 * s} ${y} Z`, ink, 1.4, "#e2c9a3");
    add("clay-1", "An Updraft Kiln in Section", "Fire burns in a firebox beneath a perforated floor. Hot gases rise through the floor, around the stacked pots and out through the flue at the top.",
      ground(20, 380, 266) + path("M90 266 V122 Q200 30 310 122 V266", ink, 7, "#f6eedd") +
      rect(96, 214, 208, 50, "none", 0, "#e9d9b8") + line(96, 212, 304, 212, ink, 4, 'stroke-dasharray="18 8"') +
      path("M90 266 V236 Q74 236 74 250 V266", ink, 2) + flame(150, 262, .9) + flame(200, 262, 1.1) + flame(250, 262, .9) +
      pot(130, 210, 1) + pot(170, 210, 1) + pot(212, 210, 1.1) + pot(258, 210, 1) + pot(150, 178, .9) + pot(196, 176, 1) + pot(240, 178, .9) + pot(198, 142, .8) +
      rect(188, 58, 24, 22, ink, 3, "#f6eedd") + rep(2, i => wisp(194 + i * 12, 54, 40)) +
      curveArrow("M118 228 Q112 160 160 120", [150, 128], [160, 120], ochre, 1.6) + curveArrow("M282 228 Q288 160 240 120", [250, 128], [240, 120], ochre, 1.6) +
      label(16, 206, "Firebox", "start", ink, 16) + leader("M66 210 L110 240") +
      label(322, 184, "Perforated", "start", ink, 15) + label(322, 200, "floor", "start", ink, 15) + leader("M320 204 L302 212") +
      label(48, 150, "Ware", "start", ink, 16) + leader("M84 146 L134 182") +
      label(250, 42, "Flue", "start", ink, 16) + leader("M248 38 L214 64") +
      label(52, 286, "Stoke hole", "start", ink, 15) + note(300, 296, "hot gases rise"));
  }
  {
    const node = (x, y, name, formula) => ellipse(x, y, 62, 26, ink, 1.6, "#f1e8d2") + label(x, y + 1, name, "middle", ink, 18) + label(x, y + 17, formula, "middle", light, 13);
    add("clay-2", "The Lime Cycle", "Limestone burnt at about 900 °C loses carbon dioxide and becomes quicklime. Water slakes it to slaked lime. Mixed with sand as mortar, it takes carbon dioxide back from the air and returns to limestone.",
      node(200, 44, "Limestone", "calcium carbonate") + node(320, 156, "Quicklime", "calcium oxide") + node(200, 266, "Slaked lime", "calcium hydroxide") + node(80, 156, "Mortar", "lime + sand") +
      curveArrow("M258 52 Q312 66 322 126", [320, 116], [322, 128], ochre, 2) + label(398, 84, "burn at ~900 °C", "end", ochre, 15) + label(398, 100, "CO₂ driven off", "end", light, 13) +
      curveArrow("M322 186 Q314 246 262 260", [272, 258], [262, 261], ochre, 2) + label(398, 236, "add water:", "end", ochre, 15) + label(398, 252, "it boils hot", "end", light, 13) +
      curveArrow("M138 260 Q86 246 78 186", [79, 196], [78, 184], ochre, 2) + label(2, 236, "add sand", "start", ochre, 15) + label(2, 252, "and lay", "start", light, 13) +
      curveArrow("M80 126 Q88 66 142 52", [132, 55], [142, 51], ochre, 2) + label(2, 84, "takes CO₂", "start", ochre, 15) + label(2, 100, "from the air", "start", light, 13) +
      note(200, 162, "the stone returns"));
  }

  /* ── Lye & soap ── */
  {
    add("hearth-0","The Leaching Stone","An interpretive drawing of a stone base from a household laundry. A shallow groove once guided alkaline liquid towards an outlet.",
      path("M61 144 Q133 109 256 100 L345 137 L283 196 L142 221 L56 190 Z",ink,2.4,earth)+
      path("M56 190 L142 221 L283 196 L345 137 L344 160 L284 219 L143 243 L56 211 Z",ink,2,wash)+
      path("M105 161 Q99 132 176 119 Q245 106 270 127 Q286 151 227 168 Q173 187 119 174 Q106 171 105 161 Z",light,4)+
      path("M105 161 Q99 132 176 119 Q245 106 270 127 Q286 151 227 168 Q173 187 119 174 Q106 171 105 161 Z",ink,1.1)+
      path("M221 170 Q238 181 249 201",light,4)+path("M221 170 Q238 181 249 201",ink,1.1)+
      label(83,69,"Shallow groove") + leader("M109 77 L147 105 L157 123")+
      label(317,226,"Outlet") + leader("M302 218 L250 201")+
      note(201,279,"an interpretive view of the stone base"));
  }
  {
    const zig = (x, y, n, dx = 9) => `M${x} ${y}` + rep(n, i => ` l${dx} ${i % 2 ? -6 : 6}`);
    const soap = (x, y) => path(zig(x + 6, y, 7), ink, 1.6) + circle(x, y, 6, ochre, 1.4, "#e9c08a");
    const micelle = rep(12, i => { const a = i * 30 * Math.PI / 180, x1 = 300 + 26 * Math.cos(a), y1 = 234 + 26 * Math.sin(a), x2 = 300 + 48 * Math.cos(a), y2 = 234 + 48 * Math.sin(a);
      return line(x1, y1, x2, y2, ink, 1.4) + circle(x2 + 5 * Math.cos(a), y2 + 5 * Math.sin(a), 5, ochre, 1.2, "#e9c08a"); });
    add("hearth-1", "Saponification", "A fat molecule, three fatty-acid chains on a glycerol backbone, reacts with lye to give three soap molecules and glycerol. Soap molecules surround a drop of grease with their water-loving heads outward.",
      rect(30, 42, 10, 72, ink, 1.6, wash, 3) + rep(3, i => path(zig(40, 50 + i * 28, 10), ink, 1.6)) + label(70, 140, "Fat") +
      label(150, 86, "+", "middle", ochre, 28) + label(178, 88, "lye", "start", ink, 18) +
      arrow(214, 80, 250, 80, ochre, 2) +
      soap(266, 46) + soap(266, 76) + soap(266, 106) + label(302, 140, "Soap") +
      rect(356, 50, 8, 56, ink, 1.4, wash, 3) + label(362, 140, "Glycerol", "middle", ink, 15) +
      line(20, 168, 380, 168, light, .8, 'stroke-dasharray="2 5"') +
      circle(300, 234, 24, "#a68a4c", 1.4, "#e4cf95") + micelle + label(300, 238, "grease", "middle", "#6b5530", 15) +
      soap(48, 214) + label(48, 196, "water-loving head", "start", ochre, 15) + label(126, 236, "grease-loving tail", "middle", ink, 15) +
      note(131, 292, "grease held in a droplet"));
  }

  /* ── Iron ── */
  {
    add("iron-0", "A Bloomery Furnace in Section", "Ore and charcoal are charged in layers into a clay shaft. Bellows blow air through a tuyère near the base. A spongy bloom of iron forms low in the furnace while slag runs out of a tap hole.",
      ground(20, 380, 272) + poly([[112, 272], [146, 272], [160, 52], [138, 52]], ink, 2, "#c9a982") + poly([[254, 272], [288, 272], [262, 52], [240, 52]], ink, 2, "#c9a982") +
      rep(8, i => { const y = 62 + i * 18, inset = i * 1.2; return rect(160 - inset * 2.6 + 2, y, 80 + inset * 5, 18, "none", 0, i % 2 ? "#b4835c" : "#544a3f"); }) +
      rect(146, 206, 108, 66, "none", 0, "#3f362e") +
      path("M164 236 Q170 212 200 214 Q232 212 236 236 Q226 254 200 252 Q170 254 164 236 Z", ink, 1.4, "#9a8b78") + stipple(170, 220, 60, 30, 30, "#5d5247", 11) +
      path("M146 262 H254", "#c46b35", 4) + path("M254 262 L300 270 Q320 274 336 272", "#c46b35", 4) +
      line(64, 222, 152, 222, ink, 7) + line(64, 222, 152, 222, "#d8c3a0", 3) +
      path("M18 202 L58 214 L58 230 L18 242 Z", ink, 1.6, "#9b7b58") + rep(3, i => line(26 + i * 10, 206 + i * 3, 26 + i * 10, 238 - i * 3, ink, .9)) +
      arrow(80, 210, 136, 210, ochre, 1.6) + rep(3, i => wisp(186 + i * 14, 46, 36)) + arrow(200, 196, 200, 156, "#e7a95f", 2) +
      label(330, 100, "Charcoal and", "middle", ink, 16) + label(330, 116, "ore in layers", "middle", ink, 16) + leader("M296 110 L246 110") +
      label(40, 186, "Bellows", "middle", ink, 16) + label(100, 248, "Tuyère", "middle", ink, 15) +
      label(200, 296, "Bloom", "middle", ink, 16) + leader("M200 282 L200 252") +
      label(350, 254, "Slag", "middle", "#a5562a", 16) + label(90, 70, "Clay shaft", "middle", ink, 16) + leader("M112 76 L142 96"));
  }
  {
    add("iron-1", "Two Specimens from the Bench", "Identical outlines conceal different treatment histories. The labels record the comparison an engineer would make before testing the samples.",
      rect(48,80,123,42,ink,1.6,"#b9bab1",3) + rect(225,80,123,42,ink,1.6,"#b9bab1",3) +
      rep(5,i=>line(58+i*7,85,51+i*7,93,light,.8)) + rep(5,i=>line(235+i*7,85,228+i*7,93,light,.8)) +
      label(109,158,"As quenched","middle",ink,17) + label(287,158,"After tempering","middle",ink,17) +
      line(42,186,358,186,light,1) + label(200,215,"Compare pieces of the same grade.","middle",ink,16) +
      note(200,251,"Surface appearance alone cannot give a test result."));
  }

  /* ── Electricity ── */
  {
    const cell = y => rect(130, y, 70, 7, ink, 1, "#c98b5a") + rect(130, y + 7, 70, 6, ink, .8, "#efe3c8") + rect(130, y + 13, 70, 7, ink, 1, "#b2b4ad");
    add("elec-0", "A Voltaic Pile", "Discs of copper, brine-soaked card and zinc are stacked in repeating order between glass rods. Wires from the top and bottom carry a current through water, which gives off bubbles of gas.",
      line(124, 40, 124, 264, light, 2) + line(206, 40, 206, 264, light, 2) + rect(112, 262, 106, 10, ink, 1.6, wash) +
      rep(9, i => cell(80 + i * 20)) + rect(130, 70, 70, 10, ink, 1.4, "#c98b5a") +
      path("M200 74 H250 Q262 74 262 90 V196", ink, 1.6) + path("M200 256 H300 Q312 256 312 240 V200", ink, 1.6) +
      path("M244 186 L330 186 L326 244 L248 244 Z", ink, 1.6, water) + line(262, 196, 262, 236, ink, 2.6) + line(312, 200, 312, 236, ink, 2.6) +
      rep(4, i => circle(258 + (i % 2) * 7, 228 - i * 9, 2.4, "#ffffff", 1)) + rep(3, i => circle(308 + (i % 2) * 7, 228 - i * 11, 2.6, "#ffffff", 1)) +
      rect(30, 98, 20, 7, ink, 1, "#c98b5a") + label(56, 105, "Copper", "start", ink, 15) +
      rect(30, 116, 20, 6, ink, .8, "#efe3c8") + label(56, 123, "Brine card", "start", ink, 15) +
      rect(30, 132, 20, 7, ink, 1, "#b2b4ad") + label(56, 140, "Zinc", "start", ink, 15) +
      path("M214 160 h8 v20 h-8", ochre, 1.4) + label(228, 175, "one cell", "start", ochre, 15) +
      label(288, 282, "Water gives off gas", "middle", ink, 15) + note(160, 298, "each cell adds its push"));
  }
  {
    add("elec-1", "A Simple Generator", "A coil turns between the north and south poles of a magnet. Slip rings and brushes carry the current it produces to a lamp. The coil is turned by a waterwheel or turbine.",
      rect(56, 70, 48, 150, ink, 2, "#b5523a", 4) + rect(296, 70, 48, 150, ink, 2, "#58606b", 4) + label(80, 152, "N", "middle", "#ffffff", 28) + label(320, 152, "S", "middle", "#ffffff", 28) +
      rep(5, i => line(108, 92 + i * 26, 292, 92 + i * 26, light, 1, 'stroke-dasharray="4 6"')) +
      poly([[148, 96], [250, 116], [250, 196], [148, 176]], "#b06a35", 4) + poly([[154, 102], [244, 120], [244, 190], [154, 172]], "#c98b5a", 1.4) +
      line(199, 186, 199, 238, ink, 3) + ellipse(199, 234, 16, 5, ink, 1.6, "#c98b5a") + ellipse(199, 248, 16, 5, ink, 1.6, "#c98b5a") + line(199, 248, 199, 288, ink, 4) +
      rect(218, 229, 14, 8, ink, 1.2, "#555") + rect(218, 243, 14, 8, ink, 1.2, "#555") +
      path("M232 233 H330 V260 M232 247 H316 V260", ink, 1.4) + circle(323, 272, 13, ink, 1.6, "#f7e8b8") + path("M317 276 q3 -8 6 0 q3 -8 6 0", ochre, 1.2) +
      rep(6, i => { const a = (200 + i * 28) * Math.PI / 180; return line(323 + 18 * Math.cos(a), 272 + 18 * Math.sin(a), 323 + 25 * Math.cos(a), 272 + 25 * Math.sin(a), ochre, 1.2); }) +
      curveArrow("M168 280 Q150 266 168 254 Q186 246 196 252", [188, 248], [198, 252], ochre, 1.8) +
      label(110, 300, "turned by a wheel", "middle", light, 15, 'font-style="italic"') +
      label(200, 50, "Coil", "middle") + leader("M200 56 L200 104") + label(200, 30, "Magnetic field", "middle", light, 14, 'font-style="italic"') +
      label(176, 268, "Slip rings", "end", ink, 15) + leader("M178 262 L186 248") + label(372, 238, "Lamp", "end", ink, 15));
  }

  /* ── Navigation ── */
  {
    const star = (x, y, s = 1, c = ink) => path(`M${x} ${y - 6 * s} L${x + 1.6 * s} ${y - 1.6 * s} L${x + 6 * s} ${y} L${x + 1.6 * s} ${y + 1.6 * s} L${x} ${y + 6 * s} L${x - 1.6 * s} ${y + 1.6 * s} L${x - 6 * s} ${y} L${x - 1.6 * s} ${y - 1.6 * s} Z`, c, .8, c);
    const dipper = [[270, 250], [284, 238], [300, 233], [314, 222], [336, 230], [342, 204], [320, 197]];
    add("nav-lat", "Latitude From Polaris", "The angle between the horizon and the Pole Star approximates the observer’s latitude in the northern hemisphere. An inset shows how the two pointer stars of the Plough lead to Polaris.",
      ground(14, 240, 250) + path("M48 250 l-4 -22 l4 -12 l4 12 z", ink, 1.4, wash) + circle(48, 210, 5, ink, 1.4, wash) +
      line(48, 212, 214, 70, ochre, 1.6, 'stroke-dasharray="5 5"') + star(222, 62, 1.8) + label(222, 40, "Polaris") +
      path("M118 250 A70 70 0 0 0 102 204", ochre, 2) + label(132, 222, "altitude", "start", ochre, 16) + label(132, 238, "= latitude", "start", ochre, 16) +
      label(130, 290, "horizon, looking due north", "middle", light, 15, 'font-style="italic"') +
      line(254, 20, 254, 290, light, .8, 'stroke-dasharray="2 5"') +
      path("M" + dipper.map(p => p.join(" ")).join(" L") + " L" + dipper[3].join(" "), light, 1) +
      dipper.map(([x, y]) => star(x, y, 1)).join("") +
      line(342, 204, 368, 92, ochre, 1.2, 'stroke-dasharray="3 5"') + star(369, 86, 1.8) + label(369, 66, "Polaris", "middle") +
      label(318, 284, "The Plough", "middle", ink, 16) + label(348, 226, "pointers", "start", ochre, 14));
  }

  {
    add("shelter-night", "Above the Runoff", "A sloping tarpaulin sheds rain onto level ground beside the bed. A dry pad separates the sleeper from the ground. Water gathers in the hollow below.",
      path("M12 153 Q85 167 136 199 Q155 213 179 197 Q211 178 244 174 H384", "#514432", 2) +
      path("M137 200 Q160 207 180 197 Q161 216 137 200 Z", waterDeep, 1, water) +
      path("M228 174 L234 90 M309 174 L314 91", ink, 3) +
      path("M234 91 L314 91 L359 150 L272 147 Z", ink, 1.6, pale) +
      line(234,91,204,174,ochre,1.3) + line(359,150,374,174,ochre,1.3) +
      rect(245,166,64,6,ink,1.1,wash,2) +
      leader("M249 160 L224 139 H167") + label(164,141,"Dry bed","end",ink,16) +
      leader("M294 110 L297 71 H325") + label(323,61,"Tarpaulin","middle",ink,17) +
      arrow(53,151,99,169,ochre,1.5) + leader("M153 207 L135 235 H61") +
      label(89,255,"Runoff collects","middle",ink,16) + label(296,213,"Level ground","middle",ink,16));
  }

  return d;
})();

// Plates for the closing mill sequence.
(() => {
  const ink = "#514432", rust = "#a36336", paper = "#efe3c9", light = "#b5a388";
  const path = (d, fill = "none", stroke = ink, width = 1.6, extra = "") =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
  const rect = (x,y,w,h,fill,stroke=ink,width=1.4) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const text = (x,y,content,size=15,anchor="middle",colour=ink,style="") =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Cormorant, Georgia, serif" font-size="${size}" font-weight="600" fill="${colour}" ${style}>${content}</text>`;
  const repeated = (n, make) => Array.from({length:n}, (_,i)=>make(i)).join("");
  function drawing(id, title, description, contents) {
    window.DRAWINGS[id] = { title, description, svg:
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 310" role="img" aria-label="${title}"><title>${title}</title><g stroke-linecap="round" stroke-linejoin="round">${contents}</g></svg>` };
  }
  drawing("mill-store", "The Storekeeper’s Card", "Milling wheat has its own running balance. Seed retained for planting belongs on another card.",
    path("M47 59 L351 49 L357 251 L56 259 Z",paper,light,1)+
    rect(43,52,306,197,paper,ink,1.6)+rect(50,59,292,183,"none",light,.8)+
    text(196,87,"MILLING WHEAT",19,"middle",ink,'letter-spacing="2"')+
    path("M60 99 H331 M59 131 H330 M59 164 H330 M59 196 H330 M194 104 V227 M261 104 V227","none",light,1)+
    text(66,121,"Entry",15,"start")+text(225,121,"Change",15)+text(298,121,"Balance",15)+
    text(66,153,"Opening stock",16,"start")+text(227,153,"—",15)+text(298,153,"120 kg",17)+
    text(66,185,"Ticket 18 · in",16,"start")+text(227,185,"+ 60",17,"middle",rust)+text(298,185,"180 kg",17)+
    text(66,218,"Ticket 19 · out",16,"start")+text(227,218,"− 25",17,"middle",rust)+text(298,218,"155 kg",17)+
    text(198,285,"155 kg should remain in store.",16,"middle",ink,'font-style="italic"'));

  drawing("mill-maintenance", "The Mill Book", "A dated entry carries the fault, the repair and the next inspection from one shift to the next.",
    path("M48 73 Q120 55 199 74 Q278 55 353 70 L353 233 Q275 217 199 237 Q130 220 48 239 Z",paper,ink,1.7)+
    path("M48 239 Q131 225 199 242 Q278 225 354 238 M199 75 V235","none",ink,1.1)+
    text(121,107,"15 SEPTEMBER",15,"middle",ink,'letter-spacing="1.1"')+
    text(273,107,"16 SEPTEMBER",15,"middle",ink,'letter-spacing="1.1"')+
    path("M64 118 Q119 109 181 119 M216 119 Q268 110 337 117","none",light,1)+
    text(64,147,"Guard loose",15,"start")+text(64,171,"Mill stopped",15,"start",rust)+text(64,196,"Kit reports",15,"start")+
    text(213,147,"Guard repaired",15,"start")+text(213,171,"Cleared to run",15,"start")+text(213,196,"Check 23 Sept.",15,"start",rust)+
    text(200,275,"Next inspection due in one week.",16,"middle",ink,'font-style="italic"'));

  const sack=(x,y,k,full)=>`<g transform="translate(${x} ${y}) scale(${k})">`+
    path(full?"M-11 1 L-15 -12 L-3 -9 L5 -13 L12 -8 L8 1 C11 18 34 34 31 65 Q29 80 0 78 Q-30 81 -33 66 C-35 40 -14 20 -11 1 Z":"M-11 0 L-15 -10 L-2 -8 L9 -11 L10 -4 L8 2 Q12 14 14 31 L22 70 Q1 77 -24 73 L-15 32 Q-13 13 -11 0 Z",paper,ink,1.6)+
    path("M-12 0 Q-2 3 9 0 M-10 3 Q1 5 10 2","none",rust,1.8)+
    path(full?"M-10 12 Q-6 20 -15 38 M8 14 Q3 20 9 32 M-27 63 Q-17 68 -2 65 M7 66 Q20 67 25 61":"M-6 11 Q0 31 -6 65 M6 15 Q10 33 9 58 M-17 68 Q-4 65 11 69","none",light,1.1)+"</g>";
  drawing("mill-apprentice", "Weighing the Grain", "Gross weight includes the sack. Its empty weight, the tare, is subtracted to give the net grain weight.",
    sack(89,85,1.12,true)+sack(225,94,.99,false)+
    text(89,201,"Full sack",17)+text(225,201,"Empty sack",17)+
    path("M50 216 H350","none",light,.9)+text(88,246,"27 kg",27)+
    text(151,246,"−",25,"middle",rust)+text(222,246,"2 kg",27)+text(279,246,"=",24,"middle",rust)+text(335,246,"25 kg",27)+
    text(88,268,"gross",16)+text(222,268,"tare",16)+text(335,268,"net",16));

})();
