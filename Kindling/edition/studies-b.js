(() => {
  "use strict";
  const ink = "#514433";
  const rust = "#a46439";
  const light = "#b7a88e";
  const paper = "#e9ddc4";
  const pale = "#f3ead7";
  const dark = "#665742";
  const range = (count, build) => Array.from({ length: count }, (_, index) => build(index)).join("");
  const path = (d, fill = "none", stroke = ink, width = 1.6, extra = "") =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
  const line = (x1, y1, x2, y2, stroke = ink, width = 1.4, extra = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
  const ellipse = (x, y, rx, ry, fill = "none", stroke = ink, width = 1.4) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const box = (x, y, w, h, fill = "none", stroke = ink, width = 1.4) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const label = (x, y, value, anchor = "middle", size = 14) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Georgia, Times New Roman, serif" font-size="${size}" font-style="italic" fill="${ink}">${value}</text>`;
  const leader = (d) => path(d, "none", rust, 1);
  const svg = (title, content) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 310" role="img" aria-label="${title}" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
  const study = (title, description, drawing) => ({ title, description, svg: svg(title, drawing) });
  const studies = {};

  const coils = range(16, i => {
    const y = 239 - i * 10;
    const rx = 42 + 29 * Math.sin(i / 15 * Math.PI) - i * .18;
    return ellipse(185, y, rx, 10, paper, ink, 1.35) +
      path(`M${185-rx+5} ${y+3} Q${172-rx/2} ${y+11} 183 ${y+8}`, "none", light, .85);
  });
  studies["pottery-0"] = study("Building a Coiled Pot", "Each coil changes the vessel’s width. The cutaway shows the stack while the loose end reveals how the wall grows.", coils +
    ellipse(185, 88, 39.5, 9.2, pale) + ellipse(185, 88, 32, 5.2, dark) +
    path("M149 89 C157 99 181 99 204 94 C224 90 227 82 218 78 C207 73 206 68 219 64 C231 61 246 66 260 57", "none", ink, 9) +
    path("M149 89 C157 99 181 99 204 94 C224 90 227 82 218 78 C207 73 206 68 219 64 C231 61 246 66 260 57", "none", paper, 6) +
    leader("M240 64 L260 38 H291") + label(293, 35, "Fresh coil", "start") +
    leader("M119 161 H88 L68 143") + label(58, 135, "Belly") +
    leader("M224 232 L262 248 H284") + label(285, 255, "Foot", "start"));

  const hydriaBody = path("M171 63 Q200 58 229 63 L227 69 Q214 69 214 78 L216 100 Q222 111 241 119 C265 131 266 158 255 186 C245 213 225 231 214 235 L213 244 Q217 248 225 249 L226 255 Q200 262 174 255 L175 249 Q184 247 187 243 L186 235 C161 224 139 195 139 160 Q137 130 157 119 Q181 108 184 100 L186 78 Q187 70 173 70 Z",paper,ink,2.1);
  const handle = d => path(d,"none",ink,8)+path(d,"none",paper,4.5);
  studies["pottery-1"] = study("The Handles of a Hydria", "Side handles balance a lift. The taller handle behind the neck helps turn the jar to pour.", 
    handle("M214 111 C247 96 243 62 228 65") + hydriaBody +
    handle("M143 153 C111 154 122 126 145 139") + handle("M258 152 C287 153 282 127 258 139") +
    ellipse(200,63,29,4,pale) + ellipse(200,63,22,2.1,"none",light,.9) +
    path("M146 145 Q200 163 256 145 M142 155 Q202 173 258 155 M173 220 Q196 232 224 219 M184 245 Q199 250 216 245", "none", rust, 2) +
    range(8, i=>path(`M${147+i*4} ${169+i*2} Q${148+i*4} ${192+i*2} ${167+i*4} ${213+i}`,"none",light,.75)) +
    leader("M231 86 L281 54 H308") + label(298,44,"Pouring handle") +
    leader("M123 141 L91 120 H63") + label(66,111,"Lifting handle") +
    leader("M274 141 L299 163 H328") + label(330,181,"Matching grip") +
    leader("M194 256 L169 273 H140") + label(122,278,"Foot"));

  const profile = "M37 64 Q47 50 63 55 Q70 59 70 70 L74 78 L69 81 L71 85 L67 91 Q63 95 57 92 L56 100 L78 112 L83 130 L23 130 Q22 116 37 106 L45 101 L47 91 Q31 84 37 64 Z";
  const portrait = (dx, inverted) => `<g transform="translate(${dx} 26) scale(1.2)">`+
    box(11,39,84,101,inverted?ink:paper,rust,1.5)+path(profile,inverted?paper:ink,inverted?paper:ink,1.2)+
    path("M40 65 Q53 58 66 67 M58 71 Q62 68 66 71 M39 108 Q51 121 76 126 M41 112 Q56 126 65 128", "none",inverted?ink:paper,1.8)+
    ellipse(64,72,1.4,1.4,inverted?ink:paper,"none",0)+"</g>";
  studies["pottery-2"] = study("Two Ways to Draw a Figure", "The left figure has pale lines cut within a dark silhouette. The right figure keeps the clay colour and has painted dark lines.", 
    portrait(33,false)+portrait(233,true)+ label(97,225,"Black figure")+label(297,225,"Red figure")+
    line(165,137,231,137,light,.8)+ellipse(198,137,3,3,rust,"none")+
    label(97,250,"Incised detail","middle",13)+label(297,250,"Brushed detail","middle",13));

  const warp = range(18, i => line(81+i*14,54,81+i*14,245,ink,2.3) +
    line(82+i*14,55,82+i*14,244,light,.6));
  const weftSegment = (x,y,count,colour,parity) =>
    line(x-5,y,x+14*(count-1)+5,y,colour,5) + range(count,i=>(i+parity)%2===0?line(x+i*14,y-3.3,x+i*14,y+3.3,ink,2.4):"");
  const woven = range(12, row => {
    const y=225-row*7, leftCount=6+Math.floor(row/3), rightStart=leftCount;
    return weftSegment(81,y,leftCount,rust,row) + weftSegment(81+rightStart*14,y,18-rightStart,dark,row) +
      path(`M${81+14*(leftCount-1)+3} ${y-3.5} q6 3.5 0 7`,"none",rust,1.5);
  });
  studies["textiles-1"] = study("The Path of a Tapestry Weft", "The vertical warp stays under tension. Different coloured wefts return within their own regions instead of crossing the full width.",
    warp + woven + box(66,45,268,10,paper,ink,1.6) + box(66,242,268,10,paper,ink,1.6) +
    line(74,49,325,49,light,.85) + line(74,248,325,248,light,.85) +
    leader("M263 104 L279 70 L298 31 H313") + label(326,35,"Warp") +
    path("M77 140 C66 140 63 149 73 151 L169 151","none",rust,3.4) +
    leader("M83 140 L56 114 H34") + label(38,105,"Weft") +
    leader("M187 218 L173 267 H149") + label(131,285,"Colour boundary"));

  const motif = ["000010000","000111000","001010100","010010010","001010100","000111000","000010000"];
  const cells = motif.map((row,r)=>row.split("").map((bit,c)=>box(40+c*11.5,70+r*12,11.5,12,bit==="1"?rust:pale,light,.75)).join("")).join("");
  const card = (x,y,row)=>box(x,y,151,23,paper,ink,1.35)+ellipse(x+6,y+11,1.7,1.7,ink,"none")+ellipse(x+145,y+11,1.7,1.7,ink,"none")+
    range(9,c=>row[c]==="1"?ellipse(x+19+c*14,y+11,3.2,3.2,pale,ink,1.1):line(x+17+c*14,y+11,x+21+c*14,y+11,light,1));
  studies["textiles-2"] = study("From Motif to Punch Card", "A sampled pattern row is transferred to a card. Reading the card sequence repeatedly reproduces the motif.", 
    cells + box(38,105,108,13,"none",ink,1.6) + leader("M147 112 H177 L199 128") +
    range(5,r=>card(202,65+r*31,motif[r+1])) +
    range(4,r=>line(208,88+r*31,208,96+r*31,rust,1.7)+line(347,88+r*31,347,96+r*31,rust,1.7)) +
    label(92,193,"Design on a grid")+label(278,244,"Linked pattern cards")+
    label(200,281,"One card selects one row of the weave.","middle",14));

  const typeBlock = (x,y,letter) =>
    path(`M${x} ${y} l33 -11 23 16 -33 12 Z`,pale) +
    path(`M${x} ${y} l23 17 v47 l-23 -18 Z`,paper)+
    path(`M${x+23} ${y+17} l33 -12 v47 l-33 12 Z`,"#c8b89e")+
    range(4,i=>line(x+28+i*6,y+22-i*2,x+28+i*6,y+53-i*2,light,.7))+
    `<g transform="translate(${x+28} ${y+4}) matrix(-1 .34 .78 .56 0 0)"><text text-anchor="middle" y="9" fill="${ink}" font-family="Georgia, serif" font-weight="bold" font-size="27">${letter}</text></g>`;
  studies["printing-1"] = study("The Face of a Letter", "Individual reversed sorts hold raised letters. Their inked faces leave readable letters when paper is pressed against them.",
    typeBlock(68,107,"E")+typeBlock(100,96,"P")+typeBlock(132,85,"Y")+typeBlock(164,74,"T")+
    leader("M174 68 L169 43 H126") + label(106,37,"Raised faces") +
    leader("M152 137 L169 164 H204") + label(238,170,"Type bodies") +
    path("M91 213 L246 183 L313 216 L157 248 Z",pale) +
    range(2,i=>path(`M${92+i*2} ${217+i*2} L157 ${252+i*2} L313 ${220+i*2}`,"none",light,.8))+
    `<g transform="matrix(1 -.2 .86 .45 143 225)"><text font-family="Georgia, serif" font-size="35" font-weight="bold" fill="${ink}">TYPE</text></g>`+
    leader("M271 225 L287 245 H306")+label(303,263,"Impression"));

  const folioSheet = (x,y,left,right) => box(x,y,126,84,pale,ink,1.5)+
    line(x+63,y+3,x+63,y+81,rust,1.1,'stroke-dasharray="3 4"')+
    label(x+31.5,y+54,left,"middle",34)+label(x+94.5,y+54,right,"middle",34)+
    range(3,i=>line(x+14,y+65+i*3,x+49,y+65+i*3,light,.8)+line(x+77,y+65+i*3,x+112,y+65+i*3,light,.8));
  studies["printing-2"] = study("Imposing a Folio", "The outside face carries pages four and one. The other face carries pages two and three. One fold brings them into reading order.", 
    folioSheet(46,72,"4","1")+folioSheet(229,72,"2","3")+
    label(109,58,"Outside of sheet")+label(292,58,"Inside of sheet")+
    path("M158 171 Q170 188 182 194 M242 171 Q229 188 219 194","none",rust,1.2)+
    path("M158 211 Q182 200 200 209 Q218 194 241 190 L240 247 Q218 250 200 265 Q178 257 158 263 Z",paper)+
    path("M200 209 V265 M157 266 Q179 259 200 269 Q221 252 242 251","none",ink,1.1)+
    path("M165 222 Q178 216 191 219 M165 231 Q179 225 191 228 M210 219 Q220 212 233 210 M210 228 Q222 220 233 219","none",light,1.1)+
    label(200,290,"One sheet, two leaves, four pages"));

  const plank = (i) => {
    const x=152+i*13.3, y=219-i*18.2;
    return path(`M${x} ${y} l12 2 22 -31 -11 -5 Z`,paper,ink,1.7) +
      line(x+6,y-2,x+25,y-28,light,.9)+ellipse(x+18,y-13,1.4,1.4,rust,"none");
  };
  studies["navigation-0"] = study("The Clinker Hull in Section", "A cutaway shows neighbouring strakes overlapping. Their laps stiffen the length of the boat and are fastened together.", 
    path("M34 130 Q86 147 151 148 Q192 143 246 114 Q215 159 168 172 Q116 181 67 165 Q47 153 34 130 Z",paper,ink,1.7)+
    range(3,i=>path(`M${41+i*7} ${138+i*7} Q123 ${172+i*7} ${234-i*8} ${126+i*9}`,"none",ink,1))+
    path("M36 129 Q93 126 148 128 Q185 126 245 114 Q187 139 152 144 Q87 144 36 129 Z",pale,ink,1.2)+
    range(6,i=>path(`M${60+i*25} ${131-i*.3} l15 7 q6 3 12 1 l-13 -8`,"none",light,1))+
    path("M34 130 Q29 123 28 113 M246 114 Q251 110 251 105","none",ink,2)+
    label(110,200,"Strakes along the hull")+
    `<g transform="translate(70 22)">${range(5,plank)}</g>`+
    leader("M265 173 L293 135 H320")+label(337,129,"Lap")+
    leader("M256 200 L294 219 H324")+label(326,236,"Fastening")+
    label(246,273,"Section through the side"));

  const compass = (x,y,r) =>
    ellipse(x,y,r,r,"none",rust,.9)+range(8,i=>`<g transform="rotate(${i*45} ${x} ${y})">`+
      path(`M${x} ${y} l${-r*.12} ${-r*.22} L${x} ${y-r*(i%2?.7:1.1)} Z`,i%2?light:ink,ink,.6)+
      path(`M${x} ${y} l${r*.12} ${-r*.22} L${x} ${y-r*(i%2?.7:1.1)} Z`,pale,ink,.6)+"</g>")+
    ellipse(x,y,2.1,2.1,rust,"none");
  const bay = "M37 159 L54 148 L62 149 L69 135 L85 133 L93 149 L100 143 L107 152 L120 146 L135 158 L144 152 L151 164 L162 166 L172 180 L190 175 L201 164 L214 164 L222 148 L233 147 L242 133 L250 136 L258 122 L272 115 L284 120 L300 111 L307 100 L321 99 L333 85 L352 80 L364 85 L364 63 L37 63 Z";
  studies["navigation-1"] = study("A Coast and Its Bearings", "An illustrative coastline shows two harbours, a compass rose and lines of bearing. Compare a voyage with the rose to read its direction.",
    box(36,62,329,172,"none",light,.9)+
    path("M48 226 L323 64 M77 232 L355 68 M37 191 L251 64 M37 205 L340 205 M76 64 L355 224 M200 64 L200 233 M37 111 L341 231","none",light,.7)+
    path(bay,paper,ink,1.4)+
    range(14,i=>path(`M${44+i*20} 69 l-6 7 m7 -4 l-7 8`,"none",light,.7))+
    compass(289,187,25)+label(289,151,"N","middle",11)+
    ellipse(110,152,3,3,rust,"none")+ellipse(213,166,3,3,rust,"none")+
    label(104,133,"West Haven","end",13)+label(226,149,"East Haven","end",13)+
    path("M110 156 Q128 195 167 189 T213 171","none",rust,1.9,'stroke-dasharray="5 4"')+
    label(201,263,"An imagined shore with a coastal passage"));

  const clockFace = (x,y,hour) => {
    const a=hour*Math.PI/6;
    return ellipse(x,y,43,43,pale,ink,1.9)+ellipse(x,y,37,37,"none",light,.9)+
      range(12,i=>{const b=i*Math.PI/6;return line(x+35*Math.sin(b),y-35*Math.cos(b),x+31*Math.sin(b),y-31*Math.cos(b),ink,1.25);})+
      line(x,y,x+23*Math.sin(a),y-23*Math.cos(a),ink,3.2)+line(x,y,x,y-29,rust,2.1)+ellipse(x,y,2.7,2.7,ink,"none");
  };
  studies["navigation-2"] = study("Two Hours West", "Local noon with 2 p.m. at the reference meridian gives a time difference of two hours, equivalent to thirty degrees west.", 
    clockFace(102,101,12)+clockFace(297,101,2)+label(102,164,"Ship · noon")+label(297,164,"Reference · 2 p.m.")+
    path("M53 226 Q200 174 347 226 Q201 266 53 226 Z","none",ink,1.3)+
    range(9,i=>{let x=74+i*31;return path(`M${x} ${223-Math.sin((i+1)*Math.PI/10)*20} Q${x-11} 225 ${x} ${228+Math.sin((i+1)*Math.PI/10)*16}`,"none",light,.8);})+
    path("M160 204 Q152 226 160 245 M220 204 Q216 227 220 246","none",rust,2)+
    path("M160 250 v8 h60 v-8","none",rust,1)+label(190,281,"30° west")+
    label(156,193,"Ship","end",12)+label(227,193,"Reference","start",12));

  const kernel = (x,y,rot) => `<g transform="rotate(${rot} ${x} ${y})">`+
    ellipse(x,y,2.2,4.3,paper,ink,.8)+line(x,y-2.6,x,y+2.3,rust,.65)+"</g>";
  const chaff = (x,y,rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">`+
    path("M-5 1 Q0 -3 7 -2 Q2 2 -5 1 Z",paper,ink,.8)+line(6,-2,10,-4,ink,.65)+"</g>";
  studies["grain-1"] = study("Air Separates the Harvest", "The dense kernels fall close to the winnowing basket while the lighter chaff travels downwind.",
    path("M47 150 Q92 157 141 118 Q139 146 105 161 Q72 177 47 150 Z",paper,ink,1.8)+
    path("M47 150 Q83 137 141 118 Q94 151 47 150 Z",pale,ink,1.3)+
    range(10,i=>{let x=54+i*8,y=151-(i/10)**1.5*29;return path(`M${x} ${y} q4 8 12 9`,"none",light,.95);})+
    range(7,i=>kernel(70+i*8,144-i*2.5,(i*29)%68))+
    range(12,i=>kernel(124+i*4 + 9*Math.sin(i*2.4),116-i*7.9+i*i*1.68,(i*31)%150))+
    range(10,i=>chaff(152+i*17,103+i*3.1+Math.cos(i*2)*6,(i*17)%80-39))+
    range(3,i=>path(`M${137+i*14} ${75+i*9} q19 -8 37 -5 h53 q16 0 20 -6`, "none",rust,.85))+
    line(121,247,186,247,light,1)+range(5,i=>kernel(138+i*8,244-(i%2),i*27))+
    label(76,193,"Basket")+label(257,54,"Air current")+
    leader("M281 131 L298 158 H315")+label(314,178,"Chaff")+
    leader("M160 222 L205 227 H227")+label(257,233,"Kernels"));

  const stone = (x,y,rx,ry,depth) =>
    path(`M${x-rx} ${y} a${rx} ${ry} 0 0 0 ${2*rx} 0 v${depth} a${rx} ${ry} 0 0 1 ${-2*rx} 0 Z`,paper,ink,1.5)+
    range(23,i=>{let a=(i+1)*Math.PI/24;let sx=x-rx*Math.cos(a),sy=y+ry*Math.sin(a);return line(sx,sy+2,sx-1,sy+depth-2,light,.85);})+
    ellipse(x,y,rx,ry,pale,ink,1.5);
  const grooves = (x,y,rx,ry) => range(9,i=>{
    const a=i*2*Math.PI/9;
    return range(3,j=>{
      let radius=.2+j*.18;
      let ex=a+.34+j*.14;
      const sx=x+rx*radius*Math.cos(a),sy=y+ry*radius*Math.sin(a),tx=x+rx*.93*Math.cos(ex),ty=y+ry*.93*Math.sin(ex);
      return path(`M${sx} ${sy} Q${(sx+tx)/2+3} ${(sy+ty)/2-2} ${tx} ${ty}`,"none",j===0?rust:light,j===0?1.55:.9);
    });
  });
  studies["grain-2"] = study("Inside the Millstones", "The lifted runner reveals the patterned working face below. Grain enters centrally and works outwards to the rim.",
    stone(189,188,96,30,17)+grooves(189,188,94,29)+ellipse(189,188,12,4,paper,ink,1)+
    stone(189,107,96,29,18)+ellipse(189,107,14,5.2,dark)+
    range(5,i=>kernel(185+(i%3)*4,97-i*9,i*13))+
    path("M190 140 V160 M187 155 L190 161 L193 155", "none",rust,1.3)+
    leader("M262 98 L285 77 H312")+label(329,64,"Runner")+
    leader("M271 202 L298 218 H317")+label(326,237,"Bedstone")+
    leader("M133 193 L90 245 H64")+label(75,265,"Dressed furrows")+
    leader("M184 60 L154 42 H125")+label(108,36,"Grain"));

  const brick = (x,y) =>
    path(`M${x} ${y} l75 -22 32 18 -75 24 Z`,pale,ink,1.35)+
    path(`M${x} ${y} l32 20 v22 l-32 -19 Z`,paper,ink,1.35)+
    path(`M${x+32} ${y+20} l75 -24 v22 l-75 24 Z`,"#d3b99b",ink,1.35)+
    range(11,i=>line(x+38+i*6,y+24-i*1.88,x+35+i*6,y+30-i*1.88,light,.7));
  studies["architecture-1"] = study("The Hand Brick Mould", "The wooden sides give wet clay its dimensions. The newly released green brick can hold that shape during drying.",
    path("M53 117 L173 80 L245 115 L122 155 Z M74 117 L173 88 L222 113 L122 146 Z",paper,ink,1.7,'fill-rule="evenodd"')+
    path("M53 117 L122 155 V178 L53 141 Z",paper,ink,1.65)+
    path("M122 155 L245 115 V139 L122 178 Z","#cdbb9b",ink,1.65)+
    path("M74 117 L173 88 V107 L92 131 Z M173 88 L222 113 L204 118 L173 105 Z",pale,ink,1.1)+
    range(5,i=>path(`M63 ${125+i*3} Q84 ${136+i*3} 113 ${151+i*3}`,"none",light,.75))+
    range(5,i=>path(`M136 ${153+i*3} Q170 ${143+i*3} 231 ${122+i*3}`,"none",light,.75))+
    ellipse(65,132,1.5,1.5,dark,"none")+ellipse(111,157,1.5,1.5,dark,"none")+
    brick(204,206)+
    leader("M173 83 L187 57 H205")+label(227,50,"Wooden mould")+
    leader("M248 239 L230 260 H205")+label(184,278,"Unfired brick"));

  const straw = (x,y,length,dy,tone,i) => path(`M${x} ${y} q${length*.47} ${dy*.57-2} ${length} ${dy} m-4 -1.3 l6 2.5`,"none",tone,i%4===0?1.35:.8);
  studies["architecture-2"] = study("The Layers of a Thatched Roof", "A roof section shows a renewed weathering coat above earlier layers and the timber carrying them.", 
    path("M71 91 L281 197 L277 204 L67 99 Z",paper,ink,1.2)+
    path("M84 103 L259 189 L250 204 L76 118 Z","#cfbd9c",ink,1.3)+
    range(5,i=>path(`M${86+i*3} ${107+i} Q165 ${148+i} ${248+i} ${190+i}`,"none",light,.8))+
    path("M66 87 Q131 123 289 185 L282 200 Q158 149 66 98 Z",paper,ink,1.2)+
    range(25,i=>{let n=i%5;let x=69+Math.floor(i/5)*40;return straw(x,87+(x-69)*.47+n*2,46+n*2,21+n*.35,i%3?dark:light,i);})+
    path("M65 68 Q166 112 292 167 L285 184 Q183 146 65 88 Z",paper,ink,1.2)+
    range(33,i=>{let n=i%6,x=68+Math.floor(i/6)*36;return straw(x,70+(x-68)*.44+n*2.55,41+n*1.5,18+n*.5,i%3?rust:ink,i);})+
    leader("M178 124 L211 81 H266")+label(289,71,"Weathering coat")+
    leader("M234 164 L280 151 H316")+label(337,141,"Earlier coat")+
    leader("M183 160 L167 209 H136")+label(114,229,"Rafter")+
    label(198,276,"Section at the eaves"));

  studies["textiles-0"] = study("Twist on a Drop Spindle", "Loose wool narrows to an overlapping bundle of fibres. The weighted spindle turns below it and the spun yarn is wound onto its shaft.",
    path("M104 84 Q91 75 101 66 Q90 52 107 51 Q111 35 124 44 Q135 30 148 42 Q161 36 170 48 Q183 45 180 60 Q190 64 182 76 Q174 86 178 94 Q169 91 159 80 Q147 89 136 82 Q116 94 104 84 Z",pale,ink,1.35)+
    range(9,i=>path(`M${106+i*7} ${56+Math.sin(i)*8} q-6 7 0 11 q6 4 10 -3 q4 -3 7 -2`,"none",light,.95))+
    range(8,i=>path(`M${154+i*3} ${75+i} C${164+i*3} ${89+i*2} ${190+i} ${94+i*3} 199 ${116+i*.6}`,"none",i%3?light:ink,.85))+
    path("M199 115 Q202 128 200 144 L201 155","none",rust,2)+
    path("M198 151 Q201 142 204 152 L206 248 L203 265 L199 250 Z",paper)+
    path("M202 167 Q218 185 219 209 Q202 218 188 210 Q189 184 202 167 Z",paper,ink,1.4)+
    range(10,i=>{let w=4+i*.95,y=171+i*4;return path(`M${202-w} ${y+6} q${w} 1 ${2*w} -5`,"none",rust,1);})+
    path("M178 223 Q180 213 202 210 Q226 212 230 222 Q227 231 203 232 Q183 231 178 223 Z",paper,ink,1.7)+
    path("M180 222 Q201 229 229 221 M187 219 Q203 213 219 219","none",dark,.8)+
    path("M166 237 C141 236 139 225 153 220 M147 219 L154 220 L152 227","none",rust,1)+
    leader("M111 47 L91 33 H71")+label(66,29,"Wool")+
    leader("M201 135 L241 100 H271")+label(286,94,"New yarn")+
    leader("M222 222 L261 201 H282")+label(303,196,"Whorl")+
    label(196,294,"The whorl keeps the spindle turning."));

  const mouldScreen = `<g transform="matrix(1 -.21 .53 .66 57 131)">`+
    box(0,0,213,118,paper,ink,2)+box(8,9,196,100,pale,ink,1.1)+
    range(28,i=>line(9,11+i*3.48,202,11+i*3.48,light,.8))+
    range(8,i=>line(17+i*25,9,17+i*25,108,ink,1.1))+
    path("M13 114 H199 M4 10 V102","none",light,1)+
    path("M115 51 Q132 30 144 39 Q140 49 133 56 L141 72 L123 64 L106 73 L113 60 L102 56 Z","none",rust,2)+
    "</g>";
  studies["printing-0"] = study("A Papermaker’s Laid Mould", "Fine wires and their transverse supports hold the fibres as water drains. A wire shape can leave a watermark in the finished sheet.",
    mouldScreen+
    path("M57 131 L120 209 L333 164 V172 L119 218 L57 140 Z",paper,ink,1.5)+
    path("M119 209 V217 M61 137 L116 206","none",light,1)+
    leader("M114 132 L102 95 H77")+label(70,86,"Fine laid wires")+
    leader("M189 129 L193 77 H221")+label(247,67,"Chain lines")+
    leader("M218 139 L257 104 H294")+label(321,98,"Watermark")+
    leader("M144 210 L167 247 H212")+label(258,255,"Wooden frame")+
    label(200,287,"Water drains through the wire face."));

  const seedWheel = ellipse(125,186,47,47,pale,ink,2.5)+ellipse(125,186,42,42,"none",dark,1)+
    range(12,i=>{let a=i*Math.PI/6;return line(125,186,125+41*Math.cos(a),186+41*Math.sin(a),dark,1.3);})+
    ellipse(125,186,5,5,paper,ink,1.4);
  studies["grain-0"] = study("The Work of a Seed Drill", "A simplified side view shows seed passing from a hopper through a delivery tube to a narrow furrow. The ground wheel follows the cultivated surface.",
    path("M38 231 Q77 230 103 233 Q140 236 174 231 Q200 228 219 234 L234 238 L250 228 Q285 230 312 231 H364","none",ink,1.2)+
    range(21,i=>path(`M${39+i*15} ${237+(i%3)*2} l7 1 m-3 4 l6 -1`,"none",light,.75))+
    seedWheel+
    path("M124 183 L209 148 L337 91 L342 94 L213 157 L128 190 Z",paper,ink,1.7)+
    path("M164 80 L252 80 L238 123 L222 141 H199 L182 123 Z",paper,ink,1.8)+
    ellipse(208,80,44,5,pale,ink,1.3)+
    range(9,i=>kernel(178+i*7,80+(i%3)*.7,i*15))+
    path("M201 141 H221 V153 H201 Z",paper,ink,1.3)+
    path("M205 154 L215 200 L226 220 L232 217 L223 195 L212 154 Z",pale,ink,1.5)+
    path("M216 199 L239 226 L221 232 L211 213 Z",paper,ink,1.55)+
    range(4,i=>kernel(222+i*11,232+i*.5,i*14))+
    path("M247 124 Q229 150 226 183","none",rust,.9,'stroke-dasharray="3 3"')+
    leader("M195 100 L143 75 H115")+label(97,65,"Hopper")+
    leader("M219 178 L259 157 H293")+label(319,151,"Seed tube")+
    leader("M111 213 L79 253 H53")+label(72,274,"Ground wheel")+
    leader("M245 232 L270 254 H296")+label(322,274,"Seed in furrow"));

  const frameTimber = (x,y,w,h) => box(x,y,w,h,paper,ink,1.55)+
    (w>h?line(x+5,y+h*.42,x+w-5,y+h*.55,light,.9):line(x+w*.35,y+4,x+w*.55,y+h-4,light,.9));
  studies["architecture-0"] = study("The Framed Wall", "The posts and rails define the structural bays. One panel shows exposed woven wattle, while a neighbouring panel carries an earthen daub finish.",
    box(61,92,239,130,pale,ink,1)+
    range(10,i=>line(76+i*10,101,76+i*10,214,dark,2.3))+
    range(18,i=>{let y=105+i*6;return path(`M67 ${y} q7 -3 13 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0`,"none",i%3?rust:light,1.55);})+
    path("M191 98 L296 98 V217 H190 Z",paper,ink,.8)+
    range(28,i=>{let x=198+(i*29)%90,y=112+(i*13)%95;return path(`M${x} ${y} q4 -1 7 0`,"none",light,.68);})+
    path("M194 101 H209 L295 199 V217 H289 Z",paper,ink,1.55)+
    path("M200 104 L291 207", "none",light,.9)+
    frameTimber(57,84,249,14)+frameTimber(57,215,249,15)+
    frameTimber(57,97,12,118)+frameTimber(178,97,13,118)+frameTimber(294,97,12,118)+
    range(6,i=>ellipse([63,185,300][i%3],i<3?91:222,1.8,1.8,dark,"none"))+
    leader("M117 149 L93 61 H67")+label(71,51,"Wattle")+
    leader("M243 128 L261 62 H294")+label(311,52,"Daub")+
    leader("M183 208 L164 251 H135")+label(111,260,"Post")+
    leader("M259 170 L324 181 H344")+label(352,176,"Brace")+
    label(192,285,"The rails connect the upright posts."));

  window.STUDIES_B = studies;
})();
