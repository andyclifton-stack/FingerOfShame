/* Original sectional and diagrammatic figures. All coordinates are in plate units. */
window.STUDIES_A = (() => {
  const ink = "#463e30";
  const light = "#938773";
  const ochre = "#a76534";
  const wash = "#c9b996";
  const studies = {};
  const points = (pairs) => pairs.map((pair) => pair.join(",")).join(" ");
  const path = (d, colour = ink, width = 1.7, fill = "none") =>
    `<path d="${d}" stroke="${colour}" stroke-width="${width}" fill="${fill}"/>`;
  const line = (x1, y1, x2, y2, colour = ink, width = 1.7) =>
    path(`M${x1} ${y1} L${x2} ${y2}`, colour, width);
  const circle = (cx, cy, r, colour = ink, width = 1.7, fill = "none") =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${colour}" stroke-width="${width}" fill="${fill}"/>`;
  const ellipse = (cx, cy, rx, ry, colour = ink, width = 1.7, fill = "none") =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" stroke="${colour}" stroke-width="${width}" fill="${fill}"/>`;
  const polygon = (pairs, colour = ink, width = 1.7, fill = "none") =>
    `<polygon points="${points(pairs)}" stroke="${colour}" stroke-width="${width}" fill="${fill}"/>`;
  const label = (x, y, value, anchor = "start", colour = ink, style = "") =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${colour}" stroke="none" font-family="Georgia,serif" font-size="15.5" ${style}>${value}</text>`;
  const leader = (d) => path(d, light, 1);
  const dot = (x, y) => circle(x, y, 2, ink, 0, ink);
  const repeat = (count, callback) => Array.from({ length: count }, (_, index) => callback(index)).join("");
  const radial = (cx, cy, radius, degrees) => {
    const angle = degrees * Math.PI / 180;
    return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
  };
  function arrow(x1, y1, x2, y2, colour = ochre, size = 2.2) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const head = 6 + size;
    const foot = (side) => [x2 - head * Math.cos(angle + side * 0.47), y2 - head * Math.sin(angle + side * 0.47)];
    return line(x1, y1, x2, y2, colour, size) + polygon([[x2, y2], foot(-1), foot(1)], colour, 1, colour);
  }
  function wheel(cx, cy, r, spokes = 8) {
    return circle(cx, cy, r) + circle(cx, cy, r - 5, light, 1.1) + repeat(spokes, (i) =>
      line(...radial(cx, cy, 7, i * 360 / spokes), ...radial(cx, cy, r - 5, i * 360 / spokes), ink, 2)) + circle(cx, cy, 7);
  }
  function gear(cx, cy, pitchRadius, teeth, phase = 0) {
    const toothDepth = Math.min(4.6, 0.85 * pitchRadius / teeth * Math.PI);
    const outline = [];
    for (let i = 0; i < teeth; i += 1) {
      [[0, -1], [.16, -1], [.29, 1], [.57, 1], [.72, -1]].forEach(([fraction, level]) =>
        outline.push(radial(cx, cy, pitchRadius + level * toothDepth, phase + (i + fraction) * 360 / teeth)));
    }
    return polygon(outline, ink, 1, wash) + circle(cx, cy, pitchRadius * .82, ink, 1, "#eee2c7") +
      repeat(6, (i) => line(...radial(cx, cy, pitchRadius * .16, i * 60), ...radial(cx, cy, pitchRadius * .78, i * 60), ink, pitchRadius > 30 ? 3 : 1.2)) +
      circle(cx, cy, pitchRadius * .15, ink, 1.4, wash);
  }
  function surface(x, y, length) {
    return line(x, y, x + length, y, ochre, 1.7) + repeat(Math.floor(length / 23), (i) =>
      path(`M${x + 6 + i * 23} ${y + 5} q4 2 9 0`, light, 0.8));
  }
  function ground(x1, x2, y) {
    return line(x1, y, x2, y) + repeat(Math.floor((x2 - x1) / 9), (i) =>
      line(x1 + 4 + 9 * i, y + 1, x1 + 9 * i, y + 7, light, .9));
  }
  function add(key, title, description, drawing) {
    studies[key] = {
      title, description,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 310" role="img" aria-label="${title}" style="display:block;width:100%;height:100%" preserveAspectRatio="xMidYMid meet"><title>${title}</title><desc>${description}</desc><g stroke-linecap="round" stroke-linejoin="round">${drawing}</g></svg>`
    };
  }

  // Water power
  {
    const cx = 203, cy = 155, r = 79;
    const buckets = repeat(20, (i) => {
      const a = i * 18;
      return path(`M${radial(cx, cy, r - 9, a)} Q${radial(cx, cy, r + 3, a + 2)} ${radial(cx, cy, r + 6, a + 9)}`, ink, 1.5);
    });
    add("water-0", "Where Water Becomes Work", "An overshot wheel takes water near its crown. Filled buckets descend on the right. The axle transmits the resulting rotation.",
      surface(27, 65, 153) + path("M25 77 H168 Q185 79 196 84", ink, 3) + arrow(67, 54, 130, 54) +
      path("M174 65 Q196 67 211 82 M174 70 Q195 73 205 83", ochre, 1.5) +
      wheel(cx, cy, r - 8) + buckets + circle(cx, cy, r, ink, 1.5) +
      path("M283 120 Q304 158 278 194", ochre, 1.7) + arrow(284, 183, 277, 196) +
      surface(110, 244, 250) + label(30, 39, "Incoming water") + label(323, 92, "Buckets", "middle") +
      leader("M318 99 L285 104 L269 118") + label(35, 169, "Axle") + leader("M72 165 L140 165 L196 155") +
      label(249, 277, "Water returns downstream", "middle"));
    add("water-1", "A Millrace in Section", "An upper supply channel ends above a wheel. Water leaves on a lower level through the tailrace. The vertical difference is the available head.",
      path("M20 111 H172 L172 210 L209 229 H378", ink, 2.7) + ground(21, 163, 114) + ground(222, 377, 230) +
      surface(21, 94, 142) + surface(218, 218, 161) + path("M163 94 Q186 96 199 120", ochre, 2) +
      wheel(210, 175, 38) + arrow(64, 83, 118, 83) + arrow(267, 207, 325, 207) +
      leader("M264 94 H351 M351 218 H366") + line(351, 98, 351, 212, light, 1) + arrow(351, 112, 351, 96) + arrow(351, 199, 351, 216) +
      label(46, 63, "Headrace") + label(245, 266, "Tailrace") + label(334, 157, "Head", "end", ochre) +
      label(173, 36, "Upstream", "middle") + label(25, 287, "Longitudinal section", "start", light, 'font-style="italic"'));
    const cx2 = 198, cy2 = 155;
    const guides = repeat(12, (i) => {
      const a = i * 30;
      return path(`M${radial(cx2, cy2, 95, a)} Q${radial(cx2, cy2, 81, a + 1)} ${radial(cx2, cy2, 70, a + 12)}`, ink, 2.8);
    });
    const blades = repeat(9, (i) => {
      const a = i * 40;
      return path(`M${radial(cx2, cy2, 60, a)} Q${radial(cx2, cy2, 29, a + 1)} ${radial(cx2, cy2, 17, a + 50)}`, ochre, 3.2);
    });
    add("water-2", "An Inward-Flow Turbine", "Viewed along the shaft, stationary guide vanes steer water towards an inner ring of moving blades. The illustration shows the inlet and runner in plan.",
      circle(cx2, cy2, 98, light, 1.2) + guides + circle(cx2, cy2, 63, ink, 1.4) + blades + circle(cx2, cy2, 11, ink, 2, wash) +
      arrow(60, 155, 97, 155) + arrow(335, 155, 299, 155) +
      label(28, 50, "Fixed guides") + leader("M107 48 L132 67 L143 90") +
      label(321, 62, "Runner", "middle") + leader("M313 70 L268 103 L243 121") +
      label(200, 286, "Axial view", "middle", light, 'font-style="italic"') + label(291, 239, "Shaft") + leader("M284 231 L248 201 L205 163"));
  }

  // Wind power
  {
    const cx = 142, cy = 132;
    const sails = repeat(4, (i) => {
      const ribs = repeat(6, (j) => line(31 + 11*j, -13, 31 + 11*j, 3, light, 1));
      return `<g transform="translate(${cx} ${cy}) rotate(${i*90-35})">${line(5, 3, 98, 3, ink, 3)}${polygon([[24,3],[24,-11],[96,-15],[96,3]], ink, 1.8)}${ribs}</g>`;
    });
    add("wind-0", "A Windmill and Its Fantail", "The elevation shows four sails on the main shaft. A small plan alongside shows how a crosswind meets the fantail behind the rotating cap.",
      path("M98 251 L111 151 Q142 125 173 151 L190 251 Z", ink, 2.1, wash) +
      path("M104 151 Q140 114 178 151 Z", ink, 2, wash) + ground(73,208,252) + sails + circle(cx,cy,7,ink,1.5,wash) +
      label(142,280,"Front elevation","middle",light,'font-style="italic"') +
      circle(301,159,26,light,1.2) + line(272,159,328,159,ink,2) + line(271,134,271,184,ink,5) +
      line(328,159,351,159,ink,2) + line(339,159,362,159,ochre,6) + dot(350,159) + arrow(350,90,350,139) +
      label(298,67,"Crosswind","middle") + label(304,215,"Fantail","middle") + leader("M312 202 L350 171") +
      label(298,280,"Cap in plan","middle",light,'font-style="italic"'));
    const furrows = repeat(8, (i) => `<g transform="rotate(${i * 45} 296 161)">${path("M303 146 L327 110 M312 144 L335 116 M320 141 L343 123", light, 1.35)}</g>`);
    add("wind-1", "How Grain Crosses a Stone", "Grain enters the eye in the upper stone, spreads across its working face and leaves as meal at the rim. A plan beside the section shows representative furrows.",
      polygon([[64,47],[177,47],[144,86],[107,86]],ink,1.7,wash) + path("M109 87 V99 H126 V87",ink,1.4) +
      arrow(118,103,118,137) + label(37,32,"Hopper") +
      path("M30 148 Q68 136 108 139 V165 H30 Z M128 139 Q174 140 206 148 V165 H128 Z",ink,2,wash) +
      path("M30 174 H206 V200 H30 Z",ink,2,wash) + arrow(113,169,51,169) + arrow(124,169,183,169) +
      arrow(193,171,213,181) + label(16,238,"Bedstone") + leader("M67 222 L78 198") +
      label(140,238,"Runner") + leader("M176 221 L194 209 L202 156") +
      circle(296,161,58) + circle(296,161,13) + furrows + label(295,67,"Eye") + leader("M304 72 L310 96 L298 145") +
      label(296,247,"Dressed face","middle") + label(200,287,"Section and plan","middle",light,'font-style="italic"'));
    add("wind-2", "Lifting Water from a Polder", "In cross-section, a scoop wheel lifts water from a low drainage channel into a higher basin. A bank separates the two water levels.",
      path("M20 221 H140 Q163 220 179 191 Q200 153 221 151 H383",ink,2.4) +
      surface(20,198,122) + surface(234,130,148) + path("M220 151 Q231 133 236 130",ink,2) +
      circle(167,147,53,light,1) + repeat(10,i=>line(...radial(167,147,10,i*36),...radial(167,147,53,i*36+6),ink,2.5)) + circle(167,147,8,ink,1.5,wash) +
      arrow(53,185,110,185) + path("M158 208 Q206 204 229 151",ochre,2) + arrow(222,165,230,149) +
      arrow(263,120,330,120) + label(63,249,"Low channel","middle") + label(307,95,"Storage basin","middle") +
      label(115,52,"Scoop wheel","middle") + leader("M135 58 L156 79 L164 96") + ground(223,382,153));
  }

  // The transmission of motion
  {
    const largeRadius = 95, smallRadius = largeRadius * 24 / 138;
    const smallX = 146 + largeRadius + smallRadius;
    add("motion-0", "Two Gears, One Tooth Pitch", "The large wheel has 138 teeth and the small wheel has 24. One revolution of the large wheel turns the smaller gear five and three-quarter times in the opposite direction.",
      gear(146,150,largeRadius,138) + gear(smallX,150,smallRadius,24,5) +
      path("M90 68 Q152 30 207 66",ochre,1.8) + arrow(197,59,207,66) +
      path("M281 153 Q281 136 267 130",ochre,1.8) + arrow(277,136,267,130) +
      label(141,280,"138 teeth","middle") + leader("M133 262 L131 244") + label(309,195,"24 teeth","middle") + leader("M301 183 L277 164") +
      label(282,70,"Small wheel") + leader("M302 78 L276 108 L261 132"));
    add("motion-1", "The Overhead Power Shaft", "The shaft runs through supporting bearings. Three pulleys drive separate belts to the equipment below. The drawing is a side elevation.",
      line(29,73,373,73,ink,5) + line(25,44,376,44,light,1.2) +
      [50,350].map(x=>path(`M${x-6} 45 V68 Q${x} 86 ${x+6} 68 V45`,ink,2)).join("") +
      [100,200,300].map((x,i)=>{
        const b = 192 + i%2*15;
        return ellipse(x,73,8,17,ink,2,wash) + line(x-8,73,x-8,b,ink,1.45) + line(x+8,73,x+8,b,ink,1.45) +
          ellipse(x,b,8,14,ink,1.6,wash) + path(`M${x-27} ${b+3} H${x-10} M${x+9} ${b+3} H${x+29} V236 H${x-27} Z`,ink,1.5) +
          line(x-34,238,x+34,238,light,1);
      }).join("") + arrow(103,111,103,150) + label(25,113,"Shaft") + leader("M56 106 L70 81") +
      label(231,144,"Belt") + leader("M227 139 L209 133") + label(200,276,"Individual machines","middle") + ground(27,373,243));
    add("motion-2", "Two Ways to Drive a Lathe", "At left a cord loops around the work and the spring pole returns it. At right a foot treadle drives a crank and flywheel, allowing rotation in one direction.",
      path("M26 188 V65 Q28 47 52 49 Q91 52 108 73",ink,3) +
      path("M109 73 L112 124 Q128 135 109 145 L97 204",ochre,2) + circle(114,135,13) + dot(114,135) +
      line(33,226,137,204,ink,4) + dot(34,226) + ground(20,165,232) + arrow(144,106,144,133) + arrow(154,138,154,111) +
      leader("M127 62 L110 73") + label(63,34,"Spring pole","middle") + label(84,263,"Alternating","middle") +
      line(193,45,193,252,light,0.8) + wheel(294,130,53,8) + dot(313,153) + line(294,130,313,153,ochre,3) +
      line(313,153,281,211,ochre,2.5) + line(223,224,328,201,ink,4) + dot(225,224) + ground(213,369,232) +
      path("M261 76 Q305 43 340 83",ochre,1.8) + arrow(335,76,341,84) +
      label(265,34,"Flywheel","middle") + label(294,263,"Continuous","middle") + label(359,186,"Crank","middle") + leader("M345 172 L317 156"));
  }

  // Bridge structures
  {
    const cx = 198, cy = 200, outer = 111, inner = 78;
    let stones = "";
    for (let i = 0; i < 15; i += 1) {
      const a = 180 + i*12, b = a + 12;
      const [o1,o2,i2,i1] = [radial(cx,cy,outer,a),radial(cx,cy,outer,b),radial(cx,cy,inner,b),radial(cx,cy,inner,a)];
      stones += path(`M${o1} A${outer} ${outer} 0 0 1 ${o2} L${i2} A${inner} ${inner} 0 0 0 ${i1} Z`,ink,1.4,i===7?"#c29d6d":wash);
    }
    add("bridges-0", "A Masonry Arch in Elevation", "Wedge-shaped stones form a compression ring. The two abutments receive the downward and outward thrust from the ring.",
      polygon([[55,200],[121,200],[121,246],[55,246]],ink,2,wash) + polygon([[276,200],[342,200],[342,246],[276,246]],ink,2,wash) +
      stones + ground(36,138,249) + ground(259,363,249) + arrow(105,198,75,229) + arrow(292,198,323,229) +
      arrow(198,48,198,78) + label(198,34,"Load","middle") + label(30,89,"Arch ring") + leader("M79 94 L97 101 L124 119") +
      label(316,97,"Keystone","middle") + leader("M282 93 L254 83 L206 96") + label(197,277,"Thrust at each abutment","middle",ochre));
    const support = (cx) => path(`M${cx-8} 198 L${cx-14} 242 H${cx+14} L${cx+8} 198 Z`,ink,1.8,wash);
    const truss = (a,b,n,topAt) => {
      const pts = Array.from({length:n+1},(_,i)=>[a+(b-a)*i/n,topAt(i/n)]);
      return path("M"+pts.map(p=>p.join(" ")).join(" L"),ink,2) + line(a,195,b,195,ink,2) +
        pts.slice(0,-1).map(([x,y],i)=>line(x,y,pts[i+1][0],195,ink,1.1)+line(x,y,x,195,light,1)).join("");
    };
    add("bridges-1", "A Supported Centre Span", "A simplified balanced cantilever has arms projecting on either side of each main pier. The shorter centre span sits between the projecting tips.",
      support(105) + support(294) + ground(78,132,245) + ground(267,321,245) +
      truss(30,105,4,t=>184-82*t) + truss(105,170,4,t=>102+80*t) +
      truss(230,294,4,t=>182-80*t) + truss(294,371,4,t=>102+82*t) +
      path("M170 195 V183 H230 V195 Z",ochre,2) + repeat(5,i=>path(`M${170+i*12} 195 l6 -12 6 12`,ochre,1)) +
      arrow(199,115,199,172) + label(200,68,"Suspended span","middle") + leader("M201 75 V103") +
      label(60,54,"Arm","middle") + leader("M60 63 L75 104 L81 139") + label(201,279,"Main piers","middle") + leader("M160 269 L117 242 M238 269 L283 243"));
    const cableY = (x) => 80 + 73*(1-Math.pow((x-200)/110,2));
    const hangers = repeat(13,i=>{const x=98+i*17; return line(x,cableY(x),x,202,ink,1.1);});
    add("bridges-2", "The Load Path of a Hanging Deck", "Vertical hangers support the deck from the curved main cable. The cable crosses the towers and is anchored beyond them.",
      path("M21 198 L38 186 L48 216 H18 Z M379 198 L362 186 L352 216 H382 Z",ink,1.5,wash) +
      path("M82 235 L87 79 H94 L99 235 Z M301 235 L307 79 H314 L319 235 Z",ink,1.5,wash) +
      path("M32 194 Q63 155 90 80 Q200 226 310 80 Q337 150 368 194",ink,2.8) + hangers + line(47,203,353,203,ink,3.2) +
      arrow(198,136,198,105) + arrow(90,150,90,183) + arrow(309,150,309,183) +
      ground(64,112,236)+ground(288,336,236)+label(26,256,"Anchor") + leader("M49 242 L33 209") +
      label(197,44,"Main cable","middle") + leader("M201 51 L224 73 L245 140") +
      label(358,55,"Hanger","middle") + leader("M356 64 L333 89 L269 160") +
      label(198,279,"Deck","middle") + leader("M198 261 V210"));
  }

  // Engine mechanisms
  {
    add("steam-0", "The Atmospheric Pumping Stroke", "Air pressure pushes a piston into a cylinder containing condensed steam. The rocking beam lifts the pump rod at the opposite end.",
      path("M165 210 L190 108 H210 L237 210 Z",ink,1.8,wash) + ground(145,250,214) +
      path("M58 130 L341 77 L344 88 L61 141 Z",ink,2,wash) + circle(200,109,8,ink,1.5) +
      path("M64 139 V197 M339 88 V232",ink,3) + path("M32 157 V235 H99 V157",ink,2.4) +
      path("M36 195 H95 V202 H36 Z",ink,1.6,wash) + arrow(46,158,46,186) + arrow(83,158,83,186) +
      arrow(352,216,352,159) + label(52,51,"Atmosphere") + leader("M90 58 L114 75 L86 143") +
      label(268,41,"Beam") + leader("M281 46 L264 84") + label(262,266,"Pump rod") + leader("M318 251 L337 225") +
      label(65,265,"Cylinder","middle"));
    add("steam-1", "Two Chambers, Two Temperatures", "Steam flows from the warm working cylinder towards the cooled condenser, where it becomes liquid. The simplified section isolates this part of the engine cycle.",
      path("M54 85 V201 H150 V85",ink,2.5) + path("M58 114 H146 V124 H58 Z",ink,1.5,wash) + line(102,64,102,114,ink,4) +
      path("M149 179 H213 V151 H248 M149 189 H223 V161 H248",ink,1.7) + arrow(160,184,202,184) +
      path("M239 117 V223 H349 V117",ink,2.1) + surface(241,141,105) + path("M257 157 V202 H324 V157 Q324 147 315 147 H265 Q257 147 257 157 Z",ink,1.8,wash) +
      line(248,151,261,151,ink,1.7) + line(248,161,257,161,ink,1.7) +
      repeat(4,i=>path(`M${68+i*19} 173 q-4 -5 0 -11 q4 -6 0 -11`,ochre,1.1)) +
      repeat(3,i=>path(`M${270+i*17} 177 q-5 7 0 8 q5 -1 0 -8`,ochre,1.2)) +
      label(97,43,"Warm cylinder","middle") + label(291,78,"Cooling bath","middle") + leader("M294 85 V110 L337 143") +
      label(294,260,"Condenser","middle") + leader("M289 241 V204") + label(115,259,"Steam passage","middle") + leader("M161 244 L179 198"));
    // The planet is attached to the rod. A separate link holds the wheel centres apart.
    const sun = [165,176], planet = [221,134], r = 35;
    add("steam-2", "The Sun-and-Planet Motion", "The planet gear is attached to the connecting rod. Its centre travels around the sun gear, which is fixed to the flywheel shaft. The link holds their centres apart.",
      circle(...sun,70,light,1) + wheel(...sun,92,8) +
      path("M237 53 L254 57 L228 138 L215 132 Z",ink,1.6,wash) +
      gear(...sun,r,24,3) + gear(...planet,r,24,7) + line(...sun,...planet,ochre,4) +
      circle(...sun,5,ink,1.2,wash) + circle(...planet,5,ink,1.2,wash) +
      label(60,65,"Flywheel") + leader("M92 70 L115 91") + label(309,43,"Rod","middle") + leader("M303 50 L249 66") +
      label(308,113,"Planet") + leader("M303 118 L261 127") + label(304,199,"Link") + leader("M299 194 L263 177 L202 151") +
      label(157,292,"Sun and shaft","middle") + leader("M157 275 L160 216 L165 176"));
  }

  // Time and measurement
  {
    // Polar style on a level northern-hemisphere dial. For a 45° latitude,
    // the horizontal hour-line angle is atan(sin(latitude) * tan(hour angle)).
    const cx=197,cy=192,latitude=45*Math.PI/180;
    const hourLines = Array.from({length:11},(_,i)=>{
      const h=i-5, a=Math.atan(Math.sin(latitude)*Math.tan(h*15*Math.PI/180));
      const ex=cx+128*Math.sin(a),ey=cy-128*Math.cos(a);
      const lx=cx+143*Math.sin(a),ly=cy-143*Math.cos(a)+4;
      return line(cx,cy,ex,ey,h===0?ochre:light,h===0?2:1.15)+label(lx,ly,String((12+h-1)%12+1),"middle",ink,'font-style="italic"');
    }).join("");
    add("time-0", "A Dial in Local Solar Time", "The plan shows theoretical hour lines for a level horizontal dial at 45 degrees north. The gnomon is aligned to true north and parallel to Earth's axis.",
      path("M44 192 Q48 42 197 39 Q346 42 350 192",light,1) + hourLines +
      line(58,192,337,192,light,1.2) + arrow(cx,cy,cx,116) + dot(cx,cy) +
      label(197,25,"True north","middle") + label(193,227,"Foot of the gnomon","middle") + leader("M196 211 V197") +
      label(200,270,"Plan at latitude 45° north","middle",light,'font-style="italic"'));
    const px=145,py=79,len=142,a=12;
    const left=radial(px,py,len,90+a),right=radial(px,py,len,90-a);
    add("time-1", "The Length That Sets the Beat", "The length of a simple pendulum is measured from its pivot to the centre of the bob. With small swings, a longer pendulum oscillates more slowly.",
      ground(85,197,60) + path("M124 61 L145 79 L166 61 Z",ink,1.7,wash) +
      line(px,py,...left,light,1) + circle(...left,12,light,1.2) + line(px,py,...right,light,1) + circle(...right,12,light,1.2) +
      path(`M${left} A${len} ${len} 0 0 0 ${right}`,ochre,1.5) +
      line(px,py,px,py+len,ink,2.7) + circle(px,py+len,14,ink,1.7,wash) + dot(px,py) +
      line(224,py,224,py+len,light,1.15) + line(218,py,230,py,light,1.15) + line(218,py+len,230,py+len,light,1.15) +
      label(260,131,"Effective") + label(260,151,"length") + leader("M249 146 H224") + label(45,104,"Pivot") + leader("M78 100 L140 80") +
      label(208,275,"One full cycle returns to the starting side","middle",light,'font-style="italic"'));
    const globeX=137,globeY=146,globeR=78;
    const meridians=repeat(24,i=>{const a=i*15;return line(globeX,globeY,...radial(globeX,globeY,globeR,a),light,.75);});
    add("time-2", "Time Difference as Longitude", "Earth makes one complete turn of 360 degrees in a mean solar day. In this polar view a one-hour difference in mean solar time corresponds to 15 degrees of longitude.",
      circle(globeX,globeY,globeR,ink,1.7) + circle(globeX,globeY,globeR*.66,light,.8) + meridians +
      line(globeX,globeY,...radial(globeX,globeY,globeR,-90),ink,2.6) + line(globeX,globeY,...radial(globeX,globeY,globeR,-75),ochre,2.8) +
      path("M137 79 A67 67 0 0 1 154.34 81.29",ochre,2.3) + dot(globeX,globeY) +
      label(140,40,"Reference meridian","middle") + leader("M138 46 V65") +
      label(287,94,"1 hour = 15°","middle",ochre) + leader("M239 98 L196 102 L150 86") +
      label(273,164,"North Pole","middle") + leader("M231 157 L186 152 L142 146") +
      label(147,265,"Earth viewed from above the pole","middle",light,'font-style="italic"'));
  }
  return studies;
})();
