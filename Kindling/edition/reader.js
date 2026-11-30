(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const E = window.EDITION;

  /* ── Icons ─────────────────────────────────────────────── */
  const icons = {
    openBook:'<path d="M3 5.5c3.2-.8 6-.1 9 1.8 3-1.9 5.8-2.6 9-1.8v13c-3.3-.8-6.2-.2-9 1.5-2.8-1.7-5.7-2.3-9-1.5z"/><path d="M12 7.3v12.4"/>',
    smallBook:'<path d="M3 5.2c3.5-.9 6.2-.1 9 1.8 2.8-1.9 5.5-2.7 9-1.8v13c-3.2-.8-6-.1-9 1.5-3-1.6-5.8-2.3-9-1.5zM12 7v12.5"/>',
    flame:'<path d="M12 2.8c-2 3.6-5.6 5.4-5.6 10.4a5.6 5.6 0 0 0 11.2 0c0-3.3-1.6-4.6-2.3-6.6-.6 2.2-1.6 2.9-2.3 2.9.6-2.8 0-4.6-1-6.7z"/><path d="M12 20c-1.6 0-2.7-1.1-2.7-2.6 0-1.8 1.5-2.5 2.2-4 .9 1.7 3.2 2.4 3.2 4.1 0 1.4-1.1 2.5-2.7 2.5z"/>',
    contents:'<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r=".8"/><circle cx="3.5" cy="12" r=".8"/><circle cx="3.5" cy="18" r=".8"/>',
    bookmark:'<path d="M6 3.5h12v17l-6-4-6 4z"/>',
    full:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>', exitFull:'<path d="M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5"/>',
    left:'<path d="m14.5 5-7 7 7 7"/>', right:'<path d="m9.5 5 7 7-7 7"/>', close:'<path d="m5 5 14 14M19 5 5 19"/>',
    search:'<circle cx="10" cy="10" r="6.5"/><path d="m15.5 15.5 5 5"/>',
    hand:'<path d="M9 13V4.7a1.7 1.7 0 0 1 3.4 0v6.4-2.8a1.5 1.5 0 0 1 3 0v3-1.7a1.5 1.5 0 0 1 3 0v2.3-.9a1.4 1.4 0 0 1 2.8 0v4.6c0 4-2.8 6.4-6.2 6.4h-1c-2.6 0-4.3-1.1-5.8-3.2l-4.4-5.9a1.5 1.5 0 0 1 2.3-1.9L9 14"/>',
    nib:'<path d="m5 19 3.1-8.2 9.6-7.3 2.5 2.5-7.3 9.6zM5 19l7.7-7.7"/><circle cx="12.8" cy="11.2" r="1"/><path d="M4 21h15"/>',
    sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
    mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5m0-5-5 5"/>',
    tree:'<circle cx="5" cy="6" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="12" r="2.2"/><path d="M7.2 6.4c5 .4 4.5 5.2 9.6 5.5M7.2 17.6c5-.4 4.5-5.2 9.6-5.5"/>',
    method:'<path d="M9 5h11M9 12h11M9 19h11"/><path d="M4 4.2 5.3 3v4.5M3.8 10.5c.6-.9 2.6-.8 2.4.6-.1.8-2.4 2.1-2.4 2.4h2.5M3.9 17.2c.6-.6 2.4-.6 2.3.6 0 .6-.8.8-1.2.8.6 0 1.4.3 1.3 1-.1 1.1-2 1.1-2.5.4"/>',
    rule:'<path d="M3 16.5 16.5 3 21 7.5 7.5 21z"/><path d="m7 13 2 2m1-5 1.5 1.5M13 7l2 2m1-5 1.5 1.5"/>',
    caution:'<path d="M12 3.5 21.5 20h-19z"/><path d="M12 9.5v5M12 17.3v.2"/>',
    link:'<path d="M9.5 14.5 14.5 9.5M10 7l1.5-1.5a4 4 0 0 1 5.7 5.7L15.7 12.7M14 17l-1.5 1.5a4 4 0 0 1-5.7-5.7L8.3 11.3"/>'
  };
  const icon = (name, cls = "") => '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + "</svg>";
  document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = icon(el.dataset.icon); });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const roman = n => { let r = ""; for (const [v, s] of [[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]]) while (n >= v) { r += s; n -= v; } return r; };
  const words = ["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen","Twenty"];

  /* ── Sources: the field edition's essays, plates and drawings ── */
  const original = {};
  [...window.CHAPTERS_A, ...window.CHAPTERS_B, window.RECORDS].forEach(c => c.spreads.forEach((s, j) => { original[c.id + "-" + j] = s; }));
  const archives = new Map(window.ARCHIVE_PLATES.map(a => [a.id, a]));
  const studies = { ...window.STUDIES_A, ...window.STUDIES_B };
  const drawings = window.DRAWINGS;
  // The field edition's diagrams were lettered in Georgia; reletter them to match the book.
  const reletter = svg => svg.replace(/font-family="Georgia[^"]*"/g, 'font-family="Cormorant, Georgia, serif" font-weight="600"')
    .replace(/font-size="([\d.]+)"/g, (_, n) => 'font-size="' + (+n * 1.14).toFixed(1) + '"');
  const hero = { src: "assets/waterwheel.webp", title: "The overshot waterwheel", description: "Water enters the buckets from above. Its weight turns the wheel and the shaft that runs into the mill.", credit: "Original copperplate-style illustration made with ImageGen for the Illustrated Field Edition." };
  function plate(key, s) {
    if (key === "hero") return hero;
    if (key === "met") return { src: "assets/met-" + s.object + ".jpg", photo: true, title: s.figureTitle, description: s.figureText,
      credit: "The Metropolitan Museum of Art · " + s.credit + " · Public domain (Open Access)", sourceUrl: s.sources[0].url, sourceTitle: "Museum object record" };
    const [kind, id] = key.split(":");
    if (kind === "archive") { const a = archives.get(id); if (!a) throw new Error("Missing archive plate " + id); return a; }
    if (kind === "study") {
      if (drawings[id]) return { ...drawings[id], credit: "New explanatory drawing for this edition." };
      const st = studies[id]; if (!st) throw new Error("Missing drawing " + id);
      return { ...st, svg: reletter(st.svg), credit: "Explanatory drawing from the Illustrated Field Edition." };
    }
    throw new Error("Unknown plate " + key);
  }

  /* ── The book's model ── */
  const spreads = [], byId = {};
  let chapterNo = 0;
  E.parts.forEach((part, pi) => {
    part.index = pi;
    part.chapters.forEach(ch => {
      ch.no = ++chapterNo; ch.part = part;
      ch.spreads = ch.spreads.map((def, j) => {
        const base = def.ref ? original[def.ref] : {};
        if (!base) throw new Error("Missing essay " + def.ref);
        const s = { ...base, ...def, id: def.id || def.ref, chapter: ch, part, j, n: spreads.length };
        s.plates = (def.plates || []).map(k => plate(k, s));
        if (!s.plates.length) throw new Error("No plate for " + s.id);
        spreads.push(s); byId[s.id] = s;
        return s;
      });
    });
  });
  const textOf = s => [s.title, s.subtitle, ...(s.paragraphs || []), s.noteTitle, s.note, s.method && s.method.steps.join(" "),
    s.rule && s.rule.text, s.caution, s.connection, s.chapter.title].filter(Boolean).join(" ");

  /* ── Page plan: every physical page, in order. Odd pages fall on the left. ── */
  const pages = [];
  const plan = (kind, meta, render) => { pages.push({ kind, meta, render }); return pages.length - 1; };
  plan("cover", { title: "Front cover" }, () => cover(false));
  plan("endpaper", { title: "Endpaper" }, () => endpaper());
  plan("halftitle", { title: "Half-title" }, () => halfTitle());
  plan("frontis", { title: "Frontispiece" }, () => frontispiece());
  plan("title", { title: "Title page" }, () => titlePage());
  const howToPage = plan("howto", { title: "How to read this book" }, i => howTo(i));
  const firstDaysPage = plan("firstdays", { title: "The first hundred days" }, i => firstDays(i));
  const contentsPage = plan("contents", { title: "Contents" }, i => contents(i, 0));
  plan("contents", { title: "Contents" }, i => contents(i, 1));
  E.parts.forEach(part => {
    part.page = plan("part", { title: "Part " + part.numeral + " · " + part.title, part }, i => partLeft(part, i));
    plan("part", { title: "Part " + part.numeral + " · " + part.title, part }, i => partRight(part, i));
    part.chapters.forEach(ch => {
      ch.page = pages.length;
      ch.spreads.forEach(s => {
        s.page = plan("text", { title: s.title, part, spread: s }, i => textPage(s, i));
        plan("plate", { title: s.title, part, spread: s }, i => platePage(s, i));
      });
    });
    part.end = pages.length - 1;
  });
  const treePage = plan("tree", { title: "The tree of making" }, i => tree(i, 0));
  plan("tree", { title: "The tree of making" }, i => tree(i, 1));
  // Index: terms found in the text of each spread, plus terms a spread declares.
  const escRe = t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const indexEntries = [...new Set([...E.indexTerms, ...spreads.flatMap(s => s.terms || [])])].map(term => {
    const re = new RegExp("\\b" + escRe(term) + "(s|es|ed|ing|ings|ation)?\\b", "i");
    const hits = spreads.filter(s => re.test(textOf(s)) || (s.terms || []).includes(term));
    return { term, hits };
  }).filter(e => e.hits.length).sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));
  const indexPageCount = indexEntries.length > 124 ? 4 : 2;
  const perIndexPage = Math.ceil(indexEntries.length / indexPageCount);
  let indexPage = 0;
  for (let k = 0; k < indexPageCount; k++) {
    const at = plan("index", { title: "Index" }, i => indexLeaf(i, k));
    if (!k) indexPage = at;
  }
  plan("colophon", { title: "Colophon" }, i => colophon(i));
  plan("endpaper", { title: "Endpaper" }, () => endpaper());
  plan("cover", { title: "Back cover" }, () => cover(true));
  const endPage = pages.length - 1, pageCount = endPage - 1;

  /* ── Page furniture ── */
  const sideOf = i => (i % 2 ? "verso" : "recto");
  const thumb = (part, i) => part ? '<div class="thumb ' + sideOf(i) + '" style="--slot:' + part.index + ';--tab:' + part.colour + '" aria-hidden="true"><span>' + part.numeral + "</span></div>" : "";
  const folio = i => '<div class="folio">' + i + "</div>";
  const leaf = (cls, i, inner, part, attrs = "") => '<article class="page ' + cls + " " + sideOf(i) + '" data-index="' + i + '"' + attrs + ">" + thumb(part, i) + '<div class="page-face">' + inner + "</div></article>";
  const goto = (page, html, cls = "") => '<button class="goto ' + cls + '" data-goto="' + page + '">' + html + "</button>";
  const art = p => p.svg || (p.photo
    ? '<span class="mount"><img draggable="false" class="photo" src="' + esc(window.BOOK_ASSETS?.[p.src] || p.src) + '" alt="' + esc(p.description || p.title) + '"><i></i><i></i><i></i><i></i></span>'
    : '<img draggable="false" class="print" src="' + esc(window.BOOK_ASSETS?.[p.src] || p.src) + '" alt="' + esc(p.description || p.title) + '">');
  const shortCredit = p => p.sourceTitle && !p.photo ? "From " + p.sourceTitle : p.photo ? "Photograph · The Metropolitan Museum of Art" : p.svg ? "" : "Field edition frontispiece";

  // Gilt emblem: a flame within a toothed wheel.
  const emblem = () => {
    const teeth = Array.from({ length: 18 }, (_, k) => {
      const a = k * 20 * Math.PI / 180, b = (k * 20 + 9) * Math.PI / 180, p = (r, t) => (60 + r * Math.cos(t)).toFixed(1) + " " + (60 + r * Math.sin(t)).toFixed(1);
      return (k ? "L" : "M") + p(46, a) + " L" + p(53, a + .05) + " L" + p(53, b - .05) + " L" + p(46, b);
    }).join(" ") + " Z";
    return '<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="' + teeth + '" stroke-width="1.6"/><circle cx="60" cy="60" r="40" stroke-width="1"/>' +
      '<path d="M60 30c-6 10-15 15-15 29a15 15 0 0 0 30 0c0-9-4-12-6-18-1.6 6-4.5 8-6.4 8 1.6-8 0-12.6-2.6-19z" stroke-width="2"/><path d="M60 80c-4.4 0-7.3-3-7.3-7 0-4.8 4-6.8 6-11 2.5 4.6 8.6 6.4 8.6 11 0 3.9-3 7-7.3 7z" stroke-width="1.6"/>' +
      Array.from({ length: 12 }, (_, k) => { const t = k * 30 * Math.PI / 180; return '<path d="M' + (60 + 57 * Math.cos(t)).toFixed(1) + " " + (60 + 57 * Math.sin(t)).toFixed(1) + " L" + (60 + 59.5 * Math.cos(t)).toFixed(1) + " " + (60 + 59.5 * Math.sin(t)).toFixed(1) + '" stroke-width="1"/>'; }).join("") + "</svg>";
  };
  const corner = cls => '<svg class="corner ' + cls + '" viewBox="0 0 60 60" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M4 56V14Q4 4 14 4h42"/><path d="M10 56V20q0-10 10-10h36"/><path d="M14 22c6-1 8-3 8-8M22 14c0 7-2 9-8 8" /><circle cx="18" cy="18" r="1.6" fill="currentColor"/></svg>';

  /* ── Covers and front matter ── */
  function cover(back) {
    const frame = corner("tl") + corner("tr") + corner("bl") + corner("br");
    if (!back) return '<article class="page cover front" data-density="hard"><div class="cover-face">' + frame +
      '<small class="cover-top">An Illustrated Field Guide</small><span class="cover-emblem">' + emblem() + "</span><h1>" + esc(E.title) +
      '</h1><span class="cover-rule"></span><p>to Rebuilding Civilization</p><small class="cover-foot">Field Edition · Volume I</small></div></article>';
    return '<article class="page cover back" data-density="hard"><div class="cover-face">' + frame +
      '<span class="cover-emblem small">' + emblem() + '</span><p class="blurb">When the lights go out, knowledge is the first thing lost and the hardest to find again. <em>' + esc(E.title) +
      "</em> gathers the essentials — clean water, fire, food, materials, power and the means to remember — into " + spreads.length +
      " illustrated spreads. Each one explains the principle behind a technology, then gives a method to try, a number to remember and the dangers to respect.</p>" +
      '<span class="cover-rule"></span><small class="cover-foot">' + E.parts.length + " parts · " + chapterNo + " chapters · " + spreads.length + " spreads</small></div></article>";
  }
  const endpaper = () => '<article class="page endpaper" data-density="hard"><div class="endpaper-face"></div></article>';
  const halfTitle = () => '<article class="page paper-plain half-title recto"><div class="page-face"><span class="ht-emblem">' + emblem() + '</span><h1>' + esc(E.title) + '</h1><span class="ht-rule"></span></div></article>';
  const frontispiece = () => '<article class="page paper-plate frontis verso"><div class="page-face"><figure class="plate-figure"><div class="plate-art">' + art(hero) +
    '</div><figcaption class="plate-caption"><span class="plate-label">Frontispiece</span><h2>' + esc(hero.title) + "</h2></figcaption></figure></div></article>";
  const titlePage = () => '<article class="page paper-plain title-page recto"><div class="page-face"><small class="tp-kicker">An Illustrated Field Guide to</small><small class="tp-kicker big">Rebuilding Civilization</small>' +
    "<h1>" + esc(E.title) + '</h1><div class="ornament centre" aria-hidden="true"></div><p class="tp-sub">In which the knowledge of water, fire, food, materials, power and record-keeping is set down plainly, with ' +
    spreads.reduce((n, s) => n + s.plates.length, 0) + ' plates and drawings, for those who must begin again.</p><div class="tp-foot"><span class="tp-mark">' + emblem() + '</span><small>Illustrated Field Edition</small><small>MMXXVI</small></div></div></article>';

  function howTo(i) {
    const row = (cls, ic, name, text) => '<div class="key-row ' + cls + '"><span class="key-icon">' + icon(ic) + "</span><div><strong>" + name + "</strong><p>" + text + "</p></div></div>";
    return leaf("paper-text howto fit", i, '<div class="running-head">Before you begin</div><h1>How to Read This Book</h1><p class="leaf-subtitle">Every spread works the same way</p><div class="ornament" aria-hidden="true"></div>' +
      '<p class="lede">The left-hand page explains a principle: why a thing works. The right-hand page shows it and tells you what to do. Chapters follow roughly the order in which a community needs them.</p>' +
      row("k-note", "nib", "Field note", "Something to look for, test or remember in the field.") +
      row("k-method", "method", "Method", "Numbered steps to follow, in order.") +
      row("k-rule", "rule", "Rule of thumb", "A number or check worth knowing by heart.") +
      row("k-caution", "caution", "Caution", "A danger to respect. Read these first.") +
      row("k-link", "link", "Connection & see also", "Where one craft leads to another. Select a page number to go there.") +
      '<div class="key-row k-tabs"><span class="key-icon tabs">' + E.parts.map(p => '<i style="--tab:' + p.colour + '"></i>').join("") + '</span><div><strong>Thumb tabs</strong><p>The coloured tab on each page’s edge shows which of the five parts you are in.</p></div></div>' + folio(i));
  }
  function firstDays(i) {
    const phases = [...new Set(E.firstDays.map(f => f.phase))];
    const groups = phases.map(phase => '<section class="days-phase"><h2>' + esc(phase) + '</h2><ul>' +
      E.firstDays.filter(f => f.phase === phase).map(f => {
        const page = byId[f.go].page;
        return '<li>' + goto(page, '<span><strong>' + esc(f.title) + '</strong> ' + esc(f.text) + '</span><small>p. ' + page + '</small>') + '</li>';
      }).join('') + '</ul></section>').join('');
    return leaf("paper-text first-days fit", i, '<div class="running-head right">Before you begin</div><h1>The First Hundred Days</h1>' + groups + folio(i));
  }
  function contents(i, half) {
    const groups = half ? E.parts.slice(3) : E.parts.slice(0, 3);
    const row = (title, page, cls = "") => '<li class="' + cls + '">' + goto(page, "<span>" + title + '</span><i class="dots"></i><span class="pg">' + page + "</span>") + "</li>";
    const body = groups.map(p => '<li class="part-row" style="--tab:' + p.colour + '">' + goto(p.page, '<small>Part ' + p.numeral + "</small><span>" + esc(p.title) + "</span>") + "</li>" +
      p.chapters.map(c => row('<em>' + roman(c.no) + "</em> " + esc(c.title), c.page)).join("")).join("");
    const extra = half ? '<li class="part-row back">' + goto(treePage, "<small>After</small><span>The Book’s End</span>") + "</li>" + row("The Tree of Making", treePage) + row("Index", indexPage) + row("Colophon", endPage - 2) : "";
    const front = half ? "" : row("How to Read This Book", howToPage, "front") + row("The First Hundred Days", firstDaysPage, "front");
    return leaf("paper-text contents-page fit", i, '<div class="running-head' + (half ? " right" : "") + '">Contents</div>' + (half ? '<div class="contents-spacer"></div>' : "<h1>Contents</h1>") + '<ol class="toc">' + front + body + extra + "</ol>" + folio(i));
  }

  /* ── Part openers ── */
  function partLeft(part, i) {
    return leaf("paper-text part-open fit", i, '<div class="part-band" style="--tab:' + part.colour + '"></div><div class="part-numeral" style="--tab:' + part.colour + '">' + part.numeral + '</div><small class="part-word">Part ' + part.word + "</small><h1>" + esc(part.title) +
      '</h1><div class="ornament" aria-hidden="true"></div><p class="part-intro">' + esc(part.intro) + '</p><ol class="part-chapters">' +
      part.chapters.map(c => "<li>" + goto(c.page, "<em>" + roman(c.no) + "</em><span>" + esc(c.title) + '</span><i class="dots"></i><span class="pg">' + c.page + "</span>") + "</li>").join("") + "</ol>" + folio(i), part);
  }
  function partRight(part, i) {
    const p = plate(part.plate);
    return leaf("paper-plate part-plate", i, '<div class="running-head">Part ' + part.numeral + '</div><figure class="plate-figure"><div class="plate-art">' + art(p) + '</div><figcaption class="plate-caption"><h2>' + esc(p.title) + "</h2><p>" + esc(p.description) + '</p><p class="plate-credit">' + esc(shortCredit(p)) + "</p></figcaption></figure>" + folio(i), part);
  }

  /* ── Spreads ── */
  function textPage(s, i) {
    return leaf("paper-text fit", i, '<div class="running-head">Part ' + s.part.numeral + " · " + esc(s.part.title) + '</div><div class="chapter-label" style="--tab:' + s.part.colour + '">Chapter ' + roman(s.chapter.no) + '<span class="mini-rule"></span>' + esc(s.chapter.title) + "</div>" +
      '<h1 class="' + (s.title.length > 18 ? "long-title" : "") + '">' + esc(s.title) + '</h1><p class="leaf-subtitle">' + esc(s.subtitle) + '</p><div class="ornament" aria-hidden="true"></div>' +
      '<div class="prose">' + s.paragraphs.map(p => "<p>" + esc(p) + "</p>").join("") + "</div>" +
      '<aside class="field-note"><div class="note-head">' + icon("nib") + "Field note</div><p><strong>" + esc(s.noteTitle) + ".</strong> " + esc(s.note) + "</p></aside>" + folio(i), s.part);
  }
  const methodCard = m => '<div class="card method"><div class="card-head">' + icon("method") + esc(m.title || "Method") + "</div><ol>" + m.steps.map(t => "<li>" + esc(t) + "</li>").join("") + "</ol></div>";
  const ruleCard = r => '<div class="card rule"><div class="card-head">' + icon("rule") + 'Rule of thumb</div><div class="rule-row"><strong>' + esc(r.value) + "</strong><p>" + esc(r.text) + "</p></div></div>";
  const cautionCard = t => '<div class="card caution"><div class="card-head">' + icon("caution") + "Caution</div><p>" + esc(t) + "</p></div>";
  const connectionCard = t => '<div class="card connection"><div class="card-head">' + icon("link") + "Connection</div><p>" + esc(t) + "</p></div>";
  const cardsOf = s => [s.method && methodCard(s.method), s.rule && ruleCard(s.rule), s.caution && cautionCard(s.caution), s.connection && connectionCard(s.connection)].filter(Boolean).join("");
  const seeAlso = s => s.see ? '<div class="see-also"><span>See also</span>' + s.see.map(id => { const t = byId[id]; return goto(t.page, esc(t.title) + " <small>p. " + t.page + "</small>"); }).join("") + "</div>" : "";
  function platePage(s, i) {
    const p = s.plates[0], cards = cardsOf(s), credit = shortCredit(p);
    return leaf("paper-plate fit" + (cards ? " has-cards" : ""), i, '<div class="running-head">' + esc(s.chapter.title) + '</div><figure class="plate-figure"><div class="plate-art' + (p.photo ? " is-photo" : "") + '">' + art(p) +
      '</div><figcaption class="plate-caption"><span class="plate-label">Plate ' + roman(s.n + 1) + "</span><h2>" + esc(p.title) + "</h2><p>" + esc(p.description || s.figureText) + "</p>" +
      (credit ? '<p class="plate-credit">' + esc(credit) + "</p>" : "") + "</figcaption></figure>" + (cards ? '<div class="cards">' + cards + "</div>" : "") + seeAlso(s) + folio(i), s.part);
  }

  /* ── Back matter ── */
  const treeEdges = [["fire","clay"],["fire","food"],["fire","iron"],["fire","hearth"],["safewater","health"],["health","hearth"],["shelter","bridges"],["clay","bridges"],["clay","records"],
      ["grain","records"],["grain","food"],["grain","wind"],["textiles","printing"],["iron","motion"],["iron","steam"],["records","printing"],["motion","water"],["motion","wind"],
      ["motion","time"],["water","electricity"],["steam","electricity"],["printing","navigation"],["time","navigation"],["water","mill-community"],["records","mill-community"]];
  function tree(i, half) {
    const cols = [85, 250, 415, 585, 750, 915], rows = [138, 236, 334, 432];
    const at = { fire:[0,0], safewater:[0,1], shelter:[0,2], grain:[0,3], clay:[1,0], food:[1,1], health:[1,2], textiles:[1,3],
      iron:[2,0], hearth:[2,1], bridges:[2,2], records:[2,3], motion:[3,0], printing:[3,3], water:[4,0], wind:[4,1], steam:[4,2], time:[4,3], electricity:[5,1], navigation:[5,3], "mill-community":[5,2] };
    const chapters = Object.fromEntries(E.parts.flatMap(p => p.chapters).map(c => [c.id, c]));
    const pos = id => [cols[at[id][0]], rows[at[id][1]]];
    const edgeSvg = treeEdges.map(([a, b]) => { const [x1, y1] = pos(a), [x2, y2] = pos(b), sx = x1 + 66, ex = x2 - 70, mid = (sx + ex) / 2;
      return '<path d="M' + sx + " " + y1 + " C" + mid + " " + y1 + " " + mid + " " + y2 + " " + ex + " " + y2 + '" class="t-edge"/><path d="M' + (ex - 7) + " " + (y2 - 4) + " L" + (ex + 1) + " " + y2 + " L" + (ex - 7) + " " + (y2 + 4) + '" class="t-head"/>'; }).join("");
    const nodeSvg = Object.keys(at).map(id => { const c = chapters[id], [x, y] = pos(id), col = c.part.colour;
      return '<g class="t-node" data-goto="' + c.page + '" tabindex="0" role="link" aria-label="' + esc(c.title) + ", page " + c.page + '"><rect x="' + (x - 66) + '" y="' + (y - 25) + '" width="132" height="50" rx="7" style="--tab:' + col + '"/>' +
        '<text x="' + x + '" y="' + (y + 1) + '" class="t-title">' + esc(id === "mill-community" ? "The village mill" : c.title) + '</text><text x="' + x + '" y="' + (y + 17) + '" class="t-page">' + roman(c.no) + " · p. " + c.page + "</text></g>"; }).join("");
    const heads = ["Beginnings", "Crafts", "Materials", "Machines", "Power", "Reach"].map((h, k) => '<text x="' + cols[k] + '" y="92" class="t-col">' + h + "</text>").join("");
    const title = half ? '<text x="980" y="50" class="t-legend" text-anchor="end">Arrows lead from what you need</text><text x="980" y="70" class="t-legend" text-anchor="end">to what it makes possible.</text>'
                       : '<text x="20" y="54" class="t-heading">The Tree of Making</text>';
    const foot = half ? '<text x="980" y="510" class="t-legend" text-anchor="end">Select a chapter to turn to it.</text>' : '<text x="20" y="510" class="t-legend">Nothing here is made from nothing.</text>';
    return leaf("paper-text tree-page", i, '<div class="running-head' + (half ? " right" : "") + '">' + (half ? "What depends on what" : "After the last chapter") + '</div><div class="tree-art"><svg viewBox="' + half * 500 + ' 0 500 530" preserveAspectRatio="xMidYMid meet" role="img" aria-label="The tree of making, a diagram of which chapters depend on which">' +
      title + heads + '<g>' + edgeSvg + "</g>" + nodeSvg + foot + "</svg></div>" + folio(i));
  }
  function indexLeaf(i, k) {
    const items = indexEntries.slice(k * perIndexPage, (k + 1) * perIndexPage);
    let letter = "";
    const list = items.map(e => { const L = e.term[0].toUpperCase(), head = L !== letter ? '<li class="ix-letter">' + (letter = L) + "</li>" : "";
      return head + "<li><span>" + esc(e.term) + "</span> " + e.hits.slice(0, 5).map(s => goto(s.page, String(s.page), "ix-ref")).join(", ") + "</li>"; }).join("");
    return leaf("paper-text index-page fit", i, '<div class="running-head' + (k % 2 ? " right" : "") + '">Index</div>' + (k ? "" : "<h1>Index</h1>") + '<ul class="ix">' + list + "</ul>" + folio(i));
  }
  function colophon(i) {
    return leaf("paper-text colophon fit", i, '<div class="running-head">Colophon</div><span class="col-emblem">' + emblem() + "</span><h1>Colophon</h1>" +
      "<p>Set in <em>Cormorant</em>, after the sixteenth-century types of Claude Garamond, with <em>DM Sans</em> for labels; both under the SIL Open Font Licence.</p>" +
      "<p>Historical plates are public domain, from Project Gutenberg, The Met’s Open Access collection, the Science History Institute, the Library of Congress and Wikimedia Commons. Full credits are in each spread’s reading view.</p>" +
      "<p>Essays on mills, engines, bridges, clocks, crafts and records, and their drawings, come from the Illustrated Field Edition. The chapters on water, health, fire, food, lime, soap, iron, electricity and latitude are new.</p>" +
      '<p class="warning"><strong>A field guide, not a teacher.</strong> Practise every method at small scale before relying on it, treat each caution as written in earnest, and seek skilled help whenever a life is at stake.</p>' + folio(i));
  }

  /* ── Render the book ── */
  const book = $("#book"), shell = $("#book-shell");
  book.innerHTML = pages.map((p, i) => p.render(i)).join("");

  /* ── State ── */
  const localKey = "kindling-reader-v2";
  let saved = { page: 0, marks: [], sound: true };
  try {
    let disk = JSON.parse(localStorage.getItem(localKey));
    if (!disk) {
      disk = JSON.parse(localStorage.getItem("kindling-reader-v1"));
      if (disk) {
        const added = new Set(["shelter-night","mill-store","mill-maintenance","mill-apprentice"]);
        const previousPages = pages.map((p, i) => added.has(p.meta.spread?.id) ? null : i).filter(i => i !== null);
        disk.page = previousPages[disk.page];
        if (Array.isArray(disk.marks)) disk.marks = disk.marks.map(n => previousPages[n]);
      }
    }
    if (disk && typeof disk === "object") {
      if (Number.isInteger(disk.page) && disk.page >= 0 && disk.page <= endPage) saved.page = disk.page;
      if (Array.isArray(disk.marks)) saved.marks = [...new Set(disk.marks.filter(n => Number.isInteger(n) && pages[n] && pages[n].meta.spread))];
      if (typeof disk.sound === "boolean") saved.sound = disk.sound;
    }
  } catch {}
  const persist = () => { try { localStorage.setItem(localKey, JSON.stringify(saved)); } catch {} };
  let reader = null, currentPage = saved.page, isSingle = false, loaded = false, measuredSize = "";
  const spreadStart = p => (p % 2 ? p : Math.max(1, p - 1));
  const spreadAt = p => pages[p] && pages[p].meta.spread;
  const partAt = p => pages[p] && pages[p].meta.part;

  /* ── Typesetting: step down the type until each page fits ── */
  const levels = ["compact", "close-set", "tight"], overfull = [];
  function fits(m, h) {
    const face = m.querySelector(".page-face");
    if (face.scrollHeight > face.clientHeight + 1) return false;
    const a = m.querySelector(".plate-art");
    return !a || a.clientHeight >= h * (m.classList.contains("has-cards") ? .36 : .42);
  }
  function fitPages() {
    const width = shell.clientWidth / (isSingle ? 1 : 2), height = shell.clientHeight, size = width + "x" + height;
    if (document.fonts.status !== "loaded" || size === measuredSize || !width) return;
    measuredSize = size; overfull.length = 0;
    const host = document.createElement("div");
    host.style.cssText = "position:fixed;left:-4000px;top:0;visibility:hidden;pointer-events:none";
    document.body.append(host);
    for (const leafEl of book.querySelectorAll(".fit")) {
      const m = leafEl.cloneNode(true);
      m.classList.remove(...levels);
      m.style.cssText = "display:block;position:relative;width:" + width + "px;height:" + height + "px";
      host.replaceChildren(m);
      let chosen = "";
      if (!fits(m, height)) for (const lv of levels) { m.classList.remove(...levels); m.classList.add(lv); chosen = lv; if (fits(m, height)) break; }
      if (!fits(m, height)) overfull.push(+leafEl.dataset.index);
      leafEl.classList.remove(...levels);
      if (chosen) leafEl.classList.add(chosen);
    }
    host.remove();
  }
  Promise.all([document.fonts.load("500 18px Cormorant"), document.fonts.load("italic 500 18px Cormorant"), document.fonts.load('600 14px "DM Sans"')])
    .then(() => document.fonts.ready).then(() => { measuredSize = ""; fitPages(); });

  function sizeBook() {
    const width = document.documentElement.clientWidth, height = window.innerHeight;
    isSingle = width <= 760;
    const verticalRoom = height - (height <= 720 ? 180 : isSingle ? 210 : 245);
    const outerMargin = isSingle ? 42 : Math.min(110, width * .07);
    const ratio = isSingle ? .65 : .8;
    const leafWidth = Math.floor(Math.min((width - outerMargin) / (isSingle ? 1 : 2), Math.max(200, verticalRoom) * ratio, 600));
    const leafHeight = Math.round(leafWidth / ratio);
    shell.style.width = (leafWidth * (isSingle ? 1 : 2)) + "px";
    shell.style.height = leafHeight + "px";
    if (reader) {
      reader.getSettings().minWidth = isSingle ? leafWidth : Math.max(1, leafWidth - 2);
      reader.getSettings().width = isSingle ? 390 : 480;
      reader.update(); fitPages();
    }
    return leafWidth;
  }
  const initialWidth = sizeBook();
  reader = new St.PageFlip(book, {
    width: isSingle ? 390 : 480, height: 600, size: "stretch", minWidth: isSingle ? initialWidth : initialWidth - 2, minHeight: 1, maxWidth: 800, maxHeight: 1000,
    autoSize: false, usePortrait: true, showCover: true, startPage: currentPage, drawShadow: true, maxShadowOpacity: .45,
    flippingTime: 760, useMouseEvents: false, showPageCorners: false, mobileScrollSupport: true
  });

  /* ── Progress strip ── */
  const progress = $("#progress");
  const segs = [{ from: 1, to: E.parts[0].page - 1, label: "Front matter", colour: "#8a8470" },
    ...E.parts.map(p => ({ from: p.page, to: p.end, label: "Part " + p.numeral + " · " + p.title, colour: p.colour, page: p.page })),
    { from: treePage, to: endPage - 1, label: "Tree of making, index and colophon", colour: "#8a8470", page: treePage }];
  progress.innerHTML = segs.map(s => '<button class="seg" style="flex:' + (s.to - s.from + 1) + ";--tab:" + s.colour + '" data-goto="' + (s.page ?? 1) + '" title="' + esc(s.label) + '" aria-label="Go to ' + esc(s.label) + '"><span>' + esc(s.label.split(" · ")[0]) + "</span></button>").join("") + '<i class="progress-mark" id="progress-mark"></i>';
  progress.addEventListener("click", ev => { const b = ev.target.closest("[data-goto]"); if (b) turnTo(+b.dataset.goto); });

  function syncPage(page, save = true) {
    currentPage = page;
    readingPage = page;
    if (save) { saved.page = page; persist(); }
    const first = page === 0, last = page === endPage, start = spreadStart(page);
    const label = first ? "Front cover" : last ? "Back cover" : isSingle || page === 0 ? "Page " + page : "Pages " + start + "–" + (start + 1);
    $("#page-label").textContent = label;
    $("#total-pages").textContent = pageCount;
    const meta = pages[page].meta, part = partAt(page) || partAt(start);
    $("#mast-location").textContent = first || last ? E.subtitle : (part ? "Part " + part.numeral + " · " + part.title + (meta.spread || spreadAt(start) ? " — " + (meta.spread || spreadAt(start)).title : "") : meta.title);
    $("#page-announcement").textContent = label + ". " + meta.title;
    $("#previous").disabled = first; $("#next").disabled = last;
    $("#next").classList.toggle("beckon", first);
    shell.classList.toggle("front-only", first && !isSingle); shell.classList.toggle("back-only", last && !isSingle);
    const s = spreadAt(start) || spreadAt(page);
    $("#save-button").disabled = !s;
    const marked = !!s && saved.marks.includes(s.page);
    shell.classList.toggle("marked", marked);
    $("#save-button").setAttribute("aria-pressed", String(marked));
    $("#save-button").title = marked ? "Remove bookmark (B)" : "Bookmark this spread (B)";
    $("#save-button").setAttribute("aria-label", marked ? "Remove bookmark" : "Bookmark this spread");
    $("#progress-mark").style.left = (page / endPage * 100) + "%";
    progress.querySelectorAll(".seg").forEach((b, k) => b.classList.toggle("here", page >= segs[k].from && page <= segs[k].to));
    book.querySelectorAll(".page").forEach((el, k) => el.toggleAttribute("inert", !(k === page || k === start || k === start + 1)));
  }
  reader.on("flip", ev => { if (loaded) syncPage(ev.data); });
  reader.on("init", () => { loaded = true; syncPage(reader.getCurrentPageIndex()); });
  let lastRustle = 0;
  reader.on("changeState", ev => { if (ev.data === "flipping" && performance.now() - lastRustle > 250) { lastRustle = performance.now(); rustle(); } });
  let readingPage = currentPage;
  reader.loadFromHTML(book.querySelectorAll(".page"));
  syncPage(currentPage, false);
  let resizeFrame;
  window.addEventListener("resize", () => { cancelAnimationFrame(resizeFrame); resizeFrame = requestAnimationFrame(() => { sizeBook(); syncPage(reader.getCurrentPageIndex()); }); });

  /* ── Sound: a soft paper rustle, synthesised ── */
  let audio;
  function rustle() {
    if (!saved.sound || reduced.matches) return;
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      const dur = .42, n = Math.floor(audio.sampleRate * dur), buf = audio.createBuffer(1, n, audio.sampleRate), d = buf.getChannelData(0);
      let last = 0;
      for (let k = 0; k < n; k++) { const t = k / n, env = Math.min(1, t / .06) * Math.pow(1 - t, 2.2) * (.55 + .45 * Math.abs(Math.sin(t * 23))); last = last * .55 + (Math.random() * 2 - 1) * .45; d[k] = last * env; }
      const src = audio.createBufferSource(), band = audio.createBiquadFilter(), gain = audio.createGain();
      src.buffer = buf; band.type = "bandpass"; band.frequency.value = 1900 + Math.random() * 500; band.Q.value = .6; gain.gain.value = .22;
      src.connect(band).connect(gain).connect(audio.destination); src.start();
    } catch {}
  }
  const soundBtn = $("#sound-button");
  const syncSound = () => { soundBtn.innerHTML = icon(saved.sound ? "sound" : "mute"); soundBtn.setAttribute("aria-pressed", String(saved.sound)); soundBtn.title = saved.sound ? "Page sounds on" : "Page sounds off"; };
  soundBtn.onclick = () => { saved.sound = !saved.sound; persist(); syncSound(); notify(saved.sound ? "Page sounds on" : "Page sounds off"); };
  syncSound();

  /* ── Navigation ── */
  function navigate(forward) {
    if (reader.getState() !== "read" || (!forward && currentPage === 0) || (forward && currentPage === endPage)) return;
    if (reduced.matches) forward ? reader.turnToNextPage() : reader.turnToPrevPage();
    else forward ? reader.flipNext("bottom") : reader.flipPrev("bottom");
  }
  function turnTo(page) {
    page = Math.max(0, Math.min(endPage, page));
    const requested = page;
    if (!isSingle && page > 0 && page < endPage && page % 2 === 0) page -= 1;
    if (reader.getState() !== "read") reader.getRender().finishAnimation();
    reader.turnToPage(page);
    syncPage(reader.getCurrentPageIndex());
    readingPage = requested;
  }
  $("#previous").onclick = () => navigate(false); $("#next").onclick = () => navigate(true);
  $("#title-page").onclick = () => turnTo(0);

  // Hold the page for the whole gesture, from either outer edge.
  let drag = null, handledEdgeClick = false;
  const localPoint = ev => { const r = book.getBoundingClientRect(); return { x: ev.clientX - r.left, y: ev.clientY - r.top }; };
  function edgeDirection(p) {
    const w = book.clientWidth, edge = Math.min(90, w * (isSingle ? .24 : .13));
    if (p.x <= edge && currentPage > 0) return -1;
    if (p.x >= w - edge && currentPage < endPage) return 1;
    return 0;
  }
  book.addEventListener("pointerdown", ev => {
    handledEdgeClick = false;
    if (!ev.isPrimary || ev.button !== 0 || reader.getState() !== "read" || ev.target.closest("[data-goto],a,button")) return;
    const p = localPoint(ev), dir = edgeDirection(p);
    if (!dir) return;
    drag = { id: ev.pointerId, start: p, dir, moved: false, abandoned: false };
    book.setPointerCapture(ev.pointerId); book.style.cursor = "grabbing";
  });
  function foldAt(p) {
    const bounds = reader.getBoundsRect();
    const virtualEdge = drag.dir === 1 ? book.clientWidth : -book.clientWidth;
    const x = isSingle ? virtualEdge + (p.x - drag.start.x) * 2 : p.x;
    reader.getFlipController().fold({ x, y: Math.max(1, Math.min(bounds.height - 1, p.y)) });
  }
  book.addEventListener("pointermove", ev => {
    const p = localPoint(ev);
    if (!drag) { book.style.cursor = ev.target.closest("[data-goto]") ? "pointer" : edgeDirection(p) || currentPage === 0 ? "grab" : "default"; return; }
    if (ev.pointerId !== drag.id || drag.abandoned) return;
    if (!drag.moved) {
      const dx = Math.abs(p.x - drag.start.x), dy = Math.abs(p.y - drag.start.y);
      if (ev.pointerType === "touch" && dy > dx && dy > 8) { drag.abandoned = true; return; }
      if (dx < 3 && dy < 3) return;
      drag.moved = true; rustle();
      reader.getFlipController().fold(drag.start);
    }
    foldAt(p);
  });
  function release(ev, cancel) {
    if (!drag || (ev.pointerId != null && drag.id !== ev.pointerId)) return;
    const { id, start, dir, moved, abandoned } = drag;
    handledEdgeClick = true;
    if (moved) { if (cancel) foldAt(start); reader.getFlipController().stopMove(); }
    else if (!abandoned && !cancel) navigate(dir === 1);
    drag = null; book.style.cursor = "default";
    if (book.hasPointerCapture(id)) book.releasePointerCapture(id);
  }
  book.addEventListener("pointerup", e => release(e, false)); book.addEventListener("pointercancel", e => release(e, true));
  book.addEventListener("lostpointercapture", e => release(e, true));
  window.addEventListener("blur", () => release({}, true));
  book.addEventListener("click", ev => {
    const t = ev.target.closest("[data-goto]");
    if (t) { ev.preventDefault(); turnTo(+t.dataset.goto); return; }
    if (currentPage === 0 && !drag && !handledEdgeClick) navigate(true);
  });
  book.addEventListener("keydown", ev => { const t = ev.target.closest("[data-goto]"); if (t && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); turnTo(+t.dataset.goto); } });

  /* ── Dialogs ── */
  const contentsPanel = $("#contents-panel"), readPanel = $("#reader-panel"), jump = $("#jump-panel");
  const closeDialogs = () => document.querySelectorAll("dialog[open]").forEach(d => d.close());
  document.querySelectorAll("[data-close]").forEach(btn => btn.onclick = () => btn.closest("dialog").close());
  document.querySelectorAll("dialog").forEach(d => d.addEventListener("click", ev => {
    if (ev.target !== d) return;
    const r = d.getBoundingClientRect();
    if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) d.close();
  }));
  const notify = message => { const t = $("#toast"); t.textContent = message; t.classList.add("show"); clearTimeout(notify.timer); notify.timer = setTimeout(() => t.classList.remove("show"), 1700); };
  function toggleMark() {
    const s = spreadAt(spreadStart(currentPage)) || spreadAt(currentPage); if (!s) return;
    const exists = saved.marks.includes(s.page);
    saved.marks = exists ? saved.marks.filter(x => x !== s.page) : [...saved.marks, s.page];
    syncPage(currentPage); notify(exists ? "Bookmark removed" : "Spread bookmarked");
  }
  $("#save-button").onclick = toggleMark;

  let tab = "all";
  const list = $("#contents-list"), search = $("#search");
  function setTab(next) {
    tab = next;
    [["all", $("#all-tab")], ["saved", $("#saved-tab")]].forEach(([n, b]) => { b.classList.toggle("active", n === tab); b.setAttribute("aria-pressed", String(n === tab)); });
    fillContents();
  }
  function snippet(s, q) {
    const t = textOf(s), at = t.toLowerCase().indexOf(q);
    if (at < 0) return "";
    const from = Math.max(0, at - 36), to = Math.min(t.length, at + q.length + 46);
    return '<span class="hit">' + (from ? "…" : "") + esc(t.slice(from, at)) + "<mark>" + esc(t.slice(at, at + q.length)) + "</mark>" + esc(t.slice(at + q.length, to)) + (to < t.length ? "…" : "") + "</span>";
  }
  function fillContents() {
    const q = search.value.trim().toLowerCase(), here = spreadStart(currentPage);
    const found = spreads.filter(s => (tab !== "saved" || saved.marks.includes(s.page)) && (!q || textOf(s).toLowerCase().includes(q)));
    const row = s => '<button class="entry-row ' + (s.page === here ? "current" : "") + '" data-page="' + s.page + '"><span><b>' + esc(s.title) + "</b>" + (q ? snippet(s, q) : "") + "</span><small>" + s.page + "</small></button>";
    const guides = !q && tab === "all" ? '<div class="guide-row">' + [["How to read", howToPage], ["First 100 days", firstDaysPage], ["Contents page", contentsPage], ["Tree of making", treePage], ["Index", indexPage]].map(([t, p]) => '<button data-page="' + p + '">' + t + "</button>").join("") + "</div>" : "";
    const body = E.parts.map(part => {
      const chs = part.chapters.map(c => {
        const items = found.filter(s => s.chapter === c); if (!items.length) return "";
        return "<details " + (q || tab === "saved" || (spreadAt(here) && spreadAt(here).chapter === c) ? "open" : "") + '><summary class="chapter-row"><small>' + roman(c.no) + "</small><strong>" + esc(c.title) + '</strong><span aria-hidden="true">›</span></summary>' + items.map(row).join("") + "</details>";
      }).join("");
      return chs ? '<div class="part-group" style="--tab:' + part.colour + '"><button class="part-head" data-page="' + part.page + '"><small>Part ' + part.numeral + "</small>" + esc(part.title) + "</button>" + chs + "</div>" : "";
    }).join("");
    list.innerHTML = guides + (body || '<p class="empty-results">' + (q ? "Nothing matches “" + esc(search.value.trim()) + "”. Try a simpler word." : "Use the bookmark button, or press B, to keep a spread here.") + "</p>");
    $("#saved-count").textContent = saved.marks.length ? "(" + saved.marks.length + ")" : "";
  }
  const openContents = focusSearch => { search.value = ""; setTab("all"); contentsPanel.showModal(); if (focusSearch) search.focus(); else list.focus?.(); };
  $("#contents-button").onclick = () => openContents(false);
  search.addEventListener("input", fillContents);
  $("#all-tab").onclick = () => setTab("all"); $("#saved-tab").onclick = () => setTab("saved");
  list.addEventListener("click", ev => { const b = ev.target.closest("[data-page]"); if (b) { closeDialogs(); turnTo(+b.dataset.page); } });
  $("#cover-link").onclick = () => { closeDialogs(); turnTo(0); };
  $("#tree-link").onclick = () => { closeDialogs(); turnTo(treePage); };
  $("#page-jump").onclick = () => {
    $("#jump-label").textContent = "Page number (1–" + pageCount + ")"; $("#page-input").max = pageCount;
    $("#page-input").value = Math.min(pageCount, Math.max(1, currentPage)); jump.showModal(); $("#page-input").select();
  };
  $("#jump-form").onsubmit = ev => { ev.preventDefault(); const n = $("#page-input").valueAsNumber; if (n >= 1 && n <= pageCount) { jump.close(); turnTo(n); } };

  const link = (url, label) => '<a target="_blank" rel="noopener noreferrer" href="' + esc(url) + '">' + esc(label) + "</a>";
  function referenceCopy(i) {
    const page = pages[i];
    if (page.kind === "endpaper") return '<div class="endpaper endpaper-sample" role="img" aria-label="Gold flame and gear pattern on green cloth"></div>';
    if (page.kind === "tree") {
      const chapters = E.parts.flatMap(p => p.chapters);
      const chapterLink = c => goto(c.page, esc(c.title) + ' <small>p. ' + c.page + '</small>');
      return '<p>Follow a craft to the chapters it makes possible.</p>' + chapters.map(c => {
        const next = treeEdges.filter(([a]) => a === c.id).map(([,b]) => chapters.find(ch => ch.id === b));
        return '<section class="reading-branch">' + chapterLink(c) + (next.length ? '<div>Leads to ' + next.map(chapterLink).join(' · ') + '</div>' : '') + '</section>';
      }).join('');
    }
    const template = document.createElement("template");
    template.innerHTML = page.render(i);
    const root = template.content;
    root.querySelectorAll('.running-head,.folio,.thumb,.ornament,.corner,.key-icon,.col-emblem,.tp-mark,.ht-emblem,.cover-emblem,.part-numeral,.dots').forEach(el => el.remove());
    root.querySelectorAll('[class]').forEach(el => {
      if (!el.closest('svg')) el.removeAttribute('class');
    });
    const heading = root.querySelector('h1');
    if (heading?.textContent.toLowerCase() === page.meta.title.toLowerCase()) heading.remove();
    else if (heading) { const h3 = document.createElement('h3'); h3.textContent = heading.textContent; heading.replaceWith(h3); }
    return template.innerHTML;
  }
  function showReading() {
    const i = readingPage, page = pages[i], s = page.meta.spread;
    if (!s) {
      $("#reader-kicker").textContent = i && i < endPage ? "Reading view · Page " + i : "Reading view";
      $("#reading-copy").innerHTML = '<h2 id="reader-heading">' + esc(page.meta.title) + '</h2><div class="reference-copy reference-' + page.kind + '">' + referenceCopy(i) + '</div>';
    } else {
    $("#reader-kicker").textContent = "Part " + s.part.numeral + " · Chapter " + roman(s.chapter.no) + " · " + s.chapter.title;
    $("#reading-copy").innerHTML = '<h2 id="reader-heading">' + esc(s.title) + '</h2><p class="reader-sub">' + esc(s.subtitle) + "</p>" +
      s.paragraphs.map(p => "<p>" + esc(p) + "</p>").join("") + '<div class="reader-note"><strong>' + esc(s.noteTitle) + ".</strong> " + esc(s.note) + "</div>" +
      '<div class="reader-cards">' + cardsOf(s) + "</div>" + seeAlso(s) +
      "<h3>Sources</h3><ul>" + (s.sources || []).map(x => "<li>" + link(x.url, x.title) + "</li>").join("") + "</ul>" +
      "<h3>Plates</h3>" + s.plates.map(p => "<figure>" + art(p) + "<figcaption><strong>" + esc(p.title) + "</strong><br>" + esc(p.description || s.figureText) + "</figcaption>" +
        '<p class="source-credit">' + esc([p.credit, p.rights].filter(Boolean).join(" · ")) + (p.sourceUrl ? " · " + link(p.sourceUrl, p.sourceTitle || "Collection record") : "") + "</p></figure>").join("");
    }
    const previous = s ? s.page - 1 : i - 1, next = s ? s.page + 2 : i + 1;
    const step = (n, label) => '<button data-read-page="' + n + '">' + label + '</button>';
    $("#reading-copy").insertAdjacentHTML('beforeend', '<nav class="reading-steps" aria-label="Reading view pages">' + (previous >= 0 ? step(previous,"← Previous") : '') + (next <= endPage ? step(next,"Next →") : '') + '</nav>');
    if (!readPanel.open) readPanel.showModal();
    readPanel.scrollTop = 0;
  }
  function showEdition() {
    closeDialogs(); $("#reader-kicker").textContent = "About this edition";
    $("#reading-copy").innerHTML = '<h2 id="reader-heading">' + esc(E.title) + '</h2><p class="reader-sub">' + esc(E.subtitle) + "</p>" +
      "<p>" + E.parts.length + " parts · " + chapterNo + " chapters · " + spreads.length + " illustrated spreads · " + pageCount + " pages</p>" +
      "<p>This volume reorganises and extends the Illustrated Field Edition. Its chapters now follow the order in which a community needs things, from safe water to electricity, and every spread pairs an explanation with practical guidance: a method, a rule of thumb, or a caution.</p>" +
      "<h3>Reading the book</h3><p>Drag or click either outer edge to turn a page, or use the arrow keys. Press <kbd>/</kbd> to search, <kbd>B</kbd> to bookmark a spread and <kbd>R</kbd> for this reading view, which collects each spread’s sources and plate credits. Page numbers on the contents, index, tree and “see also” notes can all be selected.</p>" +
      "<h3>Credits</h3><p>Historical plates are public domain; each is credited in the reading view of its spread. The frontispiece waterwheel was made with ImageGen for the field edition. Page turning uses " + link("https://github.com/Nodlik/StPageFlip", "StPageFlip") + " (MIT licence).</p>" +
      '<p class="warning">This is a field guide, not a substitute for training. Test methods at small scale, and get skilled help when lives are at stake.</p>';
    readPanel.showModal(); readPanel.scrollTop = 0;
  }
  $("#edition-link").onclick = showEdition; $("#reading-button").onclick = showReading;
  readPanel.addEventListener("click", ev => {
    const b = ev.target.closest("[data-read-page],[data-goto]");
    if (!b) return;
    turnTo(Number(b.dataset.readPage ?? b.dataset.goto));
    showReading();
    $("#reader-heading").setAttribute("tabindex", "-1");
    $("#reader-heading").focus({preventScroll:true});
  });

  const full = $("#full-button");
  if (!document.fullscreenEnabled) full.hidden = true;
  full.onclick = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); } catch { notify("Full screen is unavailable in this window."); } };
  document.addEventListener("fullscreenchange", () => { const on = !!document.fullscreenElement; full.innerHTML = icon(on ? "exitFull" : "full"); full.title = on ? "Exit full screen" : "Enter full screen"; full.setAttribute("aria-label", full.title); });
  document.addEventListener("keydown", ev => {
    if (document.querySelector("dialog[open]") || ev.ctrlKey || ev.metaKey || ev.altKey || ev.target.matches("input")) return;
    if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") { ev.preventDefault(); navigate(ev.key === "ArrowRight"); }
    else if (ev.key === "Home" || ev.key === "End") { ev.preventDefault(); turnTo(ev.key === "Home" ? 0 : endPage); }
    else if (ev.key === "/") { ev.preventDefault(); openContents(true); }
    else if (ev.key === "b" || ev.key === "B") toggleMark();
    else if (ev.key === "r" || ev.key === "R") showReading();
  });
  window.KINDLING = { pages: pages.length, spreads: spreads.length, turnTo, overfull, refit() { measuredSize = ""; fitPages(); return overfull.slice(); },
    levels() { return [...book.querySelectorAll(".fit")].map(el => [+el.dataset.index, levels.find(l => el.classList.contains(l)) || ""]).filter(x => x[1]); }, get page() { return currentPage; } };
})();
