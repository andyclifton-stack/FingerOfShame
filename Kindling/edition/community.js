/* Four original spreads and their figures for the local field edition. */
(() => {
  "use strict";
  const edition = window.EDITION;
  const community = {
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
  };
  edition.parts[edition.parts.length - 1].chapters.push(community);
  const shelter = edition.parts.flatMap(part => part.chapters).find(chapter => chapter.id === "shelter");
  shelter.spreads.unshift({
    id: "shelter-night",
    title: "A Dry First Night",
    subtitle: "Choose a pitch while there is daylight",
    paragraphs: [
      "Set your pack down and walk a little before unpacking. Look above for dead limbs and underfoot for hollows that collect rain. Avoid stream channels, ravines and exposed crests. A level patch of durable ground with some shelter from the wind gives a tent a better start than the smooth sand at the river’s edge.",
      "Pitch the tent before darkness makes the job slow. Fit its rain cover, secure the guy lines and tuck any groundsheet edges inside the tent footprint so they cannot catch runoff. Put an insulating sleeping pad beneath each sleeper. Keep a light, dry clothes and the way out within easy reach."
    ],
    noteTitle: "Read the rain",
    note: "Stand at the sleeping place and look uphill. A shallow groove in bare soil can show where runoff crossed the site last time.",
    plates: ["study:shelter-night"],
    caution: "Keep stoves, charcoal and flames outside the tent. Choose a clear cooking place away from the sleeping area.",
    sources: [
      { title: "U.S. National Park Service · Finding and Setting Up a Campsite", url: "https://www.nps.gov/subjects/camping/finding-and-setting-up-a-campsite.htm" },
      { title: "U.S. National Park Service · What to Bring", url: "https://www.nps.gov/subjects/camping/what-to-bring.htm" }
    ]
  });
  edition.indexTerms.push("apprentice", "guy lines", "ledger", "maintenance", "stock card", "tare");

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

  drawing("shelter-night", "Choosing the Pitch", "Dry, level ground above a hollow keeps sleepers out of the route taken by runoff.",
    path("M13 152 Q60 159 103 180 Q126 192 151 198 Q174 203 188 197 Q222 176 246 173 L326 173 Q364 174 388 183","none",ink,1.9)+
    path("M16 157 Q73 173 104 186 M123 194 Q151 211 177 203","none",light,.9)+
    path("M141 198 Q160 203 180 199 Q163 207 141 198 Z","#b0c0b7","#809b91",1)+
    path("M225 173 L265 112 L316 112 L337 173 Z",paper,ink,1.65)+
    path("M225 173 L265 112 L287 173 Z","#d7c6a7",ink,1.45)+
    path("M245 172 L263 129 L274 172 Z","#7b705c",ink,1)+
    path("M264 113 L209 172 M316 112 L351 172","none",rust,1.05)+
    path("M206 170 l6 4 M347 174 l5 -4 M241 178 H324","none",ink,1.1)+
    repeated(5,i=>path(`M${39+i*14} ${99+i%2*5} l-8 13`,"none","#8d9f96",1.1))+
    path("M46 148 Q79 151 104 164 M100 157 L106 165 L95 166","none",rust,1.2)+
    path("M159 207 L142 228 H101 M376 176 L362 223 H328","none",light,1)+
    text(97,249,"Rain collects",17)+text(328,244,"Level ground",17)+
    text(267,78,"Tent and rain cover",17));
})();
