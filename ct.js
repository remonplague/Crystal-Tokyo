/* Crystal Tokyo - skin e script (tentativiwot.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Motore derivato da quello di Shadowhunters Rebirth, Spyiconic, Incantatio, Excelsior e Oltre la Foschia,
   con identita' e funzioni nuove per un GDR ispirato a Sailor Moon: Crystal Tokyo, anno 3027.
   Sistema: Stelle nel Buio (casalingo, da Blades in the Dark). */
try {
  var tcL = localStorage;
  Object.keys(tcL).forEach(function (k) {
    if (k.indexOf("wg-sheets4") === 0 || k.indexOf("inc:wg-sheets4") === 0) {
      var x = JSON.parse(tcL.getItem(k) || "null");
      if (x && x.m && !Object.keys(x.m).length && Date.now() - x.t > 10000) tcL.removeItem(k);
    }
  });
} catch (e) {}
function olfEsc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
/* ForumFree qui lascia i codici BBCode come testo: li trasformiamo noi, solo i piu' comuni e
   in modo sicuro (indirizzi solo http/https, colori e misure controllati). Gira prima del motore. */
function incBB(root) {
  var cells = (root || document).querySelectorAll("li.post table.color td, .post table.color td, .olf-iris-in, .tag_box .text");
  function safe(u) {
    u = String(u || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
    return /^https?:\/\/[^\s"'<>]+$/i.test(u) ? u.replace(/&/g, "&amp;").replace(/"/g, "&quot;") : "";
  }
  var SZ = [0, 0.75, 0.85, 1, 1.2, 1.45, 1.8, 2.2];
  Array.prototype.forEach.call(cells, function (c) {
    if (c.getAttribute("data-bb")) return;
    c.setAttribute("data-bb", "1");
    var h = c.innerHTML;
    if (h.indexOf("[") < 0 || !/\[\/?(b|i|u|s|center|color|size|url|img|right|justify|font|quote)\b/i.test(h)) return;
    var prev, n = 0;
    do {
      prev = h;
      h = h
        .replace(/\[(b|i|u|s)\]([\s\S]*?)\[\/\1\]/gi, function (m, t, x) {
          t = t.toLowerCase();
          return "<" + t + ">" + x + "</" + t + ">";
        })
        .replace(/\[(center|right|justify)\]([\s\S]*?)\[\/\1\]/gi, function (m, a, x) {
          return '<div style="text-align:' + a.toLowerCase() + '">' + x + "</div>";
        })
        .replace(/\[color=["']?([#a-z0-9]{3,20})["']?\]([\s\S]*?)\[\/color\]/gi, '<span style="color:$1">$2</span>')
        .replace(/\[size=["']?([1-7])["']?\]([\s\S]*?)\[\/size\]/gi, function (m, z, x) {
          return '<span style="font-size:' + SZ[+z] + 'em">' + x + "</span>";
        })
        .replace(/\[url=["']?([^\]"']+)["']?\]([\s\S]*?)\[\/url\]/gi, function (m, u, x) {
          u = safe(u);
          return u ? '<a href="' + u + '" target="_blank" rel="noopener">' + x + "</a>" : x;
        })
        .replace(/\[url\]([\s\S]*?)\[\/url\]/gi, function (m, u) {
          var v = safe(u);
          return v ? '<a href="' + v + '" target="_blank" rel="noopener">' + v + "</a>" : m;
        })
        .replace(/\[img\]([\s\S]*?)\[\/img\]/gi, function (m, u) {
          u = safe(u);
          return u ? '<img src="' + u + '" alt="" loading="lazy" style="max-width:100%">' : m;
        });
    } while (h !== prev && ++n < 5);
    if (h !== c.innerHTML) c.innerHTML = h;
  });
}
window.incBB = incBB;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { incBB(); });
else incBB();
/* il rango: dal campo "Rango" (1-5 oppure il nome del rango) */
var INC_ORD = ["", "Scintilla", "Stella cadente", "Stella fissa", "Costellazione", "Supernova"];
function incLevelTier(l) {
  l = parseInt(l, 10);
  if (!l) return "";
  return INC_ORD[Math.max(1, Math.min(5, l))];
}
function incYear(c) {
  c = c || {};
  var a = String(c.anno || "").trim();
  if (!a) return "";
  var n = parseInt(a, 10);
  if (n >= 1 && n <= 5 && /^\s*[0-9]+\s*$/.test(a)) return INC_ORD[n];
  return a.charAt(0).toUpperCase() + a.slice(1);
}
window.incYear = incYear;
window.incLevelTier = incLevelTier;
/* l'origine: Senshi, Cristallino, Lunariano, Mau, Esule stellare, Incrinato.
   [chiave, nome, riconoscimento, il Retaggio (traccia da 0 a 4), il nome dei suoi doni] */
var CT_ORIGINI = [
  ["senshi", "Senshi", /senshi|guerrier|sailor|stella minore|stelle minori/, "Eco", "Colpi stellari"],
  ["cristallino", "Cristallino", /cristallin|cittadin|uman|tokyo|occhi aperti/, "Tempo", "Doni"],
  ["lunariano", "Lunariano", /lunar|seleni|millennio d.argento|silver/, "Nostalgia", "Arti lunari"],
  ["mau", "Mau", /\bmau\b|gatt|felin/, "Giuramento", "Doni di Mau"],
  ["esule", "Esule stellare", /esul|stellar|alien|profug|galass/, "Deriva", "Doni stellari"],
  ["incrinato", "Incrinato", /incrinat|riflesso|specchi|crepat/, "Specchio", "Doni dello specchio"],
];
function ctRace(c) {
  c = c || {};
  var s = String(c.razza || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
  for (var i = 0; i < CT_ORIGINI.length; i++) if (CT_ORIGINI[i][2].test(s)) return { k: CT_ORIGINI[i][0], n: CT_ORIGINI[i][1], track: CT_ORIGINI[i][3], gift: CT_ORIGINI[i][4], raw: c.razza };
  /* senza origine: chi ha un Astro e' una Senshi */
  if (String(c.specialita || "").trim()) return { k: "senshi", n: "Senshi", track: "Eco", gift: "Colpi stellari" };
  return s ? { k: "altro", n: c.razza.charAt(0).toUpperCase() + c.razza.slice(1), track: "Retaggio", gift: "Doni" } : null;
}
window.ctRace = ctRace;
/* sottotitolo: "“Nome stellare” · Vocazione · Famiglia" */
function olfSub(c, v) {
  c = c || {};
  v = v || {};
  var out = [];
  if (c.alias) out.push("“" + c.alias + "”");
  var g = v.n ? v.name : c.villaggio || "";
  if (g) out.push(g);
  if (c.casata) out.push(c.casata);
  return out.slice(0, 3).join(" · ");
}
window.olfSub = olfSub;
/* il cartellino colorato: l'origine del personaggio */
function excSide(c) {
  var r = ctRace(c);
  if (!r) return null;
  var n = r.raw ? String(r.raw).charAt(0).toUpperCase() + String(r.raw).slice(1) : r.n;
  return { k: "o-" + r.k, n: n };
}
window.excSide = excSide;
window.incRole = excSide;
/* cartellini sotto il nome: origine, rango e costellazione */
function olfChips(c) {
  c = c || {};
  var s = excSide(c),
    a = [incYear(c), c.stilem ? "costellazione " + c.stilem : ""].filter(Boolean);
  if (!s && !a.length) return "";
  return (
    '<div class="olf-chips">' +
    (s ? '<span class="ex-al is-' + s.k + '">' + olfEsc(s.n) + "</span>" : "") +
    a
      .map(function (x) {
        return "<span>" + olfEsc(x) + "</span>";
      })
      .join("") +
    "</div>"
  );
}
function glyphOf(v) {
  return window.OLF_GLYPH ? window.OLF_GLYPH(v) : (v && v.kanji) || "";
}
function tcGroup(u, fb) {
  var g = (u && u.group) || {};
  if (/admin|founder/i.test(String(g["class"] || "") + " " + String(g.name || ""))) return "Amministrazione";
  if (/moderat/i.test(String(g["class"] || "") + " " + String(g.name || ""))) return "Moderazione";
  return (+g.id && g.name) || fb || "";
}

/* foto da Unsplash (licenza Unsplash): il colore lo regola la skin */
function olfPhoto(id, w) {
  return id ? "https://images.unsplash.com/photo-" + id + "?w=" + (w || 900) + "&q=62&auto=format&fit=crop" : "";
}
var tcPhoto = olfPhoto;
var WG_CONFIG = {
  fullBar: true,
  bark: false,
  partners: [],
  title: "Crystal Tokyo",
  absenceTopic: "",
  minChars: 0,
  tagline: "Anno 3027 · Il Cristallo incrinato",
  banner: "",
  banners: [],
  nav: [
    { label: "Il Codice", href: "/?f=65102406", icon: "book" },
    { label: "Il Registro", href: "/?f=65102407", icon: "scroll" },
  ],
  railLogo: "",
  rail: [
    { group: "Crystal Tokyo" },
    { label: "Home", href: "/", icon: "home" },
    { label: "Bacheca", href: "/?f=65102392", icon: "bell" },
    { label: "Il Codice d'Argento", href: "/?f=65102406", icon: "book" },
    { label: "Il Registro delle Stelle", href: "/?f=65102407", icon: "scroll" },
    { group: "Il gioco" },
    { label: "Personaggi", href: "/?act=Members", icon: "users" },
    { label: "Prestavolti", href: "/?f=65102410", icon: "mask" },
    { label: "Richieste e legami", href: "/?f=65102411", icon: "tag" },
    { group: "Archivi" },
    { label: "L'Archivio", href: "/?f=65123625", icon: "archive" },
    { label: "Chiacchiere", href: "/?f=65123623", icon: "star" },
  ],
  icons: {
    quill: "M20 4C12 4 7 9 5 18l-1 3M20 4c0 7-4 11-11 12M14 9l-5 5",
    banner: "M6 3v18M6 4h12l-3 4 3 4H6",
    mask: "M2 9c3-2 6-2 10 0 4-2 7-2 10 0-.5 4-2.5 7-5 7-2 0-3-2-5-2s-3 2-5 2c-2.5 0-4.5-3-5-7zM7.5 11h.01M16.5 11h.01",
    star: "M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    flame: "M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    ban: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8",
    horn: "M3 10v4h3l7 5V5L6 10zM16 8.5a5 5 0 0 1 0 7M19 6a8 8 0 0 1 0 12",
    poll: "M5 20V11M12 20V4M19 20v-6",
    move: "M5 12h14M13 6l6 6-6 6",
    tag: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    mark: "M6 3h12v18l-6-5-6 5z",
    close: "M6 6l12 12M18 6L6 18",
    down: "M6 9l6 6 6-6",
    crystal: "M12 2l6 7-6 13-6-13zM6 9h12M9.5 9 12 22l2.5-13M12 2 9.5 9M12 2l2.5 7",
    compact: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM9 10.5l3-1.5 3 1.5",
    comm: "M8 4h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 7h6v5H9zM10 15.5h.01M14 15.5h.01M12 2v2M12 20v2",
  },
  hiddenSections: [],
  stripCategories: [],
  housesPage: "",
  gameCategories: ["Crystal Tokyo", "Oltre l'Atmosfera"],
  realmCategories: [],
  guideCategory: "",
  avatars: true,
  kingdoms: {},
  groups: {
    Amministratore: { acc: "#E58FB8", motto: "La Reggenza", icon: "crown" },
    Moderatore: { acc: "#E58FB8", motto: "La Reggenza", icon: "help" },
    Staff: { acc: "#E58FB8", motto: "La Reggenza", icon: "crown" },
    Players: { acc: "#9FC9F2", motto: "Stelle in gioco", icon: "users" },
    Readers: { acc: "#A9A6B8", motto: "Osservatori", icon: "eye" },
  },
  registryTopic: "",
  forumId: "1087233",
  doneSection: "65123625",
  sheetSections: ["65102408", "65102409"],
  /* quanti personaggi puo' avere un account (schede approvate e in revisione) */
  pgLimit: 6,
  turnSections: [
    "65102412", "65123613", "65123614", "65123615", "65123616", "65123617",
    "65123618", "65123619", "65123620", "65123621", "65123622",
  ],
  hiddenUsers: [],
  credits: [
    ["Skin e codice", "Skylark"],
    ["Ambientazione", "Crystal Tokyo: l&rsquo;anno 3027, un&rsquo;ambientazione originale ispirata a Sailor Moon di Naoko Takeuchi, con soli personaggi originali"],
    ["Sistema di gioco", "Stelle nel Buio, regolamento casalingo basato su Blades in the Dark (One Seven Design, John Harper), usato secondo la licenza Creative Commons Attribuzione 3.0"],
    ["Fotografie", "Unsplash"],
    ["Caratteri", "Syne, Instrument Serif, Instrument Sans e Space Mono (Google Fonts)"],
    ["Piattaforma", "ForumFree"],
  ],
  /* gruppi di sezioni: sottotitolo e numero */
  catInfo: {
    "il benvenuto": ["Annunci, presentazioni e forum amici", "01"],
    "l'archivio lunare": ["Il codice, le schede, i volti e i legami", "02"],
    "crystal tokyo": ["La città che non invecchiava, fino a un anno fa", "03"],
    "oltre l'atmosfera": ["La Luna, le lune, le stelle e i sogni", "04"],
    "fuori orbita": ["Fuori gioco: senza trasformazioni", "05"],
  },
  /* sezioni: foto (Unsplash) e una battuta */
  sections: {
    f65102392: { img: olfPhoto("1573655349936-de6bed86f839"), quote: "Annunci, eventi e assenze. La Reggenza legge tutto, anche quello che cancelli." },
    f65102393: { img: olfPhoto("1601042879364-f3947d3f9c16"), quote: "Benvenuto sotto la Cupola. Dicci chi sei: la tua stella, per ora, resta un segreto." },
    f65102405: { img: olfPhoto("1518811554972-31f9ca219d5b"), quote: "Forum amici e banner da scambiare: i legami si fanno anche fuori orbita." },
    f65102406: { img: olfPhoto("1784708949605-4cf2b785395e"), quote: "Prima della prima trasformazione, si legge il Codice. Tutto." },
    f65102407: { img: olfPhoto("1786310988081-ef95af12bcf8"), quote: "Ogni stella che si accende sotto la Cupola finisce in questo Registro." },
    f65102408: { img: olfPhoto("1563691189804-87116b3142f2"), quote: "Timbro della Reggenza: la tua stella è registrata." },
    f65102409: { img: olfPhoto("1570385404967-fe4e1b48454b"), quote: "In attesa del timbro. La pellicola si sta ancora sviluppando." },
    f65102410: { img: olfPhoto("1702906109291-4e4954fe3014"), quote: "Un volto per ogni nome. Alcuni ne hanno due, quando si trasformano." },
    f65102411: { img: olfPhoto("1545519068-40ce2593de95"), quote: "Costellazioni, rivali, amori e promesse di mille anni fa: certi fili sono rossi." },
    f65102412: { img: olfPhoto("1762033835904-3d3f9dbc6507"), quote: "Il Palazzo è sigillato da un anno. I giardini, invece, non chiudono mai." },
    f65123613: { img: olfPhoto("1554797589-7241bb691973"), quote: "Il quartiere più vecchio della città. Qui tutto è cominciato, due volte." },
    f65123614: { img: olfPhoto("1547448526-5e9d57fa28f7"), quote: "Mille schermi, una sola idol in cima alla classifica. Per ora." },
    f65123615: { img: olfPhoto("1741097574041-d70d3fe6a3ab"), quote: "Le navette arrivano dalle stelle. Le Schegge, di solito, dal molo 9." },
    f65123616: { img: olfPhoto("1560732725-c8d3a9ba6c8e"), quote: "Non fidarti del tuo riflesso. Qui ti segue con un passo di ritardo." },
    f65123617: { img: olfPhoto("1549022058-62a4d3c2ccd9"), quote: "Dove la luce del Cristallo non arriva, il Gelo aspetta paziente." },
    f65123618: { img: olfPhoto("1640871979307-a9ae26aed90b"), quote: "Ogni notte, da un anno, la Luna ha una cicatrice di luce." },
    f65123619: { img: olfPhoto("1701014158951-6fe8daadb334"), quote: "Ghiaccio, nebbie e anelli: le case delle Stelle Minori." },
    f65123620: { img: olfPhoto("1677357623576-7c8aab08da22"), quote: "Da laggiù arrivano esuli, voci e richieste d’aiuto." },
    f65123621: { img: olfPhoto("1601359865491-c47a8d93159d"), quote: "Dove dormono i Semi Stellari. Si entra con lo staff, si esce svegli." },
    f65123622: { img: olfPhoto("1621139151681-5ac8d73128ce"), quote: "Vite precedenti, la Tokyo di prima del Gelo e ricordi che non sono tuoi." },
    f65123623: { img: olfPhoto("1747016804753-866c3ed6b3b7"), quote: "Fuori gioco: anime, serie, musica e un bubble tea." },
    f65123624: { img: olfPhoto("1670960612763-1b05cb98c39b"), quote: "Giochi, sondaggi e contest. Si vince anche senza trasformarsi." },
    f65123625: { img: olfPhoto("1704391904759-11e28009335d"), quote: "Storie concluse, negli archivi di cristallo della Reggenza." },
  },
};

(function (c) {
  var b = c.banners || [];
  if (!c.banner && b.length) c.banner = b[Math.floor(Math.random() * b.length)];
  if (/[?&]pag=/.test(document.URL)) document.documentElement.classList.add("wg-custom-page");
})(window.WG_CONFIG);
(function () {
  "use strict";
  var AMP = "&";
  var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
  /* le Vocazioni di Stelle nel Buio (campo "Vocazione"): che cosa fai quando la citta' ha bisogno di te.
     Valgono per ogni origine: una Senshi puo' essere Idol, un Mau puo' essere Cacciatore.
     kanji = iniziale, svg = simbolo originale disegnato in codice, c = colore */
  var LC = "";
  function god(k, n, rn, name, land, c, re, svg, sp) {
    return { k: k, n: n, re: re, name: name, land: land, kanji: rn, c: c, f: LC, svg: svg, sp: sp };
  }
  var VILL = [
    god("paladino", 1, "P", "Paladino", "Lo scudo: in prima linea, armi di luce e promesse mantenute", "#FF8FAB", /paladin|guerrier|spada|scudo|cavalier/, '<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z"/><path d="M12 7v10M9 10.5h6"/>', "senshi"),
    god("oracolo", 2, "O", "Oracolo", "Il fuoco e i sogni: visioni, presagi, talismani di carta", "#FFAE7A", /oracol|veggent|sacerdot|miko|sogn/, '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><path d="M12 9.2l.9 2 2 .8-2 .8-.9 2-.9-2-2-.8 2-.8z"/>', "lunariano"),
    god("tecnomante", 3, "T", "Tecnomante", "Il codice: computer di cristallo, reti, congegni e comunicatori", "#7FD3F7", /tecnoman|hacker|programm|ingegner|inventor|tecnic/, '<rect x="3.5" y="5" width="17" height="11" rx="2"/><path d="M8 20h8M12 16v4M7 9h3l2 3h5"/>', "cristallino"),
    god("idol", 4, "I", "Idol", "Il palco: musica, fama e una luce che si accende davanti a tutti", "#F7A3DE", /idol|cantant|star\b|popstar|artist|modell/, '<path d="M9.5 3h5v8a2.5 2.5 0 0 1-5 0z"/><path d="M6.5 10a5.5 5.5 0 0 0 11 0M12 15.5V21M9 21h6"/><path d="M19.5 3l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z"/>', "esule"),
    god("custode", 5, "C", "Custode", "Il cuore: curare, proteggere e tenere insieme la costellazione", "#94E8C4", /custod|guarit|curat|medic|protett/, '<path d="M12 20s-7.5-4.5-7.5-10A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 3c0 5.5-7.5 10-7.5 10z"/><path d="M12 10v6M9 13h6"/>', "incrinato"),
    god("fantasma", 6, "F", "Fantasma", "La maschera: identità segrete, furti, tetti e porte chiuse", "#B9A6FF", /fantasm|ladr|infiltrat|spia|masch/, '<path d="M3 9c3-2 6-2 9 0 3-2 6-2 9 0-.5 4-2.5 7-5 7-1.8 0-2.8-2-4-2s-2.2 2-4 2c-2.5 0-4.5-3-5-7z"/><path d="M7.5 11h1.5M15 11h1.5"/>', "senshi"),
    god("mentore", 7, "M", "Mentore", "La saggezza: consigli, archivi lunari e secoli di memoria", "#F0D58C", /mentor|consiglier|guida|maestr|saggi/, '<path d="M5.5 20V9.5L8 4l3.2 4h1.6L16 4l2.5 5.5V20"/><path d="M9 13.5h.01M15 13.5h.01M10.5 17c1 .7 2 .7 3 0"/>', "mau"),
    god("cacciatore", 8, "C", "Cacciatore", "La caccia: Riflessi, Schegge e chi le traffica", "#A9BEDC", /cacciat|segugi|investig|detective|tracc/, '<circle cx="12" cy="12" r="7.5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><path d="M12 9.5l1.5 2.5-1.5 2.5-1.5-2.5z"/>', "cristallino"),
  ];
  var NUKE = { k: "altro", name: "Senza vocazione", land: "Cittadini, contatti e chi non ha ancora scelto", kanji: "✦", c: "#B8B4CC", sp: "altro", svg: '<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>' };
  var NONE = { k: "none", name: "", land: "", kanji: "✦", c: "#E58FB8", sp: "", svg: '<path d="M12 2l6 7-6 13-6-13z"/><path d="M6 9h12M9.5 9 12 22l2.5-13"/>' };
  /* le origini: colore, nome e simbolo per il censimento in homepage */
  window.CT_POPOLI = [
    ["senshi", "Senshi", "Le Stelle Minori", "#F2A7D0", '<path d="M12 2.5l2.1 6.4h6.7l-5.4 4 2.1 6.5L12 15.4l-5.5 4 2.1-6.5-5.4-4h6.7z"/>'],
    ["cristallino", "Cristallini", "Il popolo della città", "#9FD0F5", '<path d="M12 2l6 7-6 13-6-13z"/><path d="M6 9h12M9.5 9 12 22l2.5-13"/>'],
    ["lunariano", "Lunariani", "Il sangue d’argento", "#DCDDF0", '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5 7.5 7.5 0 1 0 19 14.5z"/>'],
    ["mau", "Mau", "Il popolo dei gatti", "#F1D59A", '<path d="M5.5 20V9.5L8 4l3.2 4h1.6L16 4l2.5 5.5V20"/><path d="M9 13.5h.01M15 13.5h.01"/>'],
    ["esule", "Esuli", "Da stelle lontane", "#B7A3F5", '<circle cx="12" cy="12" r="3.5"/><path d="M3 15c3 3 15 3 18 0M3 9c3-3 15-3 18 0"/>'],
    ["incrinato", "Incrinati", "Toccati dagli specchi", "#8FE3D3", '<rect x="5" y="3" width="14" height="18" rx="7"/><path d="M9 8l3 3-2 3 4 3"/>'],
  ];
  window.SHR_POPOLI = window.CT_POPOLI;
  /* i talenti: sei per vocazione. Nella scheda basta scrivere il nome,
     la skin aggiunge effetto, frequenza e colore. u = quando si usa */
  window.SPY_TALENTI = window.CT_TALENTI = {
    paladino: [
      ["Scudo di luce", "scena", "Prendi un colpo al posto di un alleato: resisti con un dado in più e lui resta in piedi."],
      ["Lama dell’Astro", "sempre", "Trasformato, la tua arma colpisce i Riflessi con un livello di effetto in più."],
      ["Non si arretra", "resistere", "Un dado in più quando resisti a paura, dolore e alla voce degli specchi."],
      ["Carica stellare", "giocata", "Ti lanci in prima linea: per il primo scambio tutto il gruppo agisce in posizione controllata."],
      ["Promessa mantenuta", "sempre", "Quando difendi qualcuno a cui hai fatto una promessa, Combattere ha un dado in più."],
      ["Cristallo temprato", "sempre", "Hai una casella di Crepe in più: arrivi a 10 invece che a 9."],
    ],
    oracolo: [
      ["Il fuoco parla", "giocata", "Fissi una fiamma, uno schermo o l’acqua e fai una domanda allo staff sul futuro vicino. La risposta è vera, ma storta."],
      ["Presagio", "scena", "Prima di un tiro dici che cosa andrà storto: se succede, la posizione del gruppo migliora di un passo."],
      ["Sogni lucidi", "tra le giocate", "Entri nel sogno di qualcuno che dorme vicino a te e ne porti via un ricordo."],
      ["Occhio sul Seme", "sempre", "Vedi il Seme Stellare di chi ti sta davanti: capisci se è intero, incrinato o già riflesso."],
      ["Talismano di carta", "scena", "Un sigillo scritto a mano ferma un Riflesso o un incantesimo per un istante: un dado in più a chi agisce subito dopo."],
      ["Calma del santuario", "resistere", "Un dado in più quando resisti a visioni, illusioni ed Eco."],
    ],
    tecnomante: [
      ["Computer di cristallo", "sempre", "Il tuo terminale analizza tutto: un dado in più quando Studi o Osservi con uno strumento."],
      ["Accesso", "scena", "Entri in una rete qualsiasi della città, Reggenza compresa, per una domanda sola."],
      ["Congegno", "tra le giocate", "Costruisci o ripari un oggetto: un comunicatore, un drone, una lente, un’arma di luce."],
      ["Nebbia digitale", "scena", "Spegni telecamere, luci e schermi di un intero isolato fino alla fine della scena."],
      ["Calcolo perfetto", "giocata", "Dichiari il risultato di un tiro di Programmare o Studiare come un 6."],
      ["Copia di riserva", "resistere", "Un dado in più quando resisti a chi vuole cancellarti la memoria o leggerti la mente."],
    ],
    idol: [
      ["Sul palco", "sempre", "Davanti a un pubblico Ispirare e Incantare hanno un dado in più."],
      ["Canzone che cura", "scena", "Canti: tu e gli alleati che ti ascoltano togliete 1 Crepa ciascuno."],
      ["Fan ovunque", "giocata", "In qualunque quartiere qualcuno ti riconosce e ti aiuta: un passaggio, un nascondiglio, un’informazione."],
      ["Luce dei riflettori", "scena", "Attiri su di te tutti gli sguardi, anche quelli dei Riflessi: gli alleati agiscono indisturbati."],
      ["Identità segreta", "sempre", "Nessuno collega la tua forma stellare alla tua vita: nessuno ti segue fino a casa."],
      ["Il primo singolo", "tra le giocate", "Pubblichi una canzone: la città la canta e una voce, un nome o un sospetto si spargono come vuoi tu."],
    ],
    custode: [
      ["Mani che curano", "scena", "Chiudi le ferite di un alleato: la sua prossima ferita si riduce di un livello."],
      ["Barriera", "scena", "Alzi uno scudo di luce intorno al gruppo: un colpo si riduce come se indossaste un’armatura."],
      ["Cuore aperto", "sempre", "Chi si confida con te toglie 1 Crepa; tu ne prendi una solo se è un nemico."],
      ["Filo rosso", "sempre", "Sai sempre dove si trova chi ami, e se è in pericolo."],
      ["Ricomporre", "tra le giocate", "Aiuti un alleato con una Frattura: lo staff la trasforma in una cicatrice che non pesa più."],
      ["Gentilezza testarda", "resistere", "Un dado in più quando resisti a chi vuole farti odiare o farti arrendere."],
    ],
    fantasma: [
      ["Cambio d’abito", "scena", "Diventi un’altra persona per una scena: voce, vestiti, portamento. Solo uno specchio ti tradisce."],
      ["Tetti di Tokyo", "sempre", "Tra tetti, scale antincendio e insegne sei più veloce di chiunque ti insegua."],
      ["Dita leggere", "scena", "Prendi un oggetto a portata di mano senza che nessuno se ne accorga, nemmeno il proprietario."],
      ["Mai stata qui", "giocata", "Sparisci dalla scena e ricompari dove serve, con una buona scusa."],
      ["Due vite", "sempre", "Chi cerca la tua forma stellare non trova mai la tua casa."],
      ["Sangue freddo", "resistere", "Un dado in più quando resisti a interrogatori, paura e sguardi indiscreti."],
    ],
    mentore: [
      ["Archivi lunari", "scena", "Fai una domanda allo staff sul Millennio d’Argento o sulla Reggenza: la risposta è vera, anche se incompleta."],
      ["Il consiglio giusto", "scena", "Dai un consiglio a un alleato: il suo prossimo tiro ha un dado in più."],
      ["Chiave del risveglio", "tra le giocate", "Aiuti una Senshi a governare la sua Eco: ne toglie 2 invece di 1."],
      ["Una vita di contatti", "sempre", "Conosci qualcuno in ogni istituzione: chiedi allo staff un contatto utile."],
      ["Saggezza antica", "resistere", "Un dado in più quando resisti a menzogne, illusioni e paura."],
      ["Forma minuta", "giocata", "Se sei un Mau prendi la forma di gatto e passi ovunque; se no, ti nascondi come se lo fossi."],
    ],
    cacciatore: [
      ["Fiuto per le Schegge", "sempre", "Senti una Scheggia o un Riflesso nel raggio di un isolato."],
      ["Tiro di luce", "scena", "Un dado in più quando colpisci da lontano un bersaglio che non ti ha ancora visto."],
      ["Trappola", "giocata", "Prepari il terreno: il gruppo comincia lo scontro in posizione controllata."],
      ["Il dossier", "tra le giocate", "Raccogli informazioni su un bersaglio: la prossima volta che lo affronti hai un dado in più."],
      ["Mai senza prove", "sempre", "Distingui sempre un Riflesso da una persona vera, anche quando è perfetto."],
      ["Cacciatore cacciato", "resistere", "Un dado in più quando resisti a imboscate, inseguimenti e trappole."],
    ],
  };
  window.SHR_TALENTI = window.CT_TALENTI;
  window.SPY_TALENTO = window.CT_TALENTO = window.CT_TALENTO = function (name) {
    var n = String(name || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[’']/g, "'")
      .trim();
    var T = window.CT_TALENTI,
      out = null;
    Object.keys(T).some(function (k) {
      return T[k].some(function (t) {
        var m = t[0].toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "'");
        if (m === n) {
          out = { n: t[0], u: t[1], e: t[2], a: k };
          return true;
        }
        return false;
      });
    });
    return out;
  };
  /* gli Astri: i corpi celesti che scelgono le Senshi (campo "Astro"). Simboli originali
     disegnati in codice su una griglia di 40x40: lune, pianeti nani, stelle e comete. */
  var RUNE = {
    io: ["Io", "Luna di Giove · fuoco, vulcani, rabbia che non si spegne", "M20 7a13 13 0 1 0 0 26 13 13 0 1 0 0-26zM20 13c2 3 5 4.5 5 8.5a5 5 0 0 1-10 0c0-2 1-3.3 2-4.2 0 2 1 3 2 3 0-3-1-5 1-7.3z"],
    europa: ["Europa", "Luna di Giove · ghiaccio, oceani nascosti, calma", "M20 7a13 13 0 1 0 0 26 13 13 0 1 0 0-26zM8 17l6 2 3-5 5 6 6-3 4 2M10 27l5-4 4 3 6-5 5 3"],
    ganimede: ["Ganimede", "Luna di Giove · scudi, grandezza, protezione", "M20 5a15 15 0 1 0 0 30 15 15 0 1 0 0-30zM13 14h14v6c0 4.5-3.5 7.5-7 8.5-3.5-1-7-4-7-8.5z"],
    callisto: ["Callisto", "Luna di Giove · silenzio, cicatrici, resistenza", "M20 6a14 14 0 1 0 0 28 14 14 0 1 0 0-28zM15 13a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5zM25 19a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7zM16 25a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3z"],
    titano: ["Titano", "Luna di Saturno · nebbie, memoria, illusioni", "M20 7a13 13 0 1 0 0 26 13 13 0 1 0 0-26zM3 17h13M24 17h13M6 23h28M10 29h20"],
    encelado: ["Encelado", "Luna di Saturno · geyser, cristalli, purezza", "M20 15a10 10 0 1 0 0 20 10 10 0 1 0 0-20zM15 14l-2-9M20 13V3M25 14l2-9"],
    tritone: ["Tritone", "Luna di Nettuno · correnti al contrario, ribellione", "M20 13a7 7 0 1 0 0 14 7 7 0 1 0 0-14zM6 27c4 6 24 6 28 0M34 13C30 7 10 7 6 13M6 13l.5-5M6 13l5 .5"],
    titania: ["Titania", "Luna di Urano · regalità, sogni, vento", "M8 29h24M9 29 7 14l7 6 6-10 6 10 7-6-2 15M20 21.5l1 2 2 .7-2 .7-1 2-1-2-2-.7 2-.7z"],
    caronte: ["Caronte", "Compagna di Plutone · passaggi, anime, confini", "M13 14a6 6 0 1 0 0 12 6 6 0 1 0 0-12zM29 16a4 4 0 1 0 0 8 4 4 0 1 0 0-8zM19 20h6M4 33h32"],
    eris: ["Eris", "Pianeta nano · discordia, verità scomode", "M28 9A13 13 0 1 0 31 27M24 7l5 2-1 5M20 15v10M15 20h10"],
    sedna: ["Sedna", "Pianeta nano · gelo, esilio, profondità", "M20 5v30M7 12.5l26 15M33 12.5l-26 15M16 7l4 4 4-4M16 33l4-4 4 4"],
    haumea: ["Haumea", "Pianeta nano · rotazione, tempo, rinascita", "M20 12a13 7 0 1 0 0 16 13 7 0 1 0 0-16zM8 8l4 4M32 32l-4-4M20 20h.01"],
    sirio: ["Sirio", "La stella più luminosa · fedeltà, guida", "M20 4v32M4 20h32M9 9l22 22M31 9 9 31M20 16a4 4 0 1 0 0 8 4 4 0 1 0 0-8z"],
    vega: ["Vega", "Stella della Lira · musica, armonia", "M12 9c0 10 2 18 8 23 6-5 8-13 8-23M12 9c-2-3 0-5 2-5M28 9c2-3 0-5-2-5M16 13v15M20 12v18M24 13v15"],
    antares: ["Antares", "Cuore dello Scorpione · passione, guerra", "M20 33S8 25 8 16a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 9-12 17-12 17zM20 15l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z"],
    polaris: ["Polaris", "La stella del Nord · orientamento, costanza", "M20 3l3 14 14 3-14 3-3 14-3-14-14-3 14-3z"],
    algol: ["Algol", "La stella che ammicca · sguardi, malocchio", "M4 20s6-9 16-9 16 9 16 9-6 9-16 9S4 20 4 20zM20 16l1.3 2.7 2.7 1.3-2.7 1.3-1.3 2.7-1.3-2.7-2.7-1.3 2.7-1.3z"],
    cometa: ["Cometa", "Viaggiatrice · presagi, ritorni, partenze", "M28 11a5 5 0 1 0 0 10 5 5 0 1 0 0-10zM24 20 6 34M23 16 4 23M27 22l-8 14"],
    /* le Stelle Maggiori: le dieci Schegge dei pianeti, della Terra e della Luna. Un posto ciascuna. */
    mercurio: ["Mercurio", "Stella Maggiore · acqua, ghiaccio, mente, strategia", "M20 15a6 6 0 1 0 0 12 6 6 0 1 0 0-12zM13 5a7 7 0 0 0 14 0M20 27v9M15 32h10"],
    venere: ["Venere", "Stella Maggiore · amore, bellezza, luce, legami", "M20 5a9 9 0 1 0 0 18 9 9 0 1 0 0-18zM20 23v13M14 30h12"],
    terra: ["Terra", "Stella Maggiore · radici, sogni, guarigione", "M20 6a14 14 0 1 0 0 28 14 14 0 1 0 0-28zM6 20h28M20 6v28"],
    luna: ["Luna", "Stella Maggiore · la luce del Cristallo, la più rara", "M25 6a14 14 0 1 0 0 28 11 11 0 1 1 0-28zM28 15l1 2.2 2.3.8-2.3.8-1 2.2-1-2.2-2.3-.8 2.3-.8z"],
    marte: ["Marte", "Stella Maggiore · fuoco, coraggio, presagi", "M17 15a9 9 0 1 0 0 18 9 9 0 1 0 0-18zM23 17l11-11M26 6h8v8"],
    giove: ["Giove", "Stella Maggiore · tuono, forza, protezione", "M8 12c6-6 13-2 10 5-2 5-6 9-9 12h24M27 5v30"],
    saturno: ["Saturno", "Stella Maggiore · silenzio, fine e rinascita", "M14 5v25M9 10h10M14 19c3-6 13-6 13 2 0 6-6 8-6 14"],
    urano: ["Urano", "Stella Maggiore · vento, cielo, libertà", "M20 23a6 6 0 1 0 0 12 6 6 0 1 0 0-12zM20 23V5M14 11l6-6 6 6"],
    nettuno: ["Nettuno", "Stella Maggiore · mare, maree, intuizione", "M20 9v27M14 31h12M9 8c0 10 4 15 11 15s11-5 11-15M20 4v5"],
    plutone: ["Plutone", "Stella Maggiore · tempo, porte, solitudine", "M20 9a5 5 0 1 0 0 10 5 5 0 1 0 0-10zM11 10a9 9 0 0 0 18 0M20 19v17M14 29h12"],
    /* le Stelle Erranti: le tre luci di una stella lontana che si e' spenta la notte dell'Incrinatura */
    zenit: ["Zenit", "Stella Errante · ciò che sta sopra: luce, verità, richiamo", "M20 35V13M13 20l7-7 7 7M20 3l1.6 3.4 3.4 1.6-3.4 1.6L20 13l-1.6-3.4L15 8l3.4-1.6z"],
    nadir: ["Nadir", "Stella Errante · ciò che sta sotto: ombre, profondità, ritorno", "M20 5v22M13 20l7 7 7-7M20 37l1.6-3.4 3.4-1.6-3.4-1.6L20 27l-1.6 3.4L15 32l3.4 1.6z"],
    azimut: ["Azimut", "Stella Errante · la direzione: viaggi, scelte, orientamento", "M20 6a14 14 0 1 0 0 28 14 14 0 1 0 0-28zM20 20l8-8M23 12h5v5M20 6v4M34 20h-4M20 34v-4M6 20h4"],
  };
  window.CT_ASTRI = window.SHR_RUNE = RUNE;
  /* la classe di ogni Astro: minore (tutti gli altri, senza limiti), maggiore o errante (un posto ciascuno) */
  var TIER = { mercurio: "maggiore", venere: "maggiore", terra: "maggiore", luna: "maggiore", marte: "maggiore", giove: "maggiore", saturno: "maggiore", urano: "maggiore", nettuno: "maggiore", plutone: "maggiore", zenit: "errante", nadir: "errante", azimut: "errante" };
  window.CT_TIERS = TIER;
  function runeKey(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/^(sailor|senshi|stella|astro|luna|pianeta nano) (di |della |del |dell')?/, "")
      .replace(/[^a-z]/g, "");
  }
  window.CT_ASTRO = window.CT_ASTRO = function (name, cls) {
    var k = runeKey(name),
      r = RUNE[k];
    if (!r)
      Object.keys(RUNE).some(function (x) {
        if (k && (x.indexOf(k) === 0 || k.indexOf(x) === 0)) {
          r = RUNE[x];
          return true;
        }
        return false;
      });
    var p = r ? r[2] : "M20 4l3.5 12.5L36 20l-12.5 3.5L20 36l-3.5-12.5L4 20l12.5-3.5z";
    return '<svg class="ct-astro' + (cls ? " " + cls : "") + '" viewBox="0 0 40 40" aria-hidden="true"><path pathLength="1" d="' + p + '"/></svg>';
  };
  window.CT_TIER = function (name) {
    var k = runeKey(name);
    return TIER[k] || (k && RUNE[k] ? "minore" : "");
  };
  window.CT_ASTRO_INFO = window.CT_ASTRO_INFO = function (name) {
    var k = runeKey(name);
    if (RUNE[k]) return RUNE[k];
    var hit = null;
    Object.keys(RUNE).some(function (x) {
      if (k && (x.indexOf(k) === 0 || k.indexOf(x) === 0)) {
        hit = RUNE[x];
        return true;
      }
      return false;
    });
    return hit;
  };
  function glyph(v) {
    v = v || NONE;
    return v.svg
      ? '<svg class="olf-sym" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + v.svg + "</svg>"
      : v.kanji;
  }
  window.OLF_GODS = VILL;
  window.OLF_GLYPH = glyph;
  var STATS = [];
  var CONDS = [];
  function fold(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(MARKS, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function num(v) {
    var m = String(v || "")
      .replace(",", ".")
      .match(/[0-9]+([.][0-9]+)?/);
    return m ? parseFloat(m[0]) : NaN;
  }
  function prof(mid) {
    return "/?act=Profile" + AMP + "MID=" + mid;
  }
  function villageOf(c) {
    c = c || {};
    var t = fold(c.villaggio);
    for (var i = 0; i < VILL.length; i++) if (VILL[i].re.test(t)) return VILL[i];
    if (t) return NUKE;
    return null;
  }
  function crest(v, cls) {
    return '<span class="al-crest' + (cls ? " " + cls : "") + '" style="--vc:' + v.c + '"><i>' + glyph(v) + "</i></span>";
  }
  function ago(t) {
    if (!t) return "";
    var s = (Date.now() - t) / 1000;
    if (s < 3600) return s < 60 ? "adesso" : Math.floor(s / 60) + " min fa";
    if (s < 86400) return Math.floor(s / 3600) + " h fa";
    if (s < 172800) return "ieri";
    if (s < 2592000) return Math.floor(s / 86400) + " giorni fa";
    var x = new Date(t);
    return x.getDate() + "/" + (x.getMonth() + 1) + "/" + x.getFullYear();
  }
  function dateIt(iso) {
    var t = Date.parse(iso);
    if (isNaN(t)) return "";
    var x = new Date(t);
    return x.getDate() + "/" + (x.getMonth() + 1) + "/" + x.getFullYear();
  }
  function maxOf(v) {
    var s = String(v || ""),
      m = s.match(/([0-9]+)[^0-9]+([0-9]+)/);
    if (m) return +m[2];
    var n = num(s);
    return isNaN(n) ? 0 : n;
  }
  var BMOVES = {};
  function snum(v) {
    var m = String(v == null ? "" : v)
      .replace(/−/g, "-")
      .match(/[-+]?\s*[0-9]+/);
    return m ? parseInt(m[0].replace(/\s+/g, ""), 10) : NaN;
  }
  function sgn(n) {
    return isNaN(n) ? "-" : n > 0 ? "+" + n : String(n);
  }
  function statRaw(c) {
    c = c || {};
    return STATS.map(function (s) {
      return snum(c[s[0]]);
    });
  }
  function statVals(c) {
    return statRaw(c).map(function (n) {
      return isNaN(n) ? 0 : Math.max(0, Math.min(5, n + 2));
    });
  }
  function radar() {
    return "";
  }
  /* STELLE NEL BUIO (regolamento casalingo basato su Blades in the Dark): tre attributi,
     dodici azioni da 0 a 4 ("Combattere: 2" nella scheda), Crepe da 0 a 9 (lo stress: crepe nel
     Seme Stellare), il Retaggio della propria origine da 0 a 4 (Eco, Tempo, Nostalgia, Giuramento,
     Deriva, Specchio) e fino a quattro Fratture. Sempre in vista sotto il ritratto. */
  var ATTR = [
    ["grazia", "Grazia", "corpo · coraggio e movimento", [
      ["combattere", "COM", "Combattere", "pugni, calci, armi, proteggere chi ti sta accanto"],
      ["mirare", "MIR", "Mirare", "raggi, lanci, colpi da lontano"],
      ["danzare", "DAN", "Danzare", "agilità, acrobazie, tetti, inseguimenti"],
      ["spezzare", "SPE", "Spezzare", "forza, sfondare, distruggere"],
    ]],
    ["intuito", "Intuito", "mente · sogni e circuiti", [
      ["programmare", "PRG", "Programmare", "computer, comunicatori, congegni, serrature"],
      ["studiare", "STU", "Studiare", "libri, archivi, indizi, il Millennio d’Argento"],
      ["osservare", "OSS", "Osservare", "notare, seguire tracce, prevedere"],
      ["risuonare", "RIS", "Risuonare", "Semi Stellari, magia, Riflessi e Schegge"],
    ]],
    ["cuore", "Cuore", "anima · luce e legami", [
      ["ispirare", "ISP", "Ispirare", "guidare, incoraggiare, imporsi"],
      ["incantare", "INC", "Incantare", "convincere, sedurre, consolare"],
      ["legare", "LEG", "Legare", "amici, contatti, la città e i suoi favori"],
      ["mascherare", "MAS", "Mascherare", "mentire, travestirsi, l’identità segreta"],
    ]],
  ];
  window.SPY_ATTR = window.CT_ATTR = window.CT_ATTR = ATTR;
  function spDots(n, max) {
    var s = "";
    for (var i = 1; i <= max; i++) s += '<i class="' + (i <= n ? "on" : "") + '"></i>';
    return s;
  }
  function spN(v, max) {
    var n = snum(v);
    return isNaN(n) ? NaN : Math.max(0, Math.min(max, n));
  }
  function statTiles(c, small) {
    c = c || {};
    var any = 0,
      cols = "";
    ATTR.forEach(function (A) {
      var rows = "",
        rating = 0;
      A[3].forEach(function (k) {
        var n = spN(c[k[0]], 4);
        if (isNaN(n)) n = 0;
        else any++;
        if (n > 0) rating++;
        rows += small
          ? '<span title="' + k[2] + " " + n + '"><em>' + k[1] + "</em><u>" + spDots(n, 4) + "</u></span>"
          : '<div class="fc-act' + (n ? "" : " is-zero") + '"><span><b>' + k[2] + "</b><small>" + k[3] + "</small></span><u>" + spDots(n, 4) + "</u><strong>" + n + "</strong></div>";
      });
      cols += small
        ? '<div class="fc-at" data-a="' + A[0] + '"><b>' + A[1] + "<i>" + rating + "</i></b>" + rows + "</div>"
        : '<section class="fc-attr" data-a="' + A[0] + '"><header><b>' + A[1] + "</b><small>" + A[2] + '</small><span class="fc-rating" title="Valore dell&rsquo;attributo: le azioni con almeno un punto. Si usa per resistere.">' + rating + "</span></header>" + rows + "</section>";
    });
    var race = window.ctRace ? window.ctRace(c) : null,
      tl = String(c.talenti || "").toLowerCase(),
      smax = /cristallo temprato/.test(tl) ? 10 : 9,
      pr = spN(c.pressione, smax),
      ex = spN(c.esposizione, 4),
      sc = String(c.cicatrici || "")
        .split(/\s*[,;·]\s*/)
        .filter(function (x) {
          return x && !/^(nessuna|-|—)$/i.test(x);
        });
    if (!any && isNaN(pr) && isNaN(ex) && !sc.length) return "";
    var TRACK = {
      Eco: "Il passato bussa: a 4 la vita precedente prende la parola per una scena",
      Tempo: "Il tempo riparte: a 4 il corpo presenta il conto fino al riposo",
      Nostalgia: "A 4 il Millennio d’Argento ti chiama, e non senti altro",
      Giuramento: "A 4 il giuramento di Mau ti obbliga a obbedire",
      Deriva: "A 4 la tua stella ti richiama e perdi l’orientamento",
      Specchio: "A 4 il tuo riflesso agisce al posto tuo",
      Retaggio: "Il prezzo del tuo dono",
    };
    var tname = (race && race.track) || "Retaggio";
    function meter(lbl, n, max, cls, note) {
      if (isNaN(n)) n = 0;
      return (
        '<div class="fc-meter ' + cls + (n >= max ? " is-full" : "") + '" title="' + lbl + ": " + n + "/" + max + '"><span>' + lbl + "</span><u>" + spDots(n, max) + "</u><b>" + n + "<small>/" + max + "</small></b>" +
        (note && !small ? "<em>" + note + "</em>" : "") +
        "</div>"
      );
    }
    var meters =
      meter("Crepe", pr, smax, "is-pr", pr >= smax ? "Al limite: arriva una Frattura" : "Si prendono per spingersi oltre e per resistere") +
      meter(tname, ex, 4, "is-ex is-" + ((race && race.k) || "altro"), ex >= 4 ? "Al limite. " + (TRACK[tname] || "") : TRACK[tname] || "");
    if (small) return '<div class="ex-stats is-mini fc-st">' + (any ? '<div class="fc-mini">' + cols + "</div>" : "") + '<div class="fc-meters">' + meters + "</div></div>";
    var scars = "";
    for (var i = 0; i < 4; i++) scars += '<span class="' + (sc[i] ? "on" : "") + '">' + (sc[i] ? olfEsc(sc[i]) : "&mdash;") + "</span>";
    return (
      '<div class="ex-stats is-big fc-big">' +
      (any ? '<div class="fc-attrs">' + cols + "</div>" : "") +
      '<div class="fc-meters is-big">' + meters +
      '<div class="fc-scars" title="Alla quarta Frattura il Seme Stellare va in frantumi"><span class="fc-scars-k">Fratture</span>' + scars + "</div></div></div>"
    );
  }
  window.INC_CORR = function () {
    return "";
  };
  window.INC_PROF = function () {
    return NaN;
  };
  function fatigue() {
    return "";
  }
  function conds() {
    return "";
  }
  function principles() {
    return null;
  }
  function balVal() {
    return NaN;
  }
  function balance() {
    return "";
  }
  function growth() {
    return "";
  }
  /* righe speciali in fondo ai post di gioco: per ora solo "Luogo:" */
  function postState(tbl) {
    if (!tbl) return null;
    var cell = tbl.querySelectorAll("td");
    cell = cell[cell.length - 1];
    if (!cell) return null;
    var st = {},
      lines = [],
      cur = [];
    Array.prototype.slice.call(cell.childNodes).forEach(function (n) {
      cur.push(n);
      if (n.nodeName === "BR") {
        lines.push(cur);
        cur = [];
      }
    });
    if (cur.length) lines.push(cur);
    lines.forEach(function (ns) {
      var t = ns
          .map(function (n) {
            return n.textContent || "";
          })
          .join("")
          .replace(/\s+/g, " ")
          .trim(),
        m = t.match(/^(luogo)\s*:\s*(.*)$/i);
      if (!m) return;
      st[fold(m[1])] = m[2].trim();
      ns.forEach(function (n) {
        if (n.parentNode) n.parentNode.removeChild(n);
      });
    });
    if (!Object.keys(st).length) return null;
    var last = cell.lastChild;
    while (last && (last.nodeName === "BR" || (last.nodeType === 3 && !last.textContent.trim()))) {
      var p = last.previousSibling;
      cell.removeChild(last);
      last = p;
    }
    return st;
  }
  function stateHtml() {
    return "";
  }
  function villageByText(s) {
    s = fold(s);
    for (var i = 0; i < VILL.length; i++) if (VILL[i].re.test(s)) return VILL[i];
    return null;
  }
  window.NR = {
    VILL: VILL,
    NUKE: NUKE,
    NONE: NONE,
    STATS: STATS,
    fold: fold,
    num: num,
    prof: prof,
    villageOf: villageOf,
    villageByText: villageByText,
    crest: crest,
    glyph: glyph,
    ago: ago,
    dateIt: dateIt,
    maxOf: maxOf,
    statVals: statVals,
    radar: radar,
    snum: snum,
    sgn: sgn,
    statRaw: statRaw,
    fatigue: fatigue,
    conds: conds,
    balance: balance,
    principles: principles,
    balVal: balVal,
    statTiles: statTiles,
    growth: growth,
    postState: postState,
    stateHtml: stateHtml,
    BMOVES: BMOVES,
  };
})();

/* ===== OLTRE LA FOSCHIA - REGISTRO DEI PERSONAGGI: un solo caricamento per tutti i personaggi ===== */
(function () {
  function run(W) {
    if (W.alRegDone) return;
    W.alRegDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AL = window.NR || {},
      AMP = W.AMP || "&";
    var TID = String(C.registryTopic || "");
    if (!TID || !window.fetch || !window.DOMParser) return;
    var KEY = "al-reg1",
      AKEY = "al-acct1",
      TTL = 18e5,
      MARK = "NRREG1:",
      SECS = (C.sheetSections || []).map(String);
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(t, c, h) {
      var e = d.createElement(t);
      if (c) e.className = c;
      if (h != null) e.innerHTML = h;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    function param(h, k) {
      var m = String(h || "").match(new RegExp("[?&;]" + k + "=([0-9]+)"));
      return m ? m[1] : "";
    }
    function parseDoc(doc) {
      var p = one(".topic li.post table.color", doc) || one("li.post .color", doc);
      if (!p) return null;
      var s = p.textContent || "",
        i = s.indexOf(MARK);
      if (i < 0) return null;
      var a = s.indexOf("{", i),
        b = s.lastIndexOf("}");
      if (a < 0 || b < a) return null;
      try {
        var o = JSON.parse(s.slice(a, b + 1));
        return o && o.list ? o : null;
      } catch (e) {
        return null;
      }
    }
    var BID = d.body.id,
      here = BID === "topic" && param(location.search, "t") === TID;
    /* ----- lettura del registro (una pagina, tenuta per 30 minuti) ----- */
    var pending = null;
    function load(force) {
      if (here) {
        var r0 = parseDoc(d);
        W.store(KEY, { t: Date.now(), r: r0 });
        return P(r0);
      }
      var hit = W.store(KEY);
      if (!force && hit && hit.t > Date.now() - TTL) return P(hit.r || null);
      if (pending) return pending;
      pending = fetch("/?t=" + TID, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          var r = parseDoc(new DOMParser().parseFromString(html, "text/html"));
          W.store(KEY, { t: Date.now(), r: r });
          return r;
        })
        .catch(function () {
          return null;
        })
        .then(function (r) {
          pending = null;
          return r;
        });
      return pending;
    }
    function usable(r) {
      return r && r.t && r.list;
    }
    /* Aprendo Schedario o Approvate il registro si rilegge subito (al massimo ogni 2 minuti). */
    (function () {
      var f = param(location.search, "f");
      if (!f)
        all(".nav a").forEach(function (a) {
          var x = param(a.getAttribute("href"), "f");
          if (x) f = x;
        });
      if (!here && f && SECS.indexOf(f) > -1) {
        var hit = W.store(KEY);
        if (hit && hit.t < Date.now() - 12e4) W.store(KEY, { t: 0, r: null });
      }
    })();
    /* ----- dati dell'account (nome, avatar, gruppo) dall'API, a gruppi ----- */
    var AQ = {},
      timer = null;
    function acct(mid) {
      mid = String(mid);
      var c = W.store(AKEY) || {},
        u = c[mid];
      if (u && u.t > Date.now() - TTL) return P(u);
      if (AQ[mid]) return AQ[mid].p;
      var res,
        p = new Promise(function (r) {
          res = r;
        });
      AQ[mid] = { p: p, r: res };
      if (!timer) timer = setTimeout(flush, 0);
      return p;
    }
    function flush() {
      timer = null;
      var q = AQ,
        ids = Object.keys(q);
      AQ = {};
      P(W.apiUsers(ids))
        .then(function (us) {
          var c = W.store(AKEY) || {},
            by = {};
          (us || []).forEach(function (u) {
            by[String(u.id)] = u;
          });
          ids.forEach(function (id) {
            var u = by[id] || {},
              o = { t: Date.now(), n: u.nickname || "", a: u.avatar || "", g: tcGroup(u, ""), m: u.messages || "" };
            c[id] = o;
            q[id].r(o);
          });
          var ks = Object.keys(c);
          if (ks.length > 300)
            ks.sort(function (a, b) {
              return c[a].t - c[b].t;
            })
              .slice(0, ks.length - 300)
              .forEach(function (k) {
                delete c[k];
              });
          W.store(AKEY, c);
        })
        .catch(function () {
          ids.forEach(function (id) {
            q[id].r({ n: "", a: "", g: "" });
          });
        });
    }
    /* ----- da qui in poi tutto il sito legge i personaggi dal registro ----- */
    var oldChar = W.getChar,
      oldIdx = W.sheetIndex;
    W.registry = load;
    W.sheetIndex = function () {
      return load().then(function (r) {
        if (!usable(r)) return oldIdx();
        var m = {};
        r.list.forEach(function (x) {
          if (x.s) m[String(x.m)] = x.s;
        });
        return m;
      });
    };
    W.getChar = function (mid) {
      mid = String(mid);
      return load().then(function (r) {
        if (!usable(r)) return oldChar(mid);
        var e = null;
        r.list.forEach(function (x) {
          if (String(x.m) === mid) e = x;
        });
        return acct(mid).then(function (u) {
          var c = {};
          if (e && e.s && e.s.ok && e.c)
            Object.keys(e.c).forEach(function (k) {
              c[k] = e.c[k];
            });
          c.mid = mid;
          c.nick = u.n || c.player || "";
          c.ava = u.a || "";
          c.gruppo = u.g || "";
          c.msg = u.m || "";
          if (e && e.s) c.sheet = e.s;
          return c;
        });
      });
    };
    /* ----- pagina del registro ----- */
    function isStaff() {
      var b = d.body.className;
      return /(^| )admin( |$)/.test(b) || /(^| )g1( |$)/.test(b);
    }
    function villageOf(c) {
      return AL.villageOf ? AL.villageOf(c) : null;
    }
    function page() {
      if (!here) return;
      var tp = one(".topic"),
        first = one("li.post", tp);
      if (!tp || !first) return;
      var r = parseDoc(d) || { v: 1, t: 0, list: [] };
      first.classList.add("al-reg-raw");
      var box = el("section", "al-reg");
      var list = one("ol.List", tp);
      (list && list.parentNode ? list.parentNode : tp).insertBefore(box, list || tp.firstChild);
      render(box, r);
      if (isStaff()) staffBox(box, r);
    }
    function render(box, r) {
      var ok = (r.list || []).filter(function (x) {
          return x.s && x.s.ok && x.c && x.c.nome;
        }),
        vills = {},
        none = 0;
      ok.forEach(function (x) {
        var v = villageOf(x.c);
        if (v) vills[v.k] = (vills[v.k] || 0) + 1;
        else none++;
      });
      var chips = (AL.VILL || [])
        .filter(function (v) {
          return vills[v.k];
        })
        .map(function (v) {
          return (
            '<button type="button" class="al-reg-chip" data-v="' + esc(v.k) + '" style="--vc:' + v.c + '"><b>' + vills[v.k] + "</b>" + esc(v.name) + "</button>"
          );
        })
        .join("");
      if (none) chips += '<button type="button" class="al-reg-chip" data-v="-"><b>' + none + "</b>Senza vocazione</button>";
      box.innerHTML =
        '<header class="al-reg-head"><span class="al-kick">Lo Schedario</span><h2>Registro dei personaggi</h2><p>' +
        (ok.length
          ? "<b>" + ok.length + "</b> " + (ok.length === 1 ? "personaggio approvato" : "personaggi approvati")
          : "Ancora nessun personaggio nel registro.") +
        (r.t ? " · aggiornato " + esc(AL.ago ? AL.ago(r.t) : "") : "") +
        "</p></header>" +
        (ok.length
          ? '<div class="al-reg-tools"><input type="search" class="al-reg-q" placeholder="Cerca per nome, vocazione o giocatore" aria-label="Cerca nel registro"><div class="al-reg-chips"><button type="button" class="al-reg-chip is-on" data-v="">Tutti</button>' +
            chips +
            "</div></div>"
          : "") +
        '<div class="al-reg-grid"></div><div class="al-reg-staff"></div>';
      var grid = one(".al-reg-grid", box);
      ok.sort(function (a, b) {
        return (b.s.fame ? 1 : 0) - (a.s.fame ? 1 : 0) || String(a.c.nome).localeCompare(String(b.c.nome));
      });
      ok.forEach(function (x) {
        var c = x.c,
          v = villageOf(c),
          card = el("a", "al-reg-card" + (x.s.fame ? " is-fame" : ""));
        card.href = x.s.href;
        card.setAttribute("data-v", v ? v.k : "-");
        card.setAttribute("data-q", String([c.nome, c.casata, c.ruolo, c.villaggio, c.player].join(" ")).toLowerCase());
        if (v) card.style.setProperty("--vc", v.c);
        card.innerHTML =
          '<span class="al-reg-pic">' +
          (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(String(c.nome).charAt(0)) + "</i>") +
          (x.s.fame ? '<em title="Importante">★</em>' : "") +
          '</span><span class="al-reg-id"><b>' +
          esc(c.nome) +
          "</b><small>" +
          esc([c.ruolo, v ? v.name : c.villaggio].filter(Boolean).join(" · ")) +
          "</small>" +
          (c.casata ? "<span>Casata " + esc(c.casata) + "</span>" : "") +
          '<span class="al-reg-pl" data-mid="' +
          esc(x.m) +
          '">Interpretato da …</span></span>';
        grid.appendChild(card);
        acct(x.m).then(function (u) {
          var s = one(".al-reg-pl", card);
          if (s) s.textContent = "Interpretato da " + (u.n || c.player || "?");
        });
      });
      var q = one(".al-reg-q", box),
        cur = "";
      function filt() {
        var t = q ? q.value.trim().toLowerCase() : "";
        all(".al-reg-card", grid).forEach(function (cd) {
          var okV = !cur || cd.getAttribute("data-v") === cur,
            okQ = !t || cd.getAttribute("data-q").indexOf(t) > -1;
          cd.hidden = !(okV && okQ);
        });
      }
      if (q) q.addEventListener("input", filt);
      all(".al-reg-chip", box).forEach(function (b) {
        b.addEventListener("click", function () {
          cur = b.getAttribute("data-v");
          all(".al-reg-chip", box).forEach(function (x) {
            x.classList.toggle("is-on", x === b);
          });
          filt();
        });
      });
    }
    /* ----- strumenti dello staff: controllo e aggiornamento ----- */
    function grab(fid, ok) {
      var out = [];
      function pg(st) {
        return fetch("/?f=" + fid + (st ? AMP + "st=" + st : ""), { credentials: "same-origin" })
          .then(W.decodePage)
          .then(function (html) {
            var doc = new DOMParser().parseFromString(html, "text/html"),
              next = 0;
            all(".forum .big_list > li", doc).forEach(function (li) {
              var m = (li.className.match(/\bm(\d+)\b/) || [])[1],
                t = (li.className.match(/\bt(\d+)\b/) || [])[1],
                a = one(".web a", li);
              if (!m || !a || t === TID || li.classList.contains("annuncio")) return;
              if (/modello|regolamento|leggere|istruzioni|registro/i.test(tx(a))) return;
              out.push({ mid: m, href: a.getAttribute("href"), title: tx(a), ok: ok, fame: li.classList.contains("importante"), n: out.length });
            });
            all('a[href*="st="]', doc).forEach(function (a) {
              var h = a.getAttribute("href") || "";
              if (param(h, "f") !== fid) return;
              var s = +param(h, "st");
              if (s > st && (!next || s < next)) next = s;
            });
            return next ? pg(next) : out;
          });
      }
      return pg(0);
    }
    function lists() {
      return Promise.all(
        SECS.map(function (f, i) {
          return grab(f, i === 0);
        }),
      ).then(function (ls) {
        var map = {},
          order = [];
        ls.forEach(function (l) {
          l.forEach(function (x) {
            if (!map[x.mid]) {
              map[x.mid] = x;
              order.push(x.mid);
            }
          });
        });
        return order.map(function (m) {
          return map[m];
        });
      });
    }
    function staffBox(box, r) {
      var sb = one(".al-reg-staff", box);
      sb.innerHTML =
        '<div class="al-reg-adm"><div><b>Strumenti dello staff</b><p class="al-reg-msg">Controllo le schede…</p></div><button type="button" class="al-reg-go">Aggiorna registro</button></div>';
      var msg = one(".al-reg-msg", sb),
        go = one(".al-reg-go", sb);
      lists()
        .then(function (L) {
          var have = {},
            now = {};
          (r.list || []).forEach(function (x) {
            have[x.m] = x.s && x.s.ok ? "ok" : "wait";
          });
          L.forEach(function (x) {
            now[x.mid] = x.ok ? "ok" : "wait";
          });
          var add = 0,
            gone = 0,
            moved = 0;
          Object.keys(now).forEach(function (m) {
            if (!have[m]) add++;
            else if (have[m] !== now[m]) moved++;
          });
          Object.keys(have).forEach(function (m) {
            if (!now[m]) gone++;
          });
          var diff = add + gone + moved;
          msg.textContent = !r.t
            ? "Il registro è vuoto: premi il tasto per crearlo."
            : diff
              ? "Da aggiornare: " +
                [add ? add + " nuove" : "", moved ? moved + " approvate o spostate" : "", gone ? gone + " tolte" : ""].filter(Boolean).join(", ") +
                ". Le modifiche dentro le schede non si vedono da qui: aggiorna anche dopo averle cambiate."
              : "Nessuna scheda nuova o tolta. Se hai modificato una scheda, aggiorna comunque.";
          if (diff || !r.t) go.classList.add("is-hot");
        })
        .catch(function () {
          msg.textContent = "Non riesco a controllare le schede adesso.";
        });
      go.addEventListener("click", function () {
        if (go.disabled) return;
        go.disabled = true;
        msg.textContent = "Raccolgo le schede…";
        update(function (i, n) {
          msg.textContent = "Leggo le schede: " + i + " di " + n + "…";
        })
          .then(function (n) {
            msg.textContent = "Registro aggiornato: " + n + " personaggi. Ricarico…";
            W.store(KEY, { t: 0, r: null });
            setTimeout(function () {
              location.reload();
            }, 900);
          })
          .catch(function (e) {
            go.disabled = false;
            msg.textContent = "Aggiornamento non riuscito: " + (e && e.message ? e.message : "errore") + ".";
          });
      });
    }
    function update(progress) {
      return lists()
        .then(function (L) {
          var i = 0,
            out = [];
          function step() {
            if (i >= L.length) return P(out);
            var x = L[i++];
            progress(i, L.length);
            var e = { m: x.mid, s: { mid: x.mid, href: x.href, title: x.title, ok: x.ok, fame: x.fame, n: x.n } };
            if (!x.ok) {
              out.push(e);
              return step();
            }
            return fetch(x.href, { credentials: "same-origin" })
              .then(W.decodePage)
              .then(function (html) {
                var c = W.readSheetDoc ? W.readSheetDoc(new DOMParser().parseFromString(html, "text/html")) : null;
                if (c) {
                  delete c.galleria;
                  e.c = c;
                }
                out.push(e);
              })
              .catch(function () {
                out.push(e);
              })
              .then(function () {
                return new Promise(function (res) {
                  setTimeout(res, 250);
                });
              })
              .then(step);
          }
          return step();
        })
        .then(function (list) {
          return write({ v: 1, t: Date.now(), list: list }).then(function () {
            return list.filter(function (x) {
              return x.s.ok;
            }).length;
          });
        });
    }
    function ascii(s) {
      return s.replace(/[\u007f-￿\[\]<>&\/]/g, function (ch) {
        return "\\u" + ("000" + ch.charCodeAt(0).toString(16)).slice(-4);
      });
    }
    function write(data) {
      var ed = null;
      all("li.post", one(".topic"))
        .slice(0, 1)
        .forEach(function (li) {
          all("a", li).forEach(function (a) {
            if (/CODE=08/.test(a.getAttribute("href") || "")) ed = a.getAttribute("href");
          });
        });
      if (!ed) return Promise.reject(new Error("manca il tasto Modifica"));
      var json = JSON.stringify(data).replace(/"(?:[^"\\]|\\.)*"/g, function (x) {
        return ascii(x);
      });
      var body =
        "Elenco dei personaggi approvati, aggiornato dallo staff con il tasto Aggiorna registro. Non modificare questo messaggio a mano.\n[code]" +
        MARK +
        json +
        "[/code]";
      return fetch(ed, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html"),
            ta = one("textarea[name=Post]", doc),
            f = ta && ta.form;
          if (!f) throw new Error("modulo di modifica non trovato");
          var ps = new FormData();
          [].forEach.call(f.elements, function (e) {
            if (!e.name || e.disabled) return;
            var t = (e.type || "").toLowerCase();
            if (t === "file" || t === "button" || t === "reset" || t === "image") return;
            if (t === "submit") {
              if (/submit/i.test(e.name)) ps.append(e.name, e.value);
              return;
            }
            if ((t === "checkbox" || t === "radio") && !e.checked) return;
            ps.append(e.name, e.name === "Post" ? body : e.value);
          });
          var act = new URL(f.getAttribute("action") || location.pathname, location.href);
          if (act.origin !== location.origin) throw new Error("indirizzo del modulo inatteso");
          return fetch(act.href, { method: "POST", credentials: "same-origin", body: ps });
        })
        .then(function (res) {
          if (!res.ok) throw new Error("il forum ha risposto " + res.status);
          return fetch("/?t=" + TID, { credentials: "same-origin" });
        })
        .then(W.decodePage)
        .then(function (html) {
          var r = parseDoc(new DOMParser().parseFromString(html, "text/html"));
          if (!r || r.t !== data.t) throw new Error("il messaggio non risulta aggiornato");
          return r;
        });
    }
    function boot() {
      setTimeout(function () {
        W.safe(page);
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function brand() {
    var bar = document.querySelector(".wg-topbar");
    if (!bar || bar.querySelector(".al-brand")) return;
    var a = document.createElement("a");
    a.className = "al-brand";
    a.href = "/";
    a.innerHTML =
      '<span class="al-brand-plate al-mark" aria-hidden="true"></span><span class="ct-emblem" aria-hidden="true"><svg viewBox="0 0 40 40"><circle class="e-d" cx="20" cy="20" r="18.5"/><circle class="e-d2" cx="20" cy="20" r="14.5"/><path class="e-m" d="M26 27.2A10 10 0 0 1 12.8 14a10 10 0 1 0 13.2 13.2z"/><path class="e-r" pathLength="1" d="M26.5 7.5l1.3 3.6 3.6 1.3-3.6 1.3-1.3 3.6-1.3-3.6-3.6-1.3 3.6-1.3z"/><path class="e-c" d="M21.5 2.5 20 7.5l2 2-1.6 4.5"/></svg></span><span class="al-brand-name"><span class="ct-word">Crystal<em>Tokyo</em></span><small>Anno 3027 \u00b7 Il Cristallo incrinato</small></span>';
    bar.insertBefore(a, bar.firstChild);
    var t = document.querySelector(".wg-theme-btn"),
      right = bar.querySelector("ul.right");
    if (t && right && !right.querySelector(".al-theme")) {
      var li = document.createElement("li");
      li.className = "al-theme";
      var b = document.createElement("button");
      b.type = "button";
      b.title = "Tema chiaro / scuro";
      b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
      b.addEventListener("click", function () {
        t.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      });
      li.appendChild(b);
      right.appendChild(li);
    }
  }
  function go() {
    brand();
    setTimeout(brand, 400);
    setTimeout(brand, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})();
(function () {
  function run(W) {
    if (W.al3Done) return;
    W.al3Done = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AMP = W.AMP || "&";
    var BID = d.body.id;
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(tag, cls, html) {
      var e = d.createElement(tag);
      if (cls) e.className = cls;
      if (html != null) e.innerHTML = html;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var AL = window.NR,
      VILL = AL.VILL,
      NUKE = AL.NUKE,
      NONE = AL.NONE,
      STATS = AL.STATS,
      fold = AL.fold,
      num = AL.num,
      prof = AL.prof,
      villageOf = AL.villageOf,
      crest = AL.crest,
      ago = AL.ago,
      dateIt = AL.dateIt,
      maxOf = AL.maxOf,
      statVals = AL.statVals,
      radar = AL.radar,
      snum = AL.snum,
      sgn = AL.sgn;
    function sec(fid) {
      return "/?f=" + fid;
    }
    var IC = {
      clan: '<path d="M12 21v-6"/><path d="M5 9a7 7 0 0 1 14 0c0 3-3 6-7 6s-7-3-7-6z"/><path d="M12 15V5"/>',
      rank: '<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M8 12h8"/><path d="M3 12H1M23 12h-2"/>',
      pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      gate: '<path d="M3 6h18M5 10h14M7 6v15M17 6v15"/>',
      pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
      chakra: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',
      stamina: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
      scroll: '<path d="M7 4h10a3 3 0 0 1 0 6H7"/><path d="M7 4a3 3 0 0 0 0 6v8a2 2 0 0 0 2 2h9"/><path d="M11 14h5"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      heart: '<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
      grid: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
      spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3"/>',
      dna: '<path d="M7 3c0 7 10 7 10 14M17 3c0 7-10 7-10 14M8 7h8M8 13h8M7 21h0M17 21h0"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
      edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
      posts: '<path d="M4 5h16v11H9l-5 4z"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
      prev: '<path d="M15 18l-6-6 6-6"/>',
      next: '<path d="M9 6l6 6-6 6"/>',
      similar: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
      print: '<path d="M6 9V3h12v6"/><path d="M6 18H4v-7h16v7h-2"/><path d="M8 14h8v7H8z"/>',
      bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
      quote: '<path d="M6 7h4v4c0 3-2 5-4 6M14 7h4v4c0 3-2 5-4 6"/>',
      text: '<path d="M4 7V5h16v2M12 5v14M9 19h6"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
      dot: '<circle cx="12" cy="12" r="2"/>',
      shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
      fire: '<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5"/>',
      wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
      water: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
      bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
      earth: '<path d="M2 20l7-12 4 6 3-4 6 10z"/>',
      yin: '<circle cx="12" cy="12" r="9"/><path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9"/>',
      book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>',
    };
    function ico(n, cls) {
      return '<svg class="al3-i' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || IC.dot) + "</svg>";
    }
    var ELEM = [
      [/fuoco|katon/, "fire", "#E8743B"],
      [/vento|futon|fuuton/, "wind", "#8FCB9B"],
      [/acqua|suiton/, "water", "#6FA8D9"],
      [/fulmine|raiton/, "bolt", "#C9B8FF"],
      [/terra|doton/, "earth", "#C29A6B"],
      [/yin|yang|in-yo|onmyo/, "yin", "#E8D48A"],
    ];
    function parts(v) {
      return String(v || "")
        .split(/[,;\/]+/)
        .map(function (x) {
          return x.trim();
        })
        .filter(Boolean);
    }
    function none(v) {
      return !v || /^(nessun[oa]?|-+|no|n\/a)(?![\s\S])/i.test(String(v).trim());
    }
    function chips(v, kind) {
      if (none(v)) return '<span class="al3-tag al3-tag-none">Nessuno</span>';
      return parts(v)
        .map(function (x) {
          var f = fold(x);
          for (var i = 0; i < ELEM.length; i++)
            if (ELEM[i][0].test(f)) return '<span class="al3-el" style="--ec:' + ELEM[i][2] + '">' + ico(ELEM[i][1]) + esc(x) + "</span>";
          return '<span class="al3-tag">' + ico(kind) + esc(x) + "</span>";
        })
        .join("");
    }
    function tabs(box) {
      var btns = all(".al3-tab", box),
        panes = all(".al3-pane", box);
      btns.forEach(function (b, i) {
        b.addEventListener("click", function () {
          btns.forEach(function (x, j) {
            x.setAttribute("aria-selected", String(i === j));
          });
          panes.forEach(function (p, j) {
            p.hidden = i !== j;
          });
        });
      });
    }
    function paras(lines) {
      var out = [],
        cur = [];
      (lines || []).forEach(function (l) {
        if (l) cur.push(esc(l));
        else if (cur.length) {
          out.push(cur.join(" "));
          cur = [];
        }
      });
      if (cur.length) out.push(cur.join(" "));
      return out
        .map(function (p) {
          return "<p>" + p + "</p>";
        })
        .join("");
    }
    var LAST = {};
    function pools(c, st) {
      var h = AL.stateHtml(c, st, true);
      return h ? '<div class="al3-pools av-pools">' + h + "</div>" : "";
    }
    function cardHtml(c, mid, game, st) {
      c = c || {};
      var sh = c.sheet,
        staff = /amministrat|moderat|staff/i.test(c.gruppo || "");
      var who =
        '<a class="al-pc-acc" href="' +
        esc(prof(mid)) +
        '">' +
        (c.ava ? '<img src="' + esc(c.ava) + '" alt="">' : "") +
        "<span>Interpretato da <b>" +
        esc(c.nick || "") +
        "</b></span>" +
        (staff ? "<em>" + esc(c.gruppo) + "</em>" : "") +
        "</a>";
      if (!c.nome || !sh)
        return (
          '<div class="al-pc-pic al-pc-nopic">' +
          crest(NONE, "al-crest-big") +
          '</div><div class="al-pc-name"><span>Senza scheda</span><small>Personaggio non ancora creato</small></div>' +
          who
        );
      var v = villageOf(c) || NONE;
      return (
        '<div class="al-pc-pic">' +
        (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : '<span class="al-me-ph">' + esc(c.nome.charAt(0)) + "</span>") +
        (v.name ? crest(v) : "") +
        "</div>" +
        '<div class="al-pc-name"><a href="' +
        esc(sh.href) +
        '">' +
        esc(c.nome) +
        "</a><small>" +
        esc(olfSub(c, v)) +
        "</small></div>" +
        olfChips(c) +
        AL.statTiles(c, true) +
        (game ? '<div class="al-pc-bars">' + AL.stateHtml(c, st, true) + "</div>" : "") +
        who
      );
    }
    function card(li, mid, game) {
      var td = one("tr.center > td.left", li);
      if (!td || one(".al-pc", td)) return;
      td.classList.add("al-has-pc");
      var shell = el("div", "al-pc is-loading");
      td.insertBefore(shell, td.firstChild);
      var st = li._avst || null;
      P(window.OLF_PG ? window.OLF_PG.charFor(li, mid, game) : W.getChar(mid))
        .then(function (c) {
          var v = villageOf(c) || NONE;
          shell.innerHTML = cardHtml(c, mid, game, st);
          if (game && c && c.nome) ribMood(li, c);
          shell.classList.remove("is-loading");
          shell.style.setProperty("--vc", v.c);
          li.style.setProperty("--vc", v.c);
        })
        .catch(function () {
          shell.classList.remove("is-loading");
        });
    }
    function narr(tbl) {
      var cells = tbl.querySelectorAll("td"),
        cell = cells[cells.length - 1];
      if (!cell || cell.classList.contains("av-narr")) return;
      cell.classList.add("av-narr");
      var tw = d.createTreeWalker(cell, 4, null),
        nodes = [],
        n;
      while ((n = tw.nextNode())) nodes.push(n);
      nodes.forEach(function (t) {
        var p = t.parentNode;
        if (!p || (p.closest && p.closest("a,code,pre,.quote_top,.quote,.code,blockquote,.av-say"))) return;
        var s = t.nodeValue,
          re = /(«[^»]{1,800}»|“[^”]{1,800}”|"[^"\n]{1,800}")/g;
        if (!re.test(s)) return;
        re.lastIndex = 0;
        var fr = d.createDocumentFragment(),
          last = 0,
          m;
        while ((m = re.exec(s))) {
          if (m.index > last) fr.appendChild(d.createTextNode(s.slice(last, m.index)));
          var sp = d.createElement("span");
          sp.className = "av-say";
          sp.textContent = m[0];
          fr.appendChild(sp);
          last = re.lastIndex;
        }
        if (last < s.length) fr.appendChild(d.createTextNode(s.slice(last)));
        p.replaceChild(fr, t);
      });
      var f = cell.firstChild;
      while (f && f.nodeType === 3 && !f.nodeValue.trim()) {
        var nx = f.nextSibling;
        cell.removeChild(f);
        f = nx;
      }
    }
    function editMark(li) {
      var bar = one(".al3-pbar-r", li);
      if (!bar || one(".al3-edited", bar)) return;
      var sp = one("tr.center > td.right span.edit", li),
        info = "";
      if (sp) {
        info = tx(sp).replace(/^modificato da\s*/i, "");
        var p = sp.previousSibling;
        while (p && (p.nodeName === "BR" || (p.nodeType === 3 && !p.nodeValue.trim()))) {
          var pr = p.previousSibling;
          p.parentNode.removeChild(p);
          p = pr;
        }
        sp.parentNode.removeChild(sp);
      }
      var m = info.match(/^(.*?)\s+-\s+(.+)$/),
        who = m ? m[1] : info,
        when = m ? m[2] : "";
      var b = el("span", "al3-edited" + (sp ? " is-on" : ""));
      b.setAttribute("tabindex", "0");
      b.setAttribute("data-av-tip", sp ? "Modificato|" + [who ? "da " + who : "", when].filter(Boolean).join(" · ") : "Mai modificato");
      b.setAttribute("aria-label", sp ? "Modificato da " + info : "Mai modificato");
      b.innerHTML = ico("edited");
      var pc = one(".al3-pcount", bar);
      bar.insertBefore(b, pc ? pc.nextSibling : bar.firstChild);
    }
    function ribBottom(li, n, place) {
      var td = one("tr.center > td.right", li),
        tbl = td && one("table.color", td);
      if (!tbl || one(".av-rib-b", td)) return;
      var r = el("div", "av-rib av-rib-b");
      r.innerHTML =
        '<span class="av-rib-n"><small>N°</small>' + n + "</span><i></i>" + (place ? '<span class="av-rib-p">' + ico("pin") + esc(place) + "</span>" : "");
      tbl.parentNode.insertBefore(r, tbl.nextSibling);
    }
    function ribMood(li, c) {
      var td = one("tr.center > td.right", li),
        tbl = td && one("table.color", td);
      if (!tbl || one(".av-rib-m", td)) return;
      var us = String((c && c.galleria) || "").match(/https?:\/\/[^\s,;]+/g) || [];
      if (!us.length) return;
      var r = el("div", "av-rib av-rib-m");
      r.innerHTML = us
        .slice(0, 5)
        .map(function (u) {
          return '<span><img src="' + esc(u) + '" alt="" loading="lazy"></span>';
        })
        .join("");
      tbl.parentNode.insertBefore(r, tbl);
    }
    var ACQ = [];
    function acct(li, mid) {
      var td = one("tr.center > td.left", li);
      if (!td || one(".al3-ac", td)) return;
      var nk = one(".nick a", li),
        nick = nk ? tx(nk) : "",
        g = tx(one(".u_group dd", td)),
        ps = tx(one(".u_posts dd", td));
      if (!g || /^(utente|member)/i.test(g)) g = "Nuovo arrivato";
      td.classList.add("al-has-pc", "al3-has-ac");
      var b = el("div", "al3-ac");
      b.innerHTML =
        '<a class="al3-ac-pic" href="' +
        esc(prof(mid)) +
        '"><span>' +
        esc(nick.charAt(0)) +
        '</span></a><div class="al3-ac-id"><a class="al3-ac-nick" href="' +
        esc(prof(mid)) +
        '">' +
        esc(nick) +
        '</a><span class="al3-ac-grp' +
        (/staff|amministr|moderat/i.test(g) ? " is-staff" : "") +
        '">' +
        esc(g) +
        '</span></div><div class="al3-ac-facts"><div><b>' +
        esc(ps || "0") +
        "</b><span>Messaggi</span></div></div>";
      td.insertBefore(b, td.firstChild);
      ACQ.push([mid, b]);
    }
    function acctMeta() {
      var ids = [];
      ACQ.forEach(function (x) {
        if (ids.indexOf(x[0]) < 0) ids.push(x[0]);
      });
      if (!ids.length) return;
      P(W.apiUsers(ids))
        .then(function (us) {
          var by = {};
          (us || []).forEach(function (u) {
            by[String(u.id)] = u;
          });
          ACQ.forEach(function (x) {
            var u = by[String(x[0])],
              p = one(".al3-ac-pic", x[1]);
            if (u && u.avatar && p) p.innerHTML = '<img src="' + esc(u.avatar) + '" alt="" loading="lazy">';
          });
        })
        .catch(function () {});
    }
    function metaBar(li) {
      var pm = one(".wg-pmeta", li);
      if (!pm || one(".al3-pbar", li)) return;
      var bar = el("div", "al3-pbar"),
        right = el("div", "al3-pbar-r");
      var lt = one(".lt", pm),
        rt = one(".mini_buttons.rt", pm),
        pts = one(".mini_buttons.points", pm);
      if (lt) {
        lt.classList.add("al3-pbar-l");
        bar.appendChild(lt);
      }
      if (pts) right.appendChild(pts);
      if (rt)
        all("a", rt).forEach(function (a) {
          var label = tx(a),
            t = fold(label),
            k = /caratter/.test(t)
              ? "text"
              : /modific|edit/.test(t)
                ? "edit"
                : /cita|quot/.test(t)
                  ? "quote"
                  : /elimin|cancell|delet/.test(t)
                    ? "trash"
                    : "dot";
          if (k === "text") {
            a.classList.add("al3-pcount");
            right.appendChild(a);
            return;
          }
          a.classList.add("al3-pbtn");
          a.setAttribute("title", label);
          a.setAttribute("aria-label", label);
          a.insertAdjacentHTML("afterbegin", ico(k));
          right.appendChild(a);
        });
      bar.appendChild(right);
      var tb = one(":scope > table", li);
      li.insertBefore(bar, tb || li.firstChild);
      pm.parentNode.removeChild(pm);
    }
    function tools(tp) {
      all(".navsub a.wg-btn").forEach(function (a) {
        var s = one("span", a);
        if (s) {
          a.setAttribute("title", tx(s));
          a.setAttribute("aria-label", tx(s));
        }
        a.classList.add("al3-icob");
      });
      var bar = one(".title.top", tp),
        ns = one(".navsub.top", tp);
      if (!bar || !ns || one(".al3-tools", ns)) return;
      var L = all(".left a.wg-tlink", bar),
        R = all(".right a.wg-tlink", bar),
        lb = el("div", "al3-tools al3-tools-l"),
        cb = el("div", "al3-tools al3-tools-c");
      function btn(a, k, t) {
        a.className = "al3-tbtn";
        a.setAttribute("title", t);
        a.setAttribute("aria-label", t);
        a.innerHTML = ico(k);
        return a;
      }
      if (L[0]) lb.appendChild(btn(L[0], "prev", "Discussione precedente"));
      if (L[1]) lb.appendChild(btn(L[1], "next", "Discussione successiva"));
      R.forEach(function (a) {
        if (!a.classList.contains("track")) return;
        var t = tx(a) || "Segui la discussione";
        btn(a, "bell", t).classList.add("al3-follow");
        a.insertAdjacentHTML("beforeend", "<span>" + esc(t) + "</span>");
        cb.appendChild(a);
      });
      ns.insertBefore(cb, ns.firstChild);
      ns.insertBefore(lb, ns.firstChild);
      var mb = one(".skin_tbl > table.mback", tp);
      if (mb && ns.parentNode) {
        mb.classList.add("av-thead");
        ns.parentNode.insertBefore(mb, ns);
      }
      bar.classList.add("al3-hide");
      ns.classList.add("al3-ns");
    }
    function quick(game) {
      var f = d.getElementById("newReply");
      if (!f || f.classList.contains("al3-qr")) return;
      f.classList.add("al3-qr");
      var me = W.myId && W.myId(),
        t = one(".mtitle", f);
      if (!me || !t) return;
      if (!game) {
        var ua = one("a.user" + me),
          ui = ua && one(".avatar img", ua),
          un = ua ? tx(one(".nick", ua)) : "";
        if (un)
          t.insertAdjacentHTML(
            "beforeend",
            '<span class="al3-qr-as">' +
              (ui ? '<img src="' + esc(ui.getAttribute("src")) + '" alt="">' : "") +
              "<span>Scrivi come <b>" +
              esc(un) +
              "</b></span></span>",
          );
        return;
      }
      P(W.getChar(me))
        .then(function (c) {
          if (!c || !c.nome) return;
          t.insertAdjacentHTML(
            "beforeend",
            '<span class="al3-qr-as">' +
              (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
              "<span>Scrivi come <b>" +
              esc(c.nome) +
              "</b></span></span>",
          );
        })
        .catch(function () {});
    }
    function summary(tp, posts) {
      var mids = [],
        count = {},
        SAMPLE = {};
      posts.forEach(function (li) {
        var m = li.className.match(/box_m([0-9]+)/);
        if (!m) return;
        if (window.OLF_PG) window.OLF_PG.scrub(li);
        var k = m[1] + ":" + (li.getAttribute("data-pg") || "");
        if (!count[k]) {
          count[k] = 0;
          mids.push(k);
          SAMPLE[k] = li;
        }
        count[k]++;
      });
      if (!mids.length) return;
      var place = all(".nav a").pop(),
        first = one(".al3-pbar-l", posts[0]),
        views = one(".title.bottom .views", tp);
      var box = el("section", "al3-sum");
      box.innerHTML =
        '<header class="al3-sum-h"><span class="al-kick">Riepilogo</span><h3>La giocata</h3></header>' +
        '<div class="al3-sum-facts">' +
        (place ? "<div>" + ico("pin") + "<span>Luogo</span><b>" + esc(tx(place)) + "</b></div>" : "") +
        (first ? "<div>" + ico("cal") + "<span>Iniziata</span><b>" + esc(tx(first).replace(/^inviato il\s*/i, "")) + "</b></div>" : "") +
        "<div>" +
        ico("posts") +
        "<span>Messaggi</span><b>" +
        posts.length +
        "</b></div>" +
        (views ? "<div>" + ico("eye") + "<span>Visite</span><b>" + esc(tx(views).replace(/[^0-9]/g, "")) + "</b></div>" : "") +
        '</div><div class="al3-sum-who"></div>';
      var who = one(".al3-sum-who", box);
      mids.forEach(function (key) {
        var mid = key.split(":")[0];
        var row = el("div", "al3-sum-p");
        who.appendChild(row);
        P(window.OLF_PG ? window.OLF_PG.charFor(SAMPLE[key], mid) : W.getChar(mid))
          .then(function (c) {
            if (!c) return;
            var v = villageOf(c) || NONE,
              has = !!c.nome,
              href = has && c.sheet ? c.sheet.href : prof(mid);
            row.style.setProperty("--vc", v.c);
            row.innerHTML =
              '<a class="al3-sum-pic" href="' +
              esc(href) +
              '">' +
              ((has ? c.ritratto : c.ava) ? '<img src="' + esc(has ? c.ritratto : c.ava) + '" alt="">' : "") +
              "</a>" +
              '<div class="al3-sum-id"><a href="' +
              esc(href) +
              '">' +
              esc(has ? c.nome : c.nick) +
              "</a><small>" +
              esc([c.ruolo, v.name].filter(Boolean).join(" · ")) +
              "</small>" +
              '<span class="al3-sum-n">' +
              count[key] +
              (count[key] === 1 ? " messaggio" : " messaggi") +
              "</span></div>" +
              (has ? pools(c, LAST[mid]) : "");
          })
          .catch(function () {});
      });
      var after = one(".title.bottom", tp) || tp.lastChild;
      (after && after.parentNode ? after.parentNode : tp).insertBefore(box, after ? after.nextSibling : null);
    }
    function sheetParse(cell) {
      cell = cell.cloneNode(true);
      all("a", cell).forEach(function (a) {
        var u = a.getAttribute("href") || "";
        if (/^https?:/i.test(u) && /^https?:/i.test(tx(a))) a.parentNode.replaceChild(d.createTextNode(u), a);
      });
      var h = cell.innerHTML
        .replace(/<b>\s*([^<]{2,40}?)\s*<\/b>/gi, "\n[b]$1[/b]\n")
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/(p|div|li)>/gi, "\n");
      var tmp = d.createElement("div");
      tmp.innerHTML = h;
      var F = {},
        S = [],
        cur = null;
      String(tmp.textContent || "")
        .split("\n")
        .forEach(function (raw) {
          var l = raw.replace(/\s+/g, " ").trim();
          if (!l) {
            if (cur) cur.body.push("");
            return;
          }
          if (/^modificato da /i.test(l)) return;
          var m = l.match(/^\[b\](.+?)\[\/b\]\s*(.*)/i);
          if (m) {
            cur = { title: m[1].trim(), body: [] };
            S.push(cur);
            if (m[2]) cur.body.push(m[2]);
            return;
          }
          if (cur) {
            cur.body.push(l);
            return;
          }
          var kv = l.match(/^([^:]{2,32}):\s*(.*)/);
          if (kv && !/^https?(?![\s\S])/i.test(kv[1])) F[fold(kv[1])] = kv[2].trim();
          else if (!F._quote) F._quote = l;
        });
      return { f: F, s: S };
    }
    function pick(F) {
      for (var i = 1; i < arguments.length; i++) if (F[arguments[i]]) return F[arguments[i]];
      return "";
    }
    function secOf(S, re) {
      for (var i = 0; i < S.length; i++) if (re.test(fold(S[i].title))) return S[i];
      return null;
    }
    function urls(s) {
      return String(s || "").match(/https?:\/\/[^\s,;]+/g) || [];
    }
    IC.edited = '<path d="M4 20h4l9-9-4-4-9 9z"/><circle cx="17.5" cy="17.5" r="4"/><path d="M17.5 15.8v1.9l1.2 1.1"/>';
    IC.home = '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>';
    IC.grow = '<path d="M12 21V10"/><path d="M12 14c-4 0-7-3-7-7 4 0 7 3 7 7z"/><path d="M12 11c0-4 3-7 7-7 0 4-3 7-7 7z"/>';
    IC.link = '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>';
    IC.fist =
      '<path d="M7 11V7a2 2 0 0 1 4 0v3"/><path d="M11 10V6a2 2 0 0 1 4 0v4"/><path d="M15 10V8a2 2 0 0 1 4 0v5a7 7 0 0 1-7 7h-1a6 6 0 0 1-6-6v-2a2 2 0 0 1 4 0"/>';
    function techCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      if (p.length < 2) return '<article class="av-tech av-tech-plain"><p>' + esc(l) + "</p></article>";
      var lv = fold(p[2] || ""),
        k = /padron|master/.test(lv) ? 3 : /pratic|practic/.test(lv) ? 2 : 1,
        nm = ["", "Appresa", "Praticata", "Padroneggiata"][k],
        ap = fold(p[1] || ""),
        st = /attac|avanz|advance/.test(ap) ? "PAS" : /difend|manovr|defend/.test(ap) ? "CON" : /elud|osserv|evade/.test(ap) ? "CRE" : "",
        bx = "";
      for (var i = 1; i <= 3; i++) bx += "<i" + (i <= k ? ' class="on"' : "") + "></i>";
      return (
        '<article class="av-tech av-tech-' +
        k +
        '"><header><h4>' +
        esc(p[0]) +
        '</h4><span class="av-lpm" title="' +
        nm +
        '"><em>' +
        bx +
        "</em>" +
        nm +
        "</span></header>" +
        (p[1] ? '<span class="av-tech-ap">' + esc(p[1]) + (st ? "<b>" + st + "</b>" : "") + "</span>" : "") +
        (p.length > 3 ? "<p>" + esc(p.slice(3).join(" | ")) + "</p>" : "") +
        "</article>"
      );
    }
    function moveCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      return (
        '<article class="al3-ab">' +
        ico("spark") +
        "<div><h4>" +
        esc(p[0]) +
        "</h4>" +
        (p[1] ? "<p>" + esc(p.slice(1).join(" | ")) + "</p>" : "") +
        "</div></article>"
      );
    }
    function connCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      if (p.length < 2) return '<div class="av-conn"><p>' + esc(l) + "</p></div>";
      return '<div class="av-conn">' + ico("link") + "<div><b>" + esc(p[0]) + "</b><p>" + esc(p.slice(1).join(" | ")) + "</p></div></div>";
    }
    function sheetLines(sx) {
      return sx
        ? sx.body
            .map(function (l) {
              return l.replace(/^[-*•]\s*/, "");
            })
            .filter(Boolean)
        : [];
    }
    function story(body) {
      var h = "",
        qa = null,
        par = [];
      function fp() {
        if (par.length) {
          h += "<p>" + par.join(" ") + "</p>";
          par = [];
        }
      }
      function fq() {
        if (qa) {
          h += '<div class="av-qa"><h5>' + qa[0] + "</h5>" + (qa[1].length ? "<p>" + qa[1].join(" ") + "</p>" : "") + "</div>";
          qa = null;
        }
      }
      (body || []).forEach(function (l) {
        l = String(l)
          .replace(/^[-*•]\s*/, "")
          .trim();
        if (!l) {
          fq();
          fp();
          return;
        }
        var m = l.match(/^([^?]{4,220}\?)\s*(.*)$/);
        if (m) {
          fp();
          fq();
          qa = [esc(m[1]), m[2] ? [esc(m[2])] : []];
          return;
        }
        if (qa) {
          qa[1].push(esc(l));
          return;
        }
        par.push(esc(l));
      });
      fq();
      fp();
      return h;
    }
    function richBody(body, head) {
      var h = "",
        ul = [],
        first = true;
      function fl() {
        if (ul.length) {
          h += '<ul class="av-ul">' + ul.join("") + "</ul>";
          ul = [];
        }
      }
      (body || []).forEach(function (l) {
        l = String(l).trim();
        if (!l) {
          fl();
          return;
        }
        var b = l.match(/^[-*•]\s*(.+)/);
        if (b) {
          ul.push("<li>" + esc(b[1]) + "</li>");
          first = false;
          return;
        }
        fl();
        var m = head && first && l.match(/^([^:]{2,48}):\s*(.*)$/);
        if (m) h += '<h4 class="av-ft-n">' + esc(m[1]) + "</h4>" + (m[2] ? "<p>" + esc(m[2]) + "</p>" : "");
        else h += "<p>" + esc(l) + "</p>";
        first = false;
      });
      fl();
      return h;
    }
    function sheetHtml(x, mid) {
      var F = x.f,
        S = x.s;
      /* la scheda di Crystal Tokyo: la Carta Stellare del Registro delle Stelle.
         Il ritratto in una carta olografica con l'Astro, i dati in colonna, l'Astro e i Colpi,
         Stelle nel Buio, i talenti, la moodboard (le foto della cabina) e il racconto */
      var c = {
        villaggio: pick(F, "vocazione", "playbook", "classe"),
        razza: pick(F, "origine", "razza", "specie", "popolo"),
        regno: pick(F, "ruolo", "occupazione", "lavoro"),
        natale: pick(F, "dimora", "quartiere", "residenza", "casa"),
        casata: pick(F, "famiglia", "casata", "clan"),
        anno: pick(F, "rango", "grado"),
        alias: pick(F, "nome stellare", "nome da senshi", "soprannome", "alias"),
        stilem: pick(F, "costellazione", "squadra"),
        scuolam: pick(F, "sfogo", "vizio"),
        eta: pick(F, "eta"),
        pressione: pick(F, "crepe", "stress"),
        esposizione: pick(F, "retaggio", "eco", "tempo", "nostalgia", "giuramento", "deriva", "specchio"),
        cicatrici: pick(F, "fratture", "frattura", "trauma"),
        gadget: pick(F, "talismano", "oggetti", "armi"),
        talenti: pick(F, "talenti", "talento"),
        specialita: pick(F, "astro", "patrono", "stella"),
        colpi: pick(F, "colpi", "colpi stellari", "attacchi", "doni"),
        handler: pick(F, "mentore"),
      };
      (window.CT_ATTR || []).forEach(function (A) {
        A[3].forEach(function (k) {
          c[k[0]] = pick(F, k[0]);
        });
      });
      var v = villageOf(c) || NONE,
        race = window.ctRace ? window.ctRace(c) : null,
        name = pick(F, "nome") || "Senza nome",
        pic = urls(pick(F, "ritratto"))[0] || "",
        quote = pick(F, "citazione") || F._quote || "",
        volto = pick(F, "volto", "prestavolto"),
        side = window.excSide ? window.excSide(c) : null,
        tid = (location.search.match(/[?&]t=([0-9]+)/) || [])[1] || "",
        num = tid ? String(+tid % 10000).padStart(4, "0") : "0000",
        grade = window.incYear ? window.incYear(c) : "";
      var mood = urls(pick(F, "moodboard", "immagini", "galleria", "foto"));
      var ms = secOf(S, /^moodboard|^immagini|^galleria|^foto/);
      if (ms) mood = mood.concat(urls(ms.body.join(" ")));
      var age = c.eta ? (/^[0-9]+$/.test(c.eta.trim()) ? c.eta.trim() + " anni" : c.eta) : "";
      var A = window.CT_ASTRO || function () {
          return "";
        },
        AI = window.CT_ASTRO_INFO || function () {
          return null;
        },
        astro = String(c.specialita || "").split(/\s*[,;]\s*/)[0] || "",
        ai = astro ? AI(astro) : null,
        tier = astro && window.CT_TIER ? window.CT_TIER(astro) : "";
      var h = '<div class="al3-sheet av-sheet ex-ds ct-ds' + (tier === "maggiore" || tier === "errante" ? " is-" + tier : "") + '" style="--vc:' + v.c + '">';
      /* la spilla di appartenenza: origine (forma), Astro (gemma), grandezza (metallo), rango (scintille) */
      function brooch() {
        if (!window.CT_BROOCH) return "";
        var ok = (race && race.k) || (astro ? "senshi" : "altro"),
          pop = (window.CT_POPOLI || []).filter(function (x) {
            return x[0] === ok;
          })[0],
          lv = parseInt(c.anno, 10) || ["", "scintilla", "stella cadente", "stella fissa", "costellazione", "supernova"].indexOf(String(c.anno || "").trim().toLowerCase());
        return window.CT_BROOCH({
          origin: ok,
          originName: (race && race.n) || "",
          astro: astro ? (ai ? ai[0] : astro) : "",
          astroKey: ai ? String(ai[0]).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "") : "",
          glyph: ai ? ai[2] : "",
          originGlyph: pop ? pop[4] : "",
          tier: astro ? tier || "minore" : "minore",
          rank: lv > 0 ? lv : 0,
          rankName: grade,
        });
      }
      /* la copertina: la carta olografica a sinistra, i dati a destra */
      h +=
        '<header class="ex-ds-cover ct-cover"><figure class="ex-ds-pic ct-card' + (pic ? "" : " is-none") + '" data-ct-tilt="1">' + (window.CT_FX && v.k ? window.CT_FX(v.k) : "") +
        '<span class="ct-card-in">' + (pic ? '<img src="' + esc(pic) + '" alt="Ritratto di ' + esc(name) + '">' : "<i>" + esc(name.charAt(0)) + "</i>") +
        '<span class="ct-card-holo" aria-hidden="true"></span><span class="ct-card-crack" aria-hidden="true"><svg viewBox="0 0 100 140" preserveAspectRatio="none"><path d="M62 0 55 22 64 31 52 54 58 63 47 92 53 101 44 140"/></svg></span></span>' +
        (astro ? '<span class="ct-card-astro" aria-hidden="true">' + A(astro) + "</span>" : "") +
        '<figcaption class="ct-card-n"><small>' + esc((race && race.n) || v.name || "Crystal Tokyo") + "</small><b>" + esc(c.alias || name.split(" ")[0]) + "</b><em>" + esc(astro ? (ai ? ai[0] : astro) : v.name || "") + "</em></figcaption>" +
        "</figure>";
      h +=
        '<div class="ex-ds-id">' + brooch() + '<p class="ex-ds-k"><b>Registro delle Stelle</b><span>Carta n&deg; ' + num + "</span><span>Crystal Tokyo &middot; 3027</span>" + (side ? '<span class="ex-al is-' + side.k + '">' + esc(side.n) + "</span>" : "") + (tier === "maggiore" ? '<span class="ct-tier is-maggiore">Stella Maggiore</span>' : tier === "errante" ? '<span class="ct-tier is-errante">Stella Errante</span>' : "") + "</p>" +
        "<h2>" + esc(name) + "</h2>" +
        '<p class="ex-ds-alias">' + esc([c.alias ? "“" + c.alias + "”" : "", v.name || c.villaggio, c.casata].filter(Boolean).join(" · ")) + "</p>" +
        (quote ? "<blockquote>" + esc(quote) + "</blockquote>" : "");
      h += '<dl class="ex-ds-data">';
      [
        ["Origine", c.razza || (race && race.n)],
        ["Vocazione", v.name ? v.name + " · " + v.land.split(":")[0] : c.villaggio],
        ["Astro", astro ? (ai ? ai[0] : astro) : ""],
        ["Famiglia", c.casata],
        ["Ruolo", c.regno],
        ["Rango", grade],
        ["Età", age],
        ["Dimora", c.natale],
        ["Costellazione", c.stilem],
        ["Mentore", c.handler],
        ["Sfogo", c.scuolam],
        ["Volto", volto],
      ].forEach(function (t) {
        if (!t[1]) return;
        h += "<div><dt>" + t[0] + "</dt><dd>" + esc(t[1]) + "</dd></div>";
      });
      h += "</dl></div></header>";
      /* l'Astro e i Colpi stellari (o i doni della propria origine) */
      var colpi = String(c.colpi || "")
        .split(/\s*[;]\s*|\s*,\s*(?=[A-ZÀ-Ý])/)
        .filter(Boolean);
      if (astro || colpi.length) {
        var gl = (race && race.gift) || "Doni";
        h +=
          '<section class="al3-sh-sec ex-ds-sec ct-gifts"><h3 class="al-box-h"><span>' + (astro ? "L&rsquo;Astro" : esc(gl)) + "</span>" + (astro ? "La stella che l&rsquo;ha scelto, e quello che sa fare" : "Quello che sa fare") + "</h3>" +
          '<div class="ct-astro-row">' +
          (astro
            ? '<figure class="ct-astro-big">' + A(astro) + "<figcaption><b>" + esc(ai ? ai[0] : astro) + "</b>" + (ai ? "<small>" + esc(ai[1]) + "</small>" : "") + "</figcaption></figure>"
            : "") +
          (colpi.length
            ? '<ul class="ct-colpi"><li class="ct-colpi-k">' + esc(gl) + "</li>" +
              colpi
                .map(function (g, i) {
                  var m = g.match(/^([^:]{2,60}):\s*(.+)$/);
                  return '<li style="--i:' + i + '"><b>' + esc(m ? m[1] : g) + "</b>" + (m ? "<small>" + esc(m[2]) + "</small>" : "") + "</li>";
                })
                .join("") +
              "</ul>"
            : "") +
          "</div></section>";
      }
      /* Stelle nel Buio */
      var prot = AL.statTiles(c, false);
      if (prot)
        h +=
          '<section class="al3-sh-sec olf-sh-doti ex-ds-sec fc-sec"><h3 class="al-box-h"><span>Stelle nel Buio</span>Azioni e stato</h3>' +
          (v.name ? '<p class="fc-voc" style="--vc:' + v.c + '">' + crest(v) + "<span><b>" + esc(v.name) + "</b><small>" + esc(v.land) + "</small></span></p>" : "") +
          prot +
          "</section>";
      /* i talenti: il nome basta, effetto e frequenza arrivano dal manuale */
      var TU = { sempre: "Sempre attivo", giocata: "Una volta per giocata", scena: "Una volta per scena", resistere: "Per resistere", "tra le giocate": "Tra una giocata e l’altra" };
      var GODS = window.OLF_GODS || [],
        GLY = window.OLF_GLYPH || function () {
          return "";
        };
      var tl = String(c.talenti || "")
        .split(/\s*[,;]\s*/)
        .filter(Boolean);
      if (tl.length) {
        h +=
          '<section class="al3-sh-sec ex-ds-sec fc-tal-sec"><h3 class="al-box-h"><span>Talenti</span>Quello che sa fare meglio di chiunque</h3><div class="fc-tals">' +
          tl
            .map(function (n, i) {
              var T = window.CT_TALENTO ? window.CT_TALENTO(n) : null,
                g =
                  (T &&
                    GODS.filter(function (x) {
                      return x.k === T.a;
                    })[0]) ||
                  v;
              return (
                '<article class="fc-tal" style="--tc:' + esc(g.c || v.c) + ";--i:" + i + '"><span class="fc-tal-g">' + GLY(g) + "</span><div>" +
                '<p class="fc-tal-k">' + esc(T ? (g.name || "") + " · " + (TU[T.u] || T.u) : "Talento personale") + "</p>" +
                "<h4>" + esc(T ? T.n : n) + "</h4>" +
                "<p>" + esc(T ? T.e : "Concordato con lo staff: l’effetto è scritto nella storia del personaggio.") + "</p></div></article>"
              );
            })
            .join("") +
          "</div></section>";
      }
      /* la moodboard (strisce di foto della cabina) e il talismano */
      function tags(s) {
        return String(s || "")
          .split(/\s*[,;·]\s*/)
          .filter(Boolean)
          .map(function (t) {
            return "<i>" + esc(t) + "</i>";
          })
          .join("");
      }
      var hasTr = c.gadget;
      if (mood.length || hasTr)
        h +=
          '<section class="ex-ds-band' + (mood.length ? "" : " no-mood") + (hasTr ? "" : " no-side") + '">' +
          (mood.length
            ? '<div class="ex-ds-mood"><h3 class="al-box-h"><span>Moodboard</span>Scatti dalla cabina</h3>' +
              '<div class="ct-booth"><p class="ct-booth-k" aria-hidden="true"><b>PRISM&#10022;BOOTH</b><span>' + esc((c.alias || name.split(" ")[0]).toUpperCase()) + "</span><span>" + Math.min(9, mood.length) + " SCATTI &middot; 3027</span></p>" +
              '<div class="al3-mood ex-mood ct-mood n' + Math.min(9, mood.length) + '">' +
              mood
                .slice(0, 9)
                .map(function (u, i) {
                  return '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img src="' + esc(u) + '" alt="" loading="lazy"><span class="ct-mood-n" aria-hidden="true">No.' + (i < 9 ? "0" : "") + (i + 1) + "</span></a>";
                })
                .join("") +
              '</div><span class="ct-booth-st s1" aria-hidden="true">&#10022;</span><span class="ct-booth-st s2" aria-hidden="true">&#9734;</span><span class="ct-booth-st s3" aria-hidden="true">&#9790;</span></div></div>'
            : "") +
          (hasTr ? '<div class="ex-ds-side"><h3 class="al-box-h"><span>Il talismano</span>Sempre con s&eacute;</h3><div class="ex-ds-traits"><div><span>Talismano e oggetti</span><p class="in-tags ct-tags">' + tags(c.gadget) + "</p></div></div></div>" : "") +
          "</section>";
      /* racconto */
      var T = [
        ["aspetto", "Aspetto", "eye"],
        ["carattere", "Carattere", "heart"],
        ["storia", "Storia", "scroll"],
        ["trasformazion|poteri", "Trasformazione", "star"],
        ["segreti", "Segreti", "user"],
      ]
        .map(function (t) {
          return [secOf(S, new RegExp("^(" + t[0] + ")")), t[1], t[2]];
        })
        .filter(function (t) {
          return t[0];
        });
      if (T.length) {
        h += '<div class="al3-sh-tabs ex-ds-tabs"><div class="al3-tabbar" role="tablist">';
        T.forEach(function (t, i) {
          h += '<button type="button" class="al3-tab" role="tab" aria-selected="' + (i === 0) + '">' + t[1] + "</button>";
        });
        h += "</div>";
        T.forEach(function (t, i) {
          h += '<div class="al3-pane' + (t[1] === "Storia" ? " av-story" : "") + '"' + (i ? " hidden" : "") + ">" + (t[1] === "Storia" ? story(t[0].body) : paras(t[0].body)) + "</div>";
        });
        h += "</div>";
      }
      var cn = secOf(S, /^legami|^connession|^relazioni|^contatti/);
      h +=
        '<section class="al3-sh-sec ex-ds-sec"><h3 class="al-box-h"><span>Legami</span>Costellazioni, promesse e fili rossi</h3>' +
        (cn && sheetLines(cn).length ? '<div class="av-conns">' + sheetLines(cn).map(connCard).join("") + "</div>" : '<p class="al3-note">Legami non ancora indicati.</p>') +
        "</section>";
      h +=
        '<footer class="al3-sh-foot">' +
        ico("user") +
        '<span>Interpretato da <a href="' +
        esc(prof(mid)) +
        '"><b>' +
        esc(pick(F, "interpretato da") || "") +
        "</b></a></span>" +
        (volto ? "<span>Volto: <b>" + esc(volto) + "</b></span>" : "") +
        "<span>Timbro: <b>Ufficio delle Stelle Minori</b></span>" +
        "</footer>";
      return h + "</div>";
    }
    function sheet(li, mid) {
      var tbl = one("tr.center > td.right table.color", li);
      if (!tbl || one(".al3-sheet", li)) return;
      li.classList.add("al-is-sheet", "al3-is-sheet");
      var box = el("div", "al3-sheet-wrap", sheetHtml(sheetParse(tbl), mid));
      tbl.parentNode.insertBefore(box, tbl);
      tbl.classList.add("al3-hide");
      tabs(box);
    }
    function topic() {
      if (BID !== "topic") return;
      var tp = one(".topic");
      if (!tp) return;
      var ids = all(".nav a").map(function (a) {
        var m = (a.getAttribute("href") || "").match(/[?&;]f=([0-9]+)/);
        return m ? +m[1] : 0;
      });
      var game = ids.some(function (x) {
        return (C.turnSections || []).indexOf(String(x)) > -1;
      });
      var sheetSec = ids.some(function (x) {
        return (C.sheetSections || []).indexOf(String(x)) > -1;
      });
      tp.classList.add("al3-topic");
      if (game) tp.classList.add("al3-game");
      tools(tp);
      var posts = all("li.post", tp),
        PNO = +((location.search.match(/[?&;]st=([0-9]+)/) || [])[1] || 0),
        PLACE = (function () {
          var a = all(".nav a");
          return a.length > 1 ? tx(a[a.length - 1]) : "";
        })();
      posts.forEach(function (li) {
        var m = li.className.match(/box_m([0-9]+)/),
          mid = m ? m[1] : "";
        li.classList.add("al-post", "al3-post");
        metaBar(li);
        var tbl = one("tr.center > td.right table.color", li);
        editMark(li);
        if (game && tbl && mid) {
          var st0 = AL.postState(tbl);
          if (st0) {
            li._avst = st0;
            LAST[mid] = st0;
          }
          narr(tbl);
          PNO++;
          ribBottom(li, PNO, (st0 && st0.luogo) || PLACE);
        }
        if (sheetSec && tbl && /Nome\s*:/i.test(tbl.textContent) && /Ritratto\s*:/i.test(tbl.textContent)) return sheet(li, mid);
        if (mid) {
          if (game) card(li, mid, game);
          else acct(li, mid);
        }
      });
      acctMeta();
      quick(game);
      if (game && posts.length) summary(tp, posts);
    }
    function members() {
      if (BID !== "members") return;
      var box = one(".members"),
        rows = all(".members ol.big_list > li");
      if (!box || one(".al3-mem")) return;
      var ids = rows
        .map(function (li) {
          var m = li.className.match(/box_m([0-9]+)/);
          return m ? m[1] : "";
        })
        .filter(Boolean);
      var tbl = one(".skin_tbl", box),
        form = one(".title.bottom form", box);
      var wrap = el("section", "al3-mem");
      wrap.innerHTML =
        '<header class="al3-mem-h"><span class="al-kick">Il registro</span><h2>Lista utenti</h2><p>' +
        ids.length +
        (ids.length === 1 ? " utente" : " utenti") +
        ' in questa pagina</p></header><div class="al3-mem-grid"></div>';
      var grid = one(".al3-mem-grid", wrap);
      box.insertBefore(wrap, tbl);
      if (form) {
        var fb = el("div", "al3-mem-foot");
        fb.appendChild(form);
        wrap.appendChild(fb);
      }
      if (tbl) tbl.classList.add("al3-hide");
      Promise.all([
        P(W.apiUsers(ids)),
        P(W.sheetIndex()).catch(function () {
          return {};
        }),
      ])
        .then(function (r) {
          var users = r[0] || [],
            idx = r[1] || {},
            byId = {};
          (Array.isArray(users)
            ? users
            : Object.keys(users).map(function (k) {
                return users[k];
              })
          ).forEach(function (u) {
            byId[String(u.id)] = u;
          });
          ids.forEach(function (id) {
            var u = byId[id] || {},
              s = idx[id],
              g = tcGroup(u, "Nuovo arrivato");
            var seen = Date.parse(u.lastActivity || u.lastVisit || "");
            var cardE = el("article", "al3-uc");
            cardE.innerHTML =
              '<a class="al3-uc-ava" href="' +
              prof(id) +
              '">' +
              (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : ico("user")) +
              "</a>" +
              '<div class="al3-uc-id"><a class="al3-uc-nick" href="' +
              prof(id) +
              '">' +
              esc(u.nickname || id) +
              "</a>" +
              (g ? '<span class="al3-grp">' + esc(g) + "</span>" : "") +
              "</div>" +
              '<dl class="al3-uc-st"><div><dt>' +
              ico("posts") +
              "Messaggi</dt><dd>" +
              esc(String(u.messages != null ? u.messages : "-")) +
              "</dd></div>" +
              "<div><dt>" +
              ico("cal") +
              "Iscritto</dt><dd>" +
              esc(dateIt(u.registration) || "-") +
              "</dd></div>" +
              "<div><dt>" +
              ico("clock") +
              "Visto</dt><dd>" +
              esc(isNaN(seen) ? "nascosto" : ago(seen)) +
              "</dd></div></dl>" +
              '<div class="al3-uc-ch">' +
              (s && s.ok
                ? '<span class="al3-wait">' + esc(s.title) + "</span>"
                : '<span class="al3-uc-none">' + (s ? "Scheda in revisione" : "Nessun personaggio") + "</span>") +
              "</div>";
            grid.appendChild(cardE);
            if (s && s.ok)
              P(W.getChar(id))
                .then(function (c) {
                  var v = villageOf(c) || NONE,
                    slot = one(".al3-uc-ch", cardE);
                  slot.style.setProperty("--vc", v.c);
                  slot.innerHTML =
                    '<a class="al3-uc-chr" href="' +
                    esc(s.href) +
                    '">' +
                    (c && c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
                    "<span><small>Personaggio</small><b>" +
                    esc((c && c.nome) || s.title) +
                    "</b><em>" +
                    esc([c && c.ruolo, v.name].filter(Boolean).join(" · ")) +
                    "</em></span>" +
                    (v.name ? crest(v) : "") +
                    "</a>";
                })
                .catch(function () {});
          });
        })
        .catch(function () {
          grid.innerHTML = '<p class="al3-note">Impossibile caricare la lista.</p>';
        });
    }
    function profile() {
      if (BID !== "profile") return;
      var pr = one(".profile");
      if (!pr || one(".al3-pf")) return;
      var mid = (location.search.match(/MID=([0-9]+)/) || [])[1] || "";
      var nick = tx(one(".nick", pr)),
        st = tx(one(".u_status dd", pr)).replace(/[*]/g, "").trim();
      var on = /online/i.test(st) && !/offline/i.test(st),
        grp = tx(one(".profile-group dd", pr));
      if (/^(utente|member)/i.test(grp)) grp = "Nuovo arrivato";
      var av = one(".left .avatar img", pr),
        mpA = one(".profile-mp dd a", pr),
        postsA = one("a.member_posts", pr);
      var editA = W.myId && String(W.myId()) === mid ? one('a[href*="CODE=01"]') : null;
      var SKIP = /profile-(title|www|location|interests|credits)/;
      var FI = {
        group: "shield",
        gender: "user",
        lang: "text",
        posts: "posts",
        joined: "cal",
        lastaction: "clock",
        favs: "heart",
        lastforum: "eye",
        search: "scroll",
        mp: "mail",
        email: "mail",
        contacts: "posts",
      };
      function btn(a, ic, t) {
        return a ? '<a class="al3-pf-btn" href="' + esc(a.getAttribute("href")) + '" title="' + t + '">' + ico(ic) + "<span>" + t + "</span></a>" : "";
      }
      function facts(list) {
        var box = el("div", "al3-pf-facts");
        list.forEach(function (dl) {
          if (!dl || !dl.className || SKIP.test(dl.className)) return;
          var dt = one("dt", dl),
            dd = one("dd", dl),
            k = (dl.className.match(/profile-([a-z]+)/) || [])[1];
          if (!dd) return;
          var f = el("div", "al3-pf-fact", ico(FI[k] || "dot") + "<span>" + esc(tx(dt) || "Discussioni") + "</span><b></b>"),
            b = one("b", f);
          while (dd.firstChild) b.appendChild(dd.firstChild);
          if (k === "group" && /^(utente|member)$/i.test(tx(b))) b.textContent = "Nuovo arrivato";
          if (k === "posts") b.textContent = tx(b).replace(/\s*[(][\s\S]*/, "");
          if (!tx(b) && !one("img", b)) b.textContent = "-";
          box.appendChild(f);
        });
        return box;
      }
      function dls(id) {
        var li = one("#" + id, pr);
        return li ? all(":scope > dl", li) : [];
      }
      var t1 = dls("tab1"),
        t2 = dls("tab2"),
        t3 = dls("tab3");
      var main = t1.concat(
        t2.filter(function (d) {
          return /profile-(posts|joined|lastaction)/.test(d.className);
        }),
      );
      var rest = t2.filter(function (d) {
        return main.indexOf(d) < 0;
      });
      var joined = tx(one(".profile-joined dd", pr)).split(",")[0];
      var root = el(
        "section",
        "al3-pf",
        '<header class="al3-pf-hero"><span class="al3-pf-wm" aria-hidden="true">' +
          NONE.kanji +
          '</span><div class="al3-pf-who"><span class="al3-pf-chip">Profilo</span><h1 class="al3-pf-name">' +
          esc(nick) +
          '</h1><p class="al3-pf-sub"><span' +
          (on ? ' class="is-on"' : "") +
          "><i></i>" +
          esc(on ? "Online" : st || "Offline") +
          "</span>" +
          (grp ? "<span><b>" + esc(grp) + "</b></span>" : "") +
          (joined ? "<span>Iscritto dal " + esc(joined) + "</span>" : "") +
          '</p></div><nav class="al3-pf-acts">' +
          btn(mpA, "mail", "Messaggio") +
          btn(postsA, "posts", "Messaggi") +
          btn(editA, "edit", "Modifica") +
          '</nav></header><div class="al3-pf-body"><aside class="al3-pf-side"><figure class="al3-pf-pic">' +
          (av ? '<img src="' + esc(av.getAttribute("src")) + '" alt="">' : "") +
          '</figure><div class="al3-pf-plate"><i>' +
          NONE.kanji +
          "</i><b>" +
          esc(grp || "Viandante") +
          '</b><small>Gruppo</small></div></aside><div class="al3-pf-main"><div class="al3-pf-char is-none"><span><small>Personaggio</small><b>Nessuna scheda approvata</b></span></div><nav class="al3-pf-tabs">' +
          ["Generale", "Statistiche", "Contatti", "Firma", "Tracker"]
            .map(function (t, i) {
              return '<button type="button"' + (i ? "" : ' class="is-on"') + ">" + t + "</button>";
            })
            .join("") +
          "</nav></div></div>",
      );
      var mainEl = one(".al3-pf-main", root),
        panes = [];
      function pane(kid) {
        var p = el("div", "al3-pf-pane" + (panes.length ? "" : " is-on"));
        if (kid) p.appendChild(kid);
        mainEl.appendChild(p);
        panes.push(p);
        return p;
      }
      pane(facts(main));
      pane(facts(rest));
      pane(facts(t3));
      var sig = one("#tab4", pr),
        q = el("div", "al3-pf-sig");
      if (sig) while (sig.firstChild) q.appendChild(sig.firstChild);
      pane(tx(q) || one("img", q) ? q : el("p", "al3-pf-empty", "Nessuna firma."));
      var tw = pane(null),
        tb = one(".al3-pf-tabs button:last-child", root);
      function mvTr() {
        var tr = one("#tab102", pr);
        if (!tr) return false;
        tr.className = "";
        tr.style.display = "block";
        tw.appendChild(tr);
        tb.style.display = "";
        return true;
      }
      if (!mvTr()) {
        tb.style.display = "none";
        try {
          var mo = new MutationObserver(function () {
            if (mvTr()) mo.disconnect();
          });
          mo.observe(pr, { childList: true, subtree: true });
        } catch (e) {}
      }
      all(".al3-pf-tabs button", root).forEach(function (b, i) {
        b.addEventListener("click", function () {
          all(".al3-pf-tabs button", root).forEach(function (x, j) {
            x.classList.toggle("is-on", i === j);
          });
          panes.forEach(function (p, j) {
            p.classList.toggle("is-on", i === j);
          });
        });
      });
      pr.parentNode.insertBefore(root, pr);
      pr.style.display = "none";
      P(W.getChar(mid))
        .then(function (c) {
          var card = one(".al3-pf-char", root);
          if (!c || !c.nome || !c.sheet) {
            if (editA) card.insertAdjacentHTML("beforeend", '<a class="al3-pf-btn" href="/?f=65102407">' + ico("scroll") + "<span>Schedario</span></a>");
            return;
          }
          var v = villageOf(c) || NONE;
          root.style.setProperty("--vc", v.c);
          one(".al3-pf-wm", root).textContent = v.kanji;
          one(".al3-pf-plate", root).innerHTML =
            "<i>" + glyphOf(v) + "</i><b>" + esc(v.name || "Non riconosciuto") + "</b><small>" + esc(v.land || grp) + "</small>";
          var a = el(
            "a",
            "al3-pf-char",
            (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
              "<span><small>Personaggio</small><b>" +
              esc(c.nome) +
              "</b><em>" +
              esc([c.ruolo, v.name].filter(Boolean).join(" \u00b7 ")) +
              "</em></span>" +
              ico("next"),
          );
          a.href = c.sheet.href;
          card.parentNode.replaceChild(a, card);
        })
        .catch(function () {});
    }
    function drawerMax() {
      var side = one(".al-side");
      if (!side) return;
      function fix() {
        var b = all(".al-bar", side);
        if (!b.length) return;
        var host = b[0].parentNode,
          h = "";
        b.forEach(function (bar) {
          var k = bar.classList.contains("al-bar-stamina") ? "stamina" : "chakra",
            v = maxOf(tx(one("b", bar)));
          if (v)
            h += '<div class="al3-maxv al3-maxv-' + k + '">' + ico(k) + "<b>" + v + "</b><span>" + (k === "chakra" ? "Chakra" : "Stamina") + "</span></div>";
          bar.parentNode.removeChild(bar);
        });
        if (h) host.insertAdjacentHTML("afterbegin", '<div class="al3-maxbox"><div class="al3-maxrow">' + h + "</div></div>");
      }
      fix();
      try {
        new MutationObserver(fix).observe(side, { childList: true, subtree: true });
      } catch (e) {}
    }
    function secView() {
      if (BID === "forum") {
        all(".navsub .buttons a.wg-btn").forEach(function (a) {
          a.classList.add("al3-icob");
          if (!a.title) a.title = tx(a);
        });
        var k = one("#keywords"),
          l = k && k.closest(".left");
        if (l) l.style.display = "none";
        all(".navsub.bottom .right select").forEach(function (s) {
          var r = s.closest(".right");
          if (r) r.style.display = "none";
        });
      }
      if (BID === "user" || BID === "msg")
        all("ul.list input").forEach(function (i) {
          if (/^(text|password|email|url|number)(?![\s\S])/.test(i.type)) i.classList.add("al3-in");
        });
      var sq = one("form.wg-fn-trigger input[name=q]");
      if (sq) {
        sq.removeAttribute("onblur");
        sq.removeAttribute("onfocus");
        if (sq.value === "Search") sq.value = "";
        sq.placeholder = "Ricerca";
      }
    }
    function boot() {
      setTimeout(function () {
        [topic, members, profile, drawerMax, secView].forEach(function (fn) {
          W.safe(fn);
        });
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    var C = W.C,
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      svg = W.svg,
      store = W.store,
      isUrl = W.isUrl,
      AMP = W.AMP;
    var decodePage = W.decodePage,
      memberIds = W.memberIds,
      apiUsers = W.apiUsers,
      isHiddenUser = W.isHiddenUser,
      parseWhen = W.parseWhen;
    var PLUGIN_CSS =
      ".wg-fn{position: fixed;z-index: 9;top: 0;right: 0;bottom: 0;left: 0;display: none}.wg-fn.on{display: block}html.wg-fn-open{overflow: hidden}.wg-fn-back{position: absolute;top: 0;right: 0;bottom: 0;left: 0;background: rgba(7, 7, 7,.7);backdrop-filter: blur(4px);animation: wgFade .2s ease-out}@keyframes wgFade{from{opacity: 0}}@keyframes wgPop{from{opacity: 0;transform: translateY(-10px) scale(.98)}}@keyframes wgPulse{50%{opacity: .25}}.wg-fn-box{position: relative;display: flex;text-align: left;flex-direction: column;width: min(760px,calc(100vw - 32px));max-height: calc(86vh - 40px);margin: 11vh auto 0;overflow: hidden;background: var(--panel);border: 1px solid var(--line2);border-radius: 18px;box-shadow: 0 0 0 1px rgba(0,0,0,.5),0 40px 90px rgba(0,0,0,.75);animation: wgPop .22s cubic-bezier(.22,.8,.24,1)}.wg-fn-box::before{content: '';position: absolute;top: 0;left: 0;right: 0;height: 2px;background: linear-gradient(90deg,rgba(var(--acc-rgb),0),var(--gold),rgba(var(--acc-rgb),0))}.wg-fn-head{display: flex;align-items: center;gap: 14px;padding: 18px 22px;color: var(--gold-text);border-bottom: 1px solid var(--line2)}.wg-fn.is-loading .wg-fn-head svg{animation: wgPulse 1s ease-in-out infinite}.wg-fn-head .wg-fn-input{flex: 1 1 auto;min-width: 0;width: auto;height: auto;margin: 0;padding: 0;border: 0;border-radius: 0;outline: none;background: transparent;box-shadow: none;font: 400 19px/1.3 var(--f-text);color: var(--text-strong)}.wg-fn-head .wg-fn-input::placeholder{color: var(--faint)}.wg-fn kbd,.wg-fn-kbd{display: inline-flex;align-items: center;padding: 3px 7px;border-radius: 6px;background: var(--tile);border: 1px solid var(--line3);border-bottom-width: 2px;font: 700 10px/1.2 var(--f-heavy);letter-spacing: .06em;color: var(--muted)}.wg-fn-scopes{display: flex;flex-wrap: wrap;gap: 6px;padding: 12px 22px;border-bottom: 1px solid var(--line)}.wg-fn-scopes button{padding: 7px 12px;border: 1px solid var(--line2);border-radius: 20px;background: transparent;font: 900 9.5px/1 var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--muted);cursor: pointer;transition: background .15s,color .15s,border-color .15s}.wg-fn-scopes button:hover{color: var(--text-strong);border-color: var(--line3)}.wg-fn-scopes button.on{color: var(--on-acc);background: var(--gold);border-color: var(--gold)}.wg-fn-list{display: block;width: auto;flex: 1 1 auto;min-height: 120px;padding: 6px 12px 14px;overflow-y: auto;scrollbar-width: thin}.wg-fn-group h6{margin: 14px 10px 6px;font: 900 9.5px/1 var(--f-heavy);letter-spacing: .2em;text-transform: uppercase;color: var(--gold-text)}.wg-fn-row{width: auto;display: flex;align-items: center;gap: 10px;padding: 8px 10px;border-radius: 12px;cursor: pointer;transition: background .12s}.wg-fn-main{flex: 1 1 auto;display: flex;align-items: center;gap: 14px;min-width: 0;color: inherit;text-decoration: none}.wg-fn-row.sel{background: var(--tile);box-shadow: inset 3px 0 0 var(--acc,var(--gold))}.wg-fn-ico,.wg-fn-ava{flex: 0 0 38px;display: flex;align-items: center;justify-content: center;width: 38px;height: 38px;overflow: hidden;border-radius: 10px;background: var(--panel2);border: 1px solid var(--line2);font: 700 16px var(--f-title);color: var(--acc,var(--muted));transition: background .12s,color .12s,border-color .12s}.wg-fn-row.sel .wg-fn-ico{color: var(--on-acc);background: var(--acc,var(--gold));border-color: var(--acc,var(--gold))}.wg-fn-ava img{display: block;width: 100%;height: 100%;object-fit: cover}.wg-fn-txt{flex: 1 1 auto;display: flex;flex-direction: column;gap: 3px;min-width: 0}.wg-fn-txt b{overflow: hidden;white-space: nowrap;text-overflow: ellipsis;font: 700 14px/1.25 var(--f-text);color: var(--text-strong)}.wg-fn-txt small{overflow: hidden;white-space: nowrap;text-overflow: ellipsis;font: 600 11px/1.3 var(--f-text);color: var(--dim)}.wg-fn-here .wg-fn-txt small{display: -webkit-box;white-space: normal;-webkit-line-clamp: 2;-webkit-box-orient: vertical;font: 14px/1.4 var(--f-quote);color: var(--muted)}.wg-fn mark{padding: 0 1px;border-radius: 3px;background: rgba(var(--acc-rgb),.3);color: inherit}.wg-fn-new{flex: 0 0 auto;display: inline-flex;align-items: center;gap: 5px;padding: 6px 10px;border-radius: 8px;border: 1px solid var(--line2);font: 900 9px/1 var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--muted);opacity: 0;transition: opacity .15s,background .15s,color .15s}.wg-fn-row.sel .wg-fn-new,.wg-fn-row:hover .wg-fn-new{opacity: 1}.wg-fn-new:hover{color: var(--on-acc);background: var(--gold);border-color: var(--gold)}.wg-fn-empty{margin: 34px 0;text-align: center;font: italic 16px var(--f-quote);color: var(--muted)}.wg-fn-foot{display: flex;flex-wrap: wrap;align-items: center;justify-content: space-between;gap: 8px 16px;padding: 11px 22px;background: var(--head);border-top: 1px solid var(--line2);font: 700 10.5px var(--f-text);color: var(--dim)}.wg-fn-foot>span{display: inline-flex;align-items: center;gap: 4px}.wg-fn-foot kbd{margin: 0 2px}.wg-fn-state{margin-right: 8px;font-style: normal}.wg-fn-refresh{padding: 5px 10px;border: 1px solid var(--line2);border-radius: 7px;background: var(--tile);font: 900 9px var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--soft);cursor: pointer}.wg-fn-refresh:hover{color: var(--on-acc);background: var(--gold)}.menuwrap .wg-fn-trigger{position: relative}.menuwrap .wg-fn-trigger input{width: 170px;padding-right: 58px;cursor: pointer}.menuwrap .wg-fn-kbd{position: absolute;top: 50%;right: 20px;transform: translateY(-50%);pointer-events: none}.wg-flash{animation: wgFlash 2.4s ease-out}@keyframes wgFlash{0%,35%{box-shadow: 0 0 0 3px var(--gold),0 0 40px rgba(var(--acc-rgb),.35)}100%{box-shadow: 0 0 0 0 rgba(var(--acc-rgb),0)}}@media screen and (max-width: 768px){.wg-fn-box{max-height: calc(100vh - 90px);margin-top: 12px}.wg-fn-foot>span:first-child{display: none}}.wg-bar-compact .menuwrap .right .wg-nav-label{display: none}.wg-bar-boxed .menuwrap .wg-fn-trigger input{box-sizing: border-box;width: 120px;padding-right: 12px}.wg-bar-boxed .menuwrap .wg-nav a{gap: 5px}.wg-bar-boxed .menuwrap .wg-nav-label{letter-spacing: .02em}.wg-bar-boxed .menuwrap .wg-nav a{padding: 0 5px}.wg-bar-boxed .menuwrap .icon>a{padding: 0 6px}.menuwrap .wg-nav .wg-nav-label{display: none}";
    if (!d.getElementById("wg-plugin-css")) {
      var stl = d.createElement("style");
      stl.id = "wg-plugin-css";
      stl.textContent = PLUGIN_CSS;
      d.head.appendChild(stl);
    }
    var FN = { el: null, idx: null, loading: null, sel: 0, items: [], scope: "all" };
    var FN_SCOPES = [
      ["all", "Tutto"],
      ["section", "Sezioni"],
      ["topic", "Discussioni"],
      ["user", "Personaggi"],
      ["page", "Pagine"],
      ["here", "In questa pagina"],
    ];
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "");
    }
    function slug(str) {
      return fold(str)
        .split(/[^a-z0-9]+/)
        .filter(Boolean)
        .join("-");
    }
    function fetchDoc(url) {
      return fetch(url, { credentials: "same-origin" })
        .then(decodePage)
        .then(function (html) {
          return new DOMParser().parseFromString(html, "text/html");
        });
    }
    function pool(list, n, fn) {
      var i = 0,
        workers = [];
      function next() {
        if (i >= list.length) return Promise.resolve();
        var item = list[i++];
        return Promise.resolve()
          .then(function () {
            return fn(item);
          })
          .catch(function () {})
          .then(next);
      }
      for (var k = 0; k < n; k++) workers.push(next());
      return Promise.all(workers);
    }
    function topicRows(doc, sec) {
      return qa(".big_list > li", doc)
        .map(function (li) {
          var a = qa(".bb a", li).filter(function (x) {
            var h = x.getAttribute("href") || "";
            return /[?&]t=\d+/.test(h) && !/[?&](st|view)=/.test(h);
          })[0];
          if (!a) return null;
          var who = q(".xx a", li);
          return {
            type: "topic",
            title: txt(a),
            href: a.getAttribute("href"),
            sub: sec.title + (who ? " \u00b7 " + txt(who) : ""),
            when: txt(q(".zz .when", li)),
          };
        })
        .filter(Boolean);
    }
    function secRow(li, cat) {
      var a = q(".web a", li);
      if (!a || (C.hiddenSections || []).indexOf(li.id) > -1) return null;
      return {
        type: "section",
        id: li.id,
        title: txt(a),
        href: a.getAttribute("href"),
        sub: cat,
        desc: txt(q(".desc", li)),
        topics: parseInt(txt(q(".yy em", li)).replace(/\D/g, ""), 10) || 0,
        subs: qa(".subs a", li).length,
      };
    }
    function buildIndex() {
      var hit = store("wg-fn3");
      if (hit && hit.sections && hit.t > Date.now() - 36e5) return Promise.resolve(hit);
      var idx = { t: Date.now(), sections: [], topics: [], pages: [] };
      (C.rail || []).forEach(function (r) {
        if (!r.group && r.href && r.href !== "#" && r.href !== "/?act=Search")
          idx.pages.push({ type: "page", title: r.label, href: r.href, sub: "Pagina", icon: r.icon });
      });
      var book = Promise.all(
        [
          ["regolamento", "Regolamento", "book"],
          ["ambientazione", "Ambientazione", "scroll"],
        ].map(function (pg) {
          return fetchDoc("/?pag=" + pg[0])
            .then(function (doc) {
              qa(".wg-ch", doc).forEach(function (ch) {
                idx.pages.push({
                  type: "page",
                  title: txt(q("h2", ch)),
                  href: "/?pag=" + pg[0] + "#" + ch.id,
                  sub: pg[1] + " \u00b7 " + txt(q(".wg-ch-title span", ch)),
                  icon: pg[2],
                  kw: qa("h3, h4, .wg-rules b, .wg-kcard b", ch).map(txt).join(" "),
                });
              });
            })
            .catch(function () {});
        }),
      );
      var secs = fetchDoc("/").then(function (doc) {
        qa(".board .big_list > li[id]", doc).forEach(function (li) {
          var cat = li.closest(".skin_tbl"),
            row = secRow(li, cat ? txt(q(".mtitle", cat)) : "");
          if (row) idx.sections.push(row);
        });
        var main = idx.sections.filter(function (x) {
          return x.topics > 0 || x.subs;
        });
        return pool(main, 4, function (sec) {
          return fetchDoc(sec.href).then(function (doc) {
            var subs = qa(".big_list > li[id]", doc)
              .filter(function (li) {
                return /^f\d+/.test(li.id);
              })
              .map(function (li) {
                return secRow(li, sec.title);
              })
              .filter(Boolean);
            idx.sections = idx.sections.concat(subs);
            idx.topics = idx.topics.concat(topicRows(doc, sec));
            return pool(
              subs.filter(function (x) {
                return x.topics > 0;
              }),
              3,
              function (sub) {
                return fetchDoc(sub.href).then(function (d2) {
                  idx.topics = idx.topics.concat(topicRows(d2, sub));
                });
              },
            );
          });
        });
      });
      return Promise.all([book, secs]).then(function () {
        var seen = {};
        idx.topics = idx.topics.filter(function (x) {
          var k = (x.href.match(/[?&]t=(\d+)/) || [])[1];
          if (!k || seen[k]) return false;
          seen[k] = 1;
          return true;
        });
        store("wg-fn3", idx);
        return idx;
      });
    }
    function roster() {
      var hit = store("wg-roster");
      if (hit && hit.list && hit.t > Date.now() - 18e5) return Promise.resolve(hit.list);
      return memberIds()
        .then(apiUsers)
        .then(function (users) {
          var list = users
            .filter(function (u) {
              return !+u.banned && !isHiddenUser(u.nickname);
            })
            .map(function (u) {
              return {
                type: "user",
                title: u.nickname,
                href: "/?act=Profile" + AMP + "MID=" + u.id,
                sub: tcGroup(u, "Nuovo arrivato"),
                ava: u.avatar || "",
                cls: (u.group && u.group["class"]) || "",
              };
            });
          store("wg-roster", { t: Date.now(), list: list });
          return list;
        });
    }
    function inPage(qq) {
      if (d.body.id !== "topic" || qq.length < 3) return [];
      var out = [];
      qa(".topic li.post").forEach(function (post) {
        var c = q(".color", post);
        if (!c) return;
        var text = (c.innerText || c.textContent).replace(/\s+/g, " ").trim(),
          i = fold(text).indexOf(qq);
        if (i < 0) return;
        out.push({
          type: "here",
          title: txt(q(".al-pc-pic:not(.al-pc-nopic)~.al-pc-name span", post)) || txt(q(".nick", post)) || "Messaggio",
          href: "#",
          snip: (i > 60 ? "\u2026" : "") + text.slice(Math.max(0, i - 60), i + qq.length + 80) + "\u2026",
          post: post,
        });
      });
      return out;
    }
    function score(it, toks) {
      var t = fold(it.title),
        hay = fold((it.sub || "") + " " + (it.desc || "") + " " + (it.kw || "")),
        sc = 0;
      for (var i = 0; i < toks.length; i++) {
        var k = toks[i],
          p = t.indexOf(k);
        if (p === 0) sc += 6;
        else if (p > 0) sc += t.charAt(p - 1) === " " ? 4 : 2;
        else if (hay.indexOf(k) > -1) sc += 1;
        else return 0;
      }
      return sc;
    }
    function mark(text, toks) {
      var f = fold(text),
        out = "",
        i = 0,
        hits = [];
      toks.forEach(function (k) {
        var p = f.indexOf(k);
        if (p > -1) hits.push([p, p + k.length]);
      });
      hits
        .sort(function (a, b) {
          return a[0] - b[0];
        })
        .forEach(function (h) {
          if (h[0] < i) return;
          out += esc(text.slice(i, h[0])) + "<mark>" + esc(text.slice(h[0], h[1])) + "</mark>";
          i = h[1];
        });
      return out + esc(text.slice(i));
    }
    function fnRow(it, i, toks) {
      var sub = it.sub || "",
        extra = "",
        ico,
        acc = "";
      if (it.type === "user")
        ico = '<span class="wg-fn-ava">' + (isUrl(it.ava) ? '<img src="' + esc(it.ava) + '" alt="">' : esc(it.title.charAt(0))) + "</span>";
      else
        ico =
          '<span class="wg-fn-ico">' +
          svg(it.type === "section" ? "shield" : it.type === "topic" ? "scroll" : it.type === "here" ? "chat" : it.icon || "book", 16) +
          "</span>";
      if (it.type === "section") {
        var fid = (it.href.match(/[?&]f=(\d+)/) || [])[1],
          cfg = C.sections && C.sections["f" + fid];
        if (cfg && cfg.acc) acc = ' style="--acc: ' + esc(cfg.acc) + '"';
        if (it.topics) sub += (sub ? " \u00b7 " : "") + it.topics + (it.topics === 1 ? " discussione" : " discussioni");
        if (fid)
          extra =
            '<a class="wg-fn-new" href="/?act=Post' +
            AMP +
            "CODE=00" +
            AMP +
            "f=" +
            fid +
            '" title="Apri una nuova discussione qui">' +
            svg("plus", 12) +
            "<span>Nuova</span></a>";
      }
      if (it.type === "topic" && it.when) sub += " \u00b7 " + it.when;
      return (
        '<div class="wg-fn-row wg-fn-' +
        it.type +
        '" data-i="' +
        i +
        '" role="option"' +
        acc +
        '><a class="wg-fn-main" href="' +
        esc(it.href || "#") +
        '">' +
        ico +
        '<span class="wg-fn-txt"><b class="' +
        esc(it.cls || "") +
        '">' +
        (it.type === "here" ? esc(it.title) : mark(it.title, toks)) +
        "</b>" +
        "<small>" +
        (it.type === "here" ? mark(it.snip, toks) : esc(sub)) +
        "</small></span></a>" +
        extra +
        "</div>"
      );
    }
    function fnRender() {
      if (!FN.el) return;
      var raw = q(".wg-fn-input", FN.el).value.trim(),
        qq = fold(raw),
        toks = qq.split(/\s+/).filter(Boolean);
      var idx = FN.idx || { sections: [], topics: [], pages: [], users: [] },
        groups = [],
        all = FN.scope === "all";
      function add(type, label, items, limit) {
        if (!all && FN.scope !== type) return;
        if (items.length) groups.push([label, items.slice(0, all ? limit : 60)]);
      }
      function find(arr) {
        return arr
          .map(function (it) {
            return [score(it, toks), it];
          })
          .filter(function (x) {
            return x[0];
          })
          .sort(function (a, b) {
            return b[0] - a[0];
          })
          .map(function (x) {
            return x[1];
          });
      }
      if (!toks.length) {
        add(
          "page",
          "Vai a",
          idx.pages
            .filter(function (p) {
              return p.sub === "Pagina";
            })
            .concat(
              all
                ? []
                : idx.pages.filter(function (p) {
                    return p.sub !== "Pagina";
                  }),
            ),
          12,
        );
        if (all || FN.scope === "section") {
          var cats = {},
            order = [];
          idx.sections.forEach(function (x) {
            var c = x.sub || "Sezioni";
            if (!cats[c]) {
              cats[c] = [];
              order.push(c);
            }
            cats[c].push(x);
          });
          order.forEach(function (c) {
            groups.push([c, cats[c]]);
          });
        }
        add(
          "topic",
          "Discussioni recenti",
          idx.topics.slice().sort(function (a, b) {
            return parseWhen(b.when) - parseWhen(a.when);
          }),
          6,
        );
        add("user", "Personaggi", idx.users || [], 0);
      } else {
        add("section", "Sezioni", find(idx.sections), 6);
        add("topic", "Discussioni", find(idx.topics), 8);
        add("user", "Personaggi", find(idx.users || []), 6);
        add("page", "Pagine e regolamento", find(idx.pages), 5);
        if (d.body.id === "topic") add("here", "In questa pagina", inPage(qq), 6);
      }
      FN.items = [];
      var html = groups
        .filter(function (g) {
          return g[1].length;
        })
        .map(function (g) {
          return (
            '<div class="wg-fn-group"><h6>' +
            esc(g[0]) +
            "</h6>" +
            g[1]
              .map(function (it) {
                return fnRow(it, FN.items.push(it) - 1, toks);
              })
              .join("") +
            "</div>"
          );
        })
        .join("");
      if (!html)
        html =
          '<p class="wg-fn-empty">' +
          (FN.loading
            ? "Sto interrogando le stelle\u2026"
            : FN.scope === "here" && qq.length < 3
              ? "Scrivi almeno 3 lettere per cercare nei messaggi di questa pagina."
              : toks.length
                ? "Nessun risultato per \u201c" + esc(raw) + "\u201d."
                : "Niente da mostrare, per ora.") +
          "</p>";
      q(".wg-fn-list", FN.el).innerHTML = html;
      if (FN.sel >= FN.items.length) FN.sel = 0;
      fnHi(false);
    }
    function fnHi(scroll) {
      qa(".wg-fn-row", FN.el).forEach(function (r) {
        var on = +r.getAttribute("data-i") === FN.sel;
        r.classList.toggle("sel", on);
        if (on && scroll) r.scrollIntoView({ block: "nearest" });
      });
    }
    function fnHere(it) {
      fnClose();
      it.post.scrollIntoView({ behavior: "smooth", block: "center" });
      it.post.classList.add("wg-flash");
      setTimeout(function () {
        it.post.classList.remove("wg-flash");
      }, 2400);
    }
    function fnEnter(newTab) {
      var it = FN.items[FN.sel];
      if (!it) return;
      if (it.type === "here") {
        fnHere(it);
        return;
      }
      var a = q('.wg-fn-row[data-i="' + FN.sel + '"] .wg-fn-main', FN.el);
      if (a) a.dispatchEvent(new MouseEvent("click", { bubbles: false, cancelable: true, ctrlKey: !!newTab, metaKey: !!newTab }));
    }
    function fnLoad(force) {
      if (force) {
        store("wg-fn3", {});
        store("wg-roster", {});
        FN.idx = null;
      }
      if (FN.idx || FN.loading) return;
      var st = q(".wg-fn-state", FN.el);
      st.textContent = "Sto interrogando le stelle\u2026";
      FN.el.classList.add("is-loading");
      FN.loading = Promise.all([
        buildIndex(),
        roster().catch(function () {
          return [];
        }),
      ])
        .then(function (r) {
          FN.idx = r[0];
          FN.idx.users = r[1];
          st.textContent = "Indice delle " + new Date(FN.idx.t).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
        })
        .catch(function () {
          st.textContent = "Indice non disponibile";
        })
        .then(function () {
          FN.loading = null;
          FN.el.classList.remove("is-loading");
          fnRender();
        });
    }
    function fnBuild() {
      var el = d.createElement("div"),
        scopes = FN_SCOPES.filter(function (x) {
          return x[0] !== "here" || d.body.id === "topic";
        });
      el.className = "wg-fn";
      el.style.zIndex = "99000";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-label", "Cerca su Crystal Tokyo");
      el.innerHTML =
        '<div class="wg-fn-back"></div><div class="wg-fn-box">' +
        '<div class="wg-fn-head">' +
        svg("search", 18) +
        '<input class="wg-fn-input" type="text" placeholder="Cerca sezioni, discussioni, personaggi\u2026" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>' +
        '<div class="wg-fn-scopes">' +
        scopes
          .map(function (x, i) {
            return '<button type="button" data-scope="' + x[0] + '"' + (i ? "" : ' class="on"') + ">" + x[1] + "</button>";
          })
          .join("") +
        "</div>" +
        '<div class="wg-fn-list" role="listbox"></div>' +
        '<div class="wg-fn-foot"><span><kbd>\u2191</kbd><kbd>\u2193</kbd> scegli <kbd>Invio</kbd> apri <kbd>Tab</kbd> filtro</span>' +
        '<span><i class="wg-fn-state"></i><button type="button" class="wg-fn-refresh">Aggiorna</button></span></div></div>';
      d.body.appendChild(el);
      FN.el = el;
      var inp = q(".wg-fn-input", el),
        list = q(".wg-fn-list", el);
      function setScope(b) {
        FN.scope = b.getAttribute("data-scope");
        qa("[data-scope]", el).forEach(function (x) {
          x.classList.toggle("on", x === b);
        });
        FN.sel = 0;
        fnRender();
      }
      inp.addEventListener("input", function () {
        FN.sel = 0;
        fnRender();
      });
      inp.addEventListener("keydown", function (e) {
        var n = FN.items.length;
        if ((e.key === "ArrowDown" || e.key === "ArrowUp") && n) {
          e.preventDefault();
          FN.sel = (FN.sel + (e.key === "ArrowDown" ? 1 : -1) + n) % n;
          fnHi(true);
        } else if (e.key === "Enter") {
          e.preventDefault();
          fnEnter(e.ctrlKey || e.metaKey);
        } else if (e.key === "Tab") {
          e.preventDefault();
          var bs = qa("[data-scope]", el),
            cur = bs
              .map(function (b) {
                return b.getAttribute("data-scope");
              })
              .indexOf(FN.scope);
          setScope(bs[(cur + (e.shiftKey ? -1 : 1) + bs.length) % bs.length]);
        }
      });
      q(".wg-fn-back", el).addEventListener("click", fnClose);
      q(".wg-fn-refresh", el).addEventListener("click", function () {
        fnLoad(true);
        inp.focus();
      });
      q(".wg-fn-scopes", el).addEventListener("click", function (e) {
        var b = e.target.closest("[data-scope]");
        if (b) {
          setScope(b);
          inp.focus();
        }
      });
      list.addEventListener("click", function (e) {
        var row = e.target.closest("[data-i]"),
          it = row && FN.items[+row.getAttribute("data-i")];
        if (!it) return;
        if (it.type === "here") {
          e.preventDefault();
          fnHere(it);
        } else if (!e.target.closest("a")) {
          FN.sel = +row.getAttribute("data-i");
          fnEnter(e.ctrlKey || e.metaKey);
        }
      });
      list.addEventListener("mousemove", function (e) {
        var row = e.target.closest("[data-i]");
        if (row && +row.getAttribute("data-i") !== FN.sel) {
          FN.sel = +row.getAttribute("data-i");
          fnHi(false);
        }
      });
    }
    function goTo(url) {
      var a = d.createElement("a");
      a.setAttribute("href", url);
      d.body.appendChild(a);
      a.dispatchEvent(new MouseEvent("click", { bubbles: false, cancelable: true }));
    }
    function fnOpen(text) {
      if (W.BASE) {
        goTo(W.BASE + "/#cerca");
        return;
      }
      if (!FN.el) fnBuild();
      var inp = q(".wg-fn-input", FN.el);
      FN.el.classList.add("on");
      d.documentElement.classList.add("wg-fn-open");
      inp.value = text || "";
      FN.sel = 0;
      fnLoad(false);
      fnRender();
      setTimeout(function () {
        inp.focus();
        inp.select();
      }, 40);
    }
    function fnClose() {
      if (!FN.el) return;
      FN.el.classList.remove("on");
      d.documentElement.classList.remove("wg-fn-open");
    }
    function buildFastNav() {
      window.CT_FN = fnOpen;
      d.addEventListener("keydown", function (e) {
        var tag = (e.target && e.target.tagName) || "",
          typing = /input|textarea|select/i.test(tag) || (e.target && e.target.isContentEditable);
        var open = FN.el && FN.el.classList.contains("on");
        if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === "k" || e.key === "K")) {
          e.preventDefault();
          if (open) fnClose();
          else fnOpen();
        } else if (e.key === "/" && !typing && !open) {
          e.preventDefault();
          fnOpen();
        } else if (e.key === "Escape" && open) fnClose();
      });
      qa(".menuwrap form").forEach(function (f) {
        if (f.id === "loginForm" || q("input[type=password]", f)) return;
        var inp = q("input[type=search], input[name=keyword], input[name=q], input[type=text], input:not([type])", f);
        if (!inp || f.getAttribute("data-wg")) return;
        f.setAttribute("data-wg", "1");
        f.classList.add("wg-fn-trigger");
        inp.setAttribute("readonly", "readonly");
        inp.setAttribute("placeholder", "Cerca\u2026");
        inp.insertAdjacentHTML("afterend", '<kbd class="wg-fn-kbd">Ctrl K</kbd>');
        f.addEventListener("submit", function (e) {
          e.preventDefault();
          fnOpen();
        });
        inp.addEventListener("mousedown", function (e) {
          e.preventDefault();
          fnOpen();
        });
        inp.addEventListener("focus", function () {
          inp.blur();
          fnOpen();
        });
      });
      qa('a[href*="act=Search"]')
        .filter(function (a) {
          return (a.getAttribute("href") || "").indexOf("CODE") < 0;
        })
        .forEach(function (a) {
          a.addEventListener("click", function (e) {
            e.preventDefault();
            fnOpen();
          });
        });
      if (location.hash === "#cerca") {
        if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
        fnOpen();
      }
    }
    function buildGuestBar() {
      var f = d.getElementById("loginForm");
      if (!f || f.getAttribute("data-wg")) return;
      f.setAttribute("data-wg", "1");
      f.classList.add("wg-login");
      f.setAttribute("autocomplete", "on");
      var el = f.elements,
        u = el.UserName,
        p = el.PassWord,
        us = el.UserSafe;
      if (u) {
        if (/nick|mail/i.test(u.value)) u.value = "";
        ["onfocus", "onblur"].forEach(function (k) {
          u.removeAttribute(k);
        });
        u.setAttribute("placeholder", "Nome o email");
        u.setAttribute("autocomplete", "username");
        u.setAttribute("aria-label", "Nome o email");
        u.classList.add("wg-li-in");
      }
      if (p) {
        p.removeAttribute("onblur");
        p.style.display = "";
        p.setAttribute("placeholder", "Password");
        p.setAttribute("autocomplete", "current-password");
        p.setAttribute("aria-label", "Password");
        p.classList.add("wg-li-in");
      }
      if (el.PassSafe) el.PassSafe.remove();
      d.addEventListener(
        "submit",
        function (e) {
          if (e.target === f && us && u) us.value = u.value ? 1 : 0;
        },
        true,
      );
      var sub = q("input[type=submit]", f);
      if (sub) {
        sub.value = "Entra";
        sub.classList.add("wg-li-go");
      }
      var reg = q("a em", f);
      if (reg) {
        reg.parentNode.classList.add("wg-login-reg");
        reg.textContent = "Registrati";
      }
      qa(".login_with .btn-social:not(.login-dropdown) > span", f.parentNode).forEach(function (sp) {
        var img = q("img", sp),
          b = sp.parentNode;
        b.setAttribute("title", "Accedi con " + (b.getAttribute("data-service") || ""));
        if (img) sp.innerHTML = img.outerHTML;
      });
      var tg = q(".login_with .login-dropdown", f.parentNode);
      if (tg) {
        tg.setAttribute("title", "Altri modi per accedere");
        tg.innerHTML = svg("down", 12);
      }
      f.insertAdjacentHTML("beforebegin", '<span class="wg-guest-hi"><small>Benvenuto,</small><b>viandante</b></span>');
    }
    if (d.body.classList.contains("guest")) W.safe(buildGuestBar);
    W.safe(buildFastNav);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    if (W.alDone) return;
    W.alDone = true;
    var C = W.C || {},
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      AMP = W.AMP || "&";
    var BID = d.body.id;
    var AL = window.NR,
      VILL = AL.VILL,
      NUKE = AL.NUKE,
      NONE = AL.NONE,
      STATS = AL.STATS,
      fold = AL.fold,
      num = AL.num,
      prof = AL.prof,
      villageOf = AL.villageOf,
      villageByText = AL.villageByText,
      crest = AL.crest,
      ago = AL.ago,
      statVals = AL.statVals,
      radar = AL.radar,
      snum = AL.snum,
      sgn = AL.sgn;
    function store(k, v) {
      try {
        if (arguments.length > 1) localStorage.setItem(k, v);
        else return localStorage.getItem(k);
      } catch (e) {}
      return null;
    }
    function getDoc(url, ttl) {
      var key = "al-doc:" + url,
        now = Date.now(),
        hit = null;
      try {
        hit = JSON.parse(sessionStorage.getItem(key) || "null");
      } catch (e) {}
      if (hit && hit.t > now - (ttl || 9e4)) return Promise.resolve(new DOMParser().parseFromString(hit.h, "text/html"));
      return fetch(url, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          try {
            sessionStorage.setItem(key, JSON.stringify({ t: now, h: html }));
          } catch (e) {}
          return new DOMParser().parseFromString(html, "text/html");
        });
    }
    function rowInfo(li, place) {
      var web = q(".web a", li),
        zz = q(".zz", li);
      if (!web || !zz) return null;
      var whenEl = q(".when", zz),
        when = whenEl ? txt(whenEl) : "";
      if (!when) return null;
      var whoA = q(".who a", zz),
        whereA = q(".where a", zz),
        whenA = q(".when a", zz);
      var isTopic = /(^| )t[0-9]+/.test(li.className);
      var r = {
        title: isTopic ? txt(web) : whereA ? txt(whereA) : "",
        href: isTopic ? (whenA ? whenA.getAttribute("href") : web.getAttribute("href")) : whereA ? whereA.getAttribute("href") : "",
        place: isTopic ? place || "" : txt(web),
        who: whoA ? txt(whoA) : "",
        whoHref: whoA ? whoA.getAttribute("href") : "",
        when: when,
        t: W.parseWhen(when) || 0,
      };
      return r.href ? r : null;
    }
    function feedItem(r) {
      return (
        '<a class="al-fi" href="' +
        esc(r.href) +
        '">' +
        W.avatarBox({ who: r.who || "?", whoHref: r.whoHref || "" }) +
        '<span class="al-fi-txt"><b>' +
        esc(r.title || "Discussione") +
        "</b><small>" +
        (r.place ? esc(r.place) : "") +
        (r.place && r.who ? " · " : "") +
        (r.who ? "di " + esc(r.who) : "") +
        "</small></span><time>" +
        esc(ago(r.t)) +
        "</time></a>"
      );
    }
    function pool(v) {
      var s = String(v || ""),
        m = s.match(/([0-9]+)[^0-9]+([0-9]+)/);
      if (m) return { cur: +m[1], max: +m[2] };
      var n = num(s);
      return isNaN(n) ? null : { cur: n, max: 100 };
    }
    function fact(f) {
      return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>";
    }
    function natura(c) {
      return c.natura
        ? '<p class="al-nat">' +
            c.natura
              .split(/[,;\/]+/)
              .map(function (x) {
                x = x.trim();
                return x ? "<i>" + esc(x) + "</i>" : "";
              })
              .join("") +
            "</p>"
        : "";
    }
    function charName(c) {
      return c.nome || "";
    }
    function drawer() {
      if (d.body.classList.contains("guest") || q("#al-side")) return;
      var me = W.myId();
      if (!me) return;
      var side = d.createElement("aside");
      side.id = "al-side";
      side.className = "al-side";
      side.setAttribute("aria-label", "Portfolio");
      side.innerHTML =
        '<div class="al-side-head"><span>Portfolio</span><button type="button" class="al-side-x" aria-label="Chiudi">&times;</button></div><div class="al-side-body"><p class="al-muted">Caricamento…</p></div>';
      var tab = d.createElement("button");
      tab.type = "button";
      tab.id = "al-side-tab";
      tab.className = "al-side-tab";
      tab.setAttribute("aria-controls", "al-side");
      tab.innerHTML = '<span class="al-tab-k">\u2726</span><span class="al-tab-l">Portfolio</span>';
      d.body.appendChild(side);
      d.body.appendChild(tab);
      function set(open) {
        d.body.classList.toggle("al-side-open", open);
        tab.setAttribute("aria-expanded", String(open));
        store("al-side", open ? "1" : "0");
      }
      set(store("al-side") === "1");
      tab.addEventListener("click", function () {
        set(!d.body.classList.contains("al-side-open"));
      });
      q(".al-side-x", side).addEventListener("click", function () {
        set(false);
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && d.body.classList.contains("al-side-open")) set(false);
      });
      var done = function (c) {
        W.safe(function () {
          fillSide(side, tab, c || {});
        });
      };
      if (window.OLF_PG)
        W.safe(function () {
          window.OLF_PG.portfolio(side, tab);
        });
      else if (W.getChar)
        W.getChar(me).then(done, function () {
          done(null);
        });
      else done(null);
    }
    function fillSide(side, tab, c) {
      var body = q(".al-side-body", side),
        sheet = c.sheet;
      if (!sheet) {
        body.innerHTML =
          '<div class="al-me-pic al-me-empty-pic">' +
          crest(NONE, "al-crest-big") +
          "</div>" +
          '<div class="al-me-empty"><b>Nessun personaggio, ancora</b><p>Il tuo personaggio prende vita con la scheda: ritratto, origine, vocazione e Stelle nel Buio compariranno qui.</p>' +
          '<a class="al-btn al-btn-main" href="/?f=65102409">Crea la scheda</a></div>';
        return;
      }
      var v = villageOf(c) || NONE;
      side.style.setProperty("--vc", v.c);
      tab.style.setProperty("--vc", v.c);
      q(".al-tab-k", tab).textContent = v.kanji;
      var name = charName(c) || sheet.title || "Senza nome";
      var h =
        '<div class="al-me-pic">' +
        (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : '<span class="al-me-ph">' + esc(name.charAt(0)) + "</span>") +
        (v.name ? crest(v) : "") +
        "</div>";
      h += '<div class="al-me-name"><b>' + esc(name) + "</b><small>" + esc([c.alias, c.ruolo].filter(Boolean).join(" · ")) + "</small></div>";
      if (!sheet.ok) h += '<p class="al-me-wait">Scheda in attesa di approvazione</p>';
      var age = c.eta ? (/^[0-9]+$/.test(String(c.eta).trim()) ? String(c.eta).trim() + " anni" : c.eta) : "";
      var facts = [
        ["Origine", c.razza || (window.ctRace && window.ctRace(c) ? window.ctRace(c).n : "")],
        ["Vocazione", v.name || c.villaggio],
        ["Famiglia", c.casata],
        ["Rango", window.incYear ? window.incYear(c) : ""],
        ["Costellazione", c.stilem],
        ["Dimora", c.natale],
        ["Età", age],
      ].filter(function (f) {
        return f[1];
      });
      if (facts.length) h += '<dl class="al-facts">' + facts.map(fact).join("") + "</dl>";
      var st = AL.statTiles(c, true);
      if (st) h += '<div class="al-me-sh">Stelle nel Buio</div>' + st;
      if (c.gadget) h += '<div class="al-me-sh">Talismano</div><p class="al-me-txt">' + esc(c.gadget) + "</p>";
      if (c.scuolam) h += '<div class="al-me-sh">Sfogo</div><p class="al-me-txt">' + esc(c.scuolam) + "</p>";
      if (c.citazione) h += '<blockquote class="al-me-q">' + esc(c.citazione) + "</blockquote>";
      h += '<div class="al-me-btns"><a class="al-btn" href="' + esc(sheet.href) + '">Apri la scheda</a></div>';
      body.innerHTML = h;
    }
    function home() {
      if (BID !== "board") return;
      var board = q("ul.board");
      if (!board) return;
      var summit = q("#al-summit");
      if (summit) {
        var cat = qa(".board > li.skin_tbl").filter(function (c) {
          return /quattro nazioni/.test(fold(txt(q(".mtitle", c))));
        })[0];
        if (cat) {
          cat.classList.add("al-realm");
          var hold = q(".mainbg", cat) || cat;
          hold.appendChild(summit);
        }
      }
      summitFeed();
      fitStage();
      registry();
    }
    var NAT = {};
    function nationRows(fid) {
      if (NAT[fid]) return NAT[fid];
      var v = null;
      VILL.forEach(function (x) {
        if (x.f === fid) v = x;
      });
      return (NAT[fid] = getDoc("/?f=" + fid, 18e4).then(function (doc) {
        var rows = [],
          seen = {};
        qa(".big_list > li", doc).forEach(function (li) {
          var r = rowInfo(li, v ? v.land : "");
          if (r) rows.push(r);
        });
        rows.sort(function (a, b) {
          return b.t - a.t;
        });
        return rows
          .filter(function (r) {
            if (seen[r.title + r.href]) return false;
            seen[r.title + r.href] = 1;
            return true;
          })
          .slice(0, 3);
      }));
    }
    function summitFeed() {
      qa("#al-summit .al-plate").forEach(function (p) {
        ["mouseenter", "focus"].forEach(function (ev) {
          p.addEventListener(ev, function () {
            setTimeout(function () {
              nationFeed(p.getAttribute("data-f"));
            }, 0);
          });
        });
      });
    }
    function nationFeed(fid) {
      var core = q("#al-summit .al-core");
      if (!core || !fid) return;
      var box = q(".al-core-feed", core);
      if (!box) {
        box = d.createElement("div");
        box.className = "al-core-feed";
        core.insertBefore(box, q(".al-core-foot", core));
      }
      box.setAttribute("data-f", fid);
      box.innerHTML = '<div class="al-cf-h">Ultime giocate</div><p class="al-muted">Caricamento…</p>';
      nationRows(fid)
        .then(function (rows) {
          if (box.getAttribute("data-f") !== fid || !box.isConnected) return;
          box.innerHTML =
            '<div class="al-cf-h">Ultime giocate</div>' +
            (rows.length ? rows.map(feedItem).join("") : '<p class="al-muted">Nessuna giocata ancora: la prima pagina di questa storia è tua.</p>');
          W.loadAvatars(box);
        })
        .catch(function () {});
    }
    function fitStage() {
      var st = q("#al-summit .al-stage");
      if (!st) return;
      function fit() {
        if (window.innerWidth <= 860) {
          st.style.zoom = "";
          return;
        }
        var w = st.parentNode.clientWidth;
        st.style.zoom = w && w < 1000 ? (w / 1000).toFixed(3) : "";
      }
      fit();
      window.addEventListener("resize", fit);
    }
    function avaLink(id, nick) {
      var href = prof(id);
      return '<a class="al-on" href="' + href + '" title="' + esc(nick) + '">' + W.avatarBox({ who: nick || "?", whoHref: href }) + "</a>";
    }
    function registry() {
      var st = q("ul.stats");
      if (!st || q("#al-registry")) return;
      var lis = qa(":scope > li", st),
        info = lis[1] || lis[0];
      var sec = d.createElement("section");
      sec.className = "al-registry";
      sec.id = "al-registry";
      sec.innerHTML =
        '<header class="al-sec-head"><span class="al-kick">Registro delle Stelle</span><h2 class="al-h2">Lo stato di Crystal Tokyo</h2></header>' +
        '<div class="al-reg-grid">' +
        '<div class="al-reg-col"></div>' +
        '<div class="al-reg-col"><h3 class="al-box-h">Personaggi per vocazione</h3><div class="al-pop"><p class="al-muted">Censimento in corso…</p></div></div>' +
        '<div class="al-reg-col"><h3 class="al-box-h">Gruppi</h3><div class="al-groups"><p class="al-muted">Caricamento…</p></div></div></div>';
      var old = q("section.wg-stats");
      if (old && old.parentNode) old.parentNode.insertBefore(sec, old);
      else st.parentNode.insertBefore(sec, st);
      W.loadAvatars(sec);
      var go = function () {
        W.safe(function () {
          census(q(".al-pop", sec));
          groups(q(".al-groups", sec));
        });
      };
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(
          function (es) {
            if (es[0].isIntersecting) {
              io.disconnect();
              go();
            }
          },
          { rootMargin: "300px" },
        );
        io.observe(sec);
      } else go();
    }
    function census(box) {
      if (!W.sheetIndex || !W.getChar) {
        box.innerHTML = "";
        return;
      }
      W.sheetIndex()
        .then(function (m) {
          var mids = Object.keys(m || {})
            .filter(function (k) {
              return m[k] && m[k].ok;
            })
            .slice(0, 80);
          return Promise.all(
            mids.map(function (mid) {
              return W.getChar(mid).catch(function () {
                return null;
              });
            }),
          );
        })
        .then(function (chars) {
          var counts = {},
            total = 0;
          chars.forEach(function (c) {
            var v = c && villageOf(c);
            if (!v) return;
            counts[v.k] = (counts[v.k] || 0) + 1;
            total++;
          });
          var list = VILL.slice(0, 5).concat(
            VILL.slice(5)
              .concat([NUKE])
              .filter(function (v) {
                return counts[v.k];
              }),
          );
          var max = Math.max.apply(
            null,
            list
              .map(function (v) {
                return counts[v.k] || 0;
              })
              .concat([1]),
          );
          box.innerHTML =
            list
              .map(function (v) {
                var n = counts[v.k] || 0;
                return (
                  '<div class="al-pop-row" style="--vc:' +
                  v.c +
                  '"><span class="al-pop-k">' +
                  glyphOf(v) +
                  '</span><span class="al-pop-name">' +
                  esc(v.name) +
                  '</span><span class="al-pop-bar"><i style="width:' +
                  ((n / max) * 100).toFixed(0) +
                  '%"></i></span><b>' +
                  n +
                  "</b></div>"
                );
              })
              .join("") +
            '<small class="al-muted al3-stat">' +
            (total ? "<b>" + total + "</b> personaggi con scheda approvata" : "Nessuna scheda approvata, per ora.") +
            "</small>";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Censimento non disponibile.</p>';
        });
    }
    function groups(box) {
      if (!W.memberIds || !W.apiUsers) {
        box.innerHTML = "";
        return;
      }
      W.memberIds()
        .then(function (ids) {
          return W.apiUsers(ids);
        })
        .then(function (users) {
          var map = {},
            order = [];
          (users || []).forEach(function (u) {
            if (+u.banned || (W.isHiddenUser && W.isHiddenUser(u.nickname))) return;
            var g = tcGroup(u, "Nuovi arrivati");
            if (!map[g]) {
              map[g] = { name: g, cls: (u.group && u.group["class"]) || "", users: [] };
              order.push(g);
            }
            map[g].users.push(u);
          });
          if (!order.length) {
            box.innerHTML = '<p class="al-muted">Nessun gruppo da mostrare.</p>';
            return;
          }
          box.innerHTML = order
            .map(function (g) {
              var x = map[g];
              return (
                '<div class="al-group"><div class="al-group-h"><b class="' +
                esc(x.cls) +
                '">' +
                esc(x.name) +
                "</b><span>" +
                x.users.length +
                "</span></div>" +
                '<div class="al-on-list">' +
                x.users
                  .slice(0, 12)
                  .map(function (u) {
                    return avaLink(u.id, u.nickname);
                  })
                  .join("") +
                "</div></div>"
              );
            })
            .join("");
          W.loadAvatars(box);
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Gruppi non disponibili.</p>';
        });
    }
    function partners() {
      if (q("#al-partners") || d.body.classList.contains("guest")) return;
      var list = (C.partners || []).filter(function (p) {
        return p && p.link;
      });
      var cells = list
        .map(function (p) {
          return (
            '<a class="al-pt" href="' +
            esc(p.link) +
            '" target="_blank" rel="noopener" title="' +
            esc(p.nome || "") +
            '">' +
            (p.banner
              ? '<img src="' + esc(p.banner) + '" alt="' + esc(p.nome || "Forum partner") + '" loading="lazy">'
              : "<span>" + esc(p.nome || p.link) + "</span>") +
            "</a>"
          );
        })
        .join("");
      for (var i = list.length; i < 6; i++) cells += '<a class="al-pt al-pt-empty" href="/?f=65102405"><span>Il tuo banner qui</span></a>';
      var sec = d.createElement("section");
      sec.id = "al-partners";
      sec.className = "al-partners";
      sec.innerHTML =
        '<div class="al-pt-head"><span class="al-kick">Alleanze</span><h3>Forum partner</h3><a href="/?f=65102405">Richiedi l’affiliazione</a></div><div class="al-pt-grid">' +
        cells +
        "</div>";
      var cont = q(".container");
      if (cont) cont.appendChild(sec);
      else d.body.appendChild(sec);
    }
    function tint() {
      if (BID !== "topic" && BID !== "forum") return;
      var v = villageByText(txt(q("ul.nav")) + " | " + d.title);
      if (v) {
        d.body.classList.add("al-tinted");
        d.documentElement.style.setProperty("--al-acc", v.c);
      }
      if (BID === "topic") {
        var mt = q(".topic table.mback .mtitle"),
          secs = qa("ul.nav a"),
          sec = secs.length > 1 ? txt(secs[secs.length - 1]) : "";
        if (mt) mt.setAttribute("data-k", v ? v.kanji : "\u2726");
        if (mt && !q(".al-topic-kick", mt))
          mt.insertAdjacentHTML(
            "afterbegin",
            '<div class="al-topic-kick">' + (v ? crest(v, "al-crest-topic") : "") + (sec ? "<span>" + esc(sec) + "</span>" : "") + "</div>",
          );
      } else if (v) {
        var head = q(".wg-sec-head");
        if (head && !q(".al-crest", head)) head.insertAdjacentHTML("afterbegin", crest(v, "al-crest-head"));
      }
    }
    var JUMPS = [
      ["f65102392", "Il Benvenuto", "01"],
      ["f65102406", "L’Archivio Lunare", "02"],
      ["f65102412", "Crystal Tokyo", "03"],
      ["f65123618", "Oltre l’Atmosfera", "04"],
      ["f65123623", "Fuori Orbita", "05"],
      ["al-registry", "Registro delle Stelle", "\u2726"],
    ];
    function rail() {
      if (d.body.classList.contains("guest") || q("#al-rail")) return;
      var nav = d.createElement("nav");
      nav.id = "al-rail";
      nav.className = "al-rail";
      nav.setAttribute("aria-label", "Navigazione rapida");
      var h =
          '<a class="al-rail-btn al-rail-home" href="/" data-tip="Home" aria-label="Home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10 12 4l8 6v10H4zM9 20v-6h6v6"/></svg></a>',
        targets = [];
      if (BID === "board") {
        JUMPS.forEach(function (j) {
          var el = d.getElementById(j[0]);
          if (el && j[0].charAt(0) === "f") el = el.closest("li.skin_tbl");
          if (!el) return;
          targets.push(el);
          h +=
            '<button type="button" class="al-rail-btn al-rail-jump" data-i="' +
            (targets.length - 1) +
            '" data-tip="' +
            esc(j[1]) +
            '"><span>' +
            j[2] +
            "</span></button>";
        });
      }
      h +=
        '<button type="button" class="al-rail-btn al-rail-up" data-tip="Torna su"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button>';
      nav.innerHTML = h;
      d.body.appendChild(nav);
      nav.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest(".al-rail-btn") : null;
        if (!b) return;
        if (b.classList.contains("al-rail-up")) {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        if (b.classList.contains("al-rail-home")) return;
        var t = targets[+b.getAttribute("data-i")];
        if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
      });
      if (targets.length && "IntersectionObserver" in window) {
        var btns = qa(".al-rail-jump", nav);
        var io = new IntersectionObserver(
          function (es) {
            es.forEach(function (en) {
              var i = targets.indexOf(en.target);
              if (i > -1 && en.isIntersecting) {
                btns.forEach(function (x) {
                  x.classList.remove("is-on");
                });
                btns[i].classList.add("is-on");
              }
            });
          },
          { rootMargin: "-45% 0px -50% 0px" },
        );
        targets.forEach(function (t) {
          io.observe(t);
        });
      }
    }
    var CAST = 0;
    function cast() {
      if (q("#al-cast")) return;
      var a = d.createElement("aside");
      a.id = "al-cast";
      a.className = "al-cast";
      a.setAttribute("aria-label", "I personaggi di Crystal Tokyo");
      a.innerHTML =
        '<div class="al-side-head"><span>I personaggi di Crystal Tokyo</span><button type="button" class="al-side-x" aria-label="Chiudi">&times;</button></div><div class="al-cast-body"><p class="al-muted">Caricamento…</p></div>';
      d.body.appendChild(a);
      q(".al-side-x", a).addEventListener("click", function () {
        castToggle(false);
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && d.body.classList.contains("al-cast-open")) castToggle(false);
      });
      if (store("al-cast") === "1") castToggle(true);
    }
    function castToggle(open) {
      if (typeof open !== "boolean") open = !d.body.classList.contains("al-cast-open");
      d.body.classList.toggle("al-cast-open", open);
      store("al-cast", open ? "1" : "0");
      var b = q("#al-rail .al-rail-cast");
      if (b) b.classList.toggle("is-on", open);
      if (open && !CAST) {
        CAST = 1;
        fillCast(q("#al-cast .al-cast-body"));
      }
    }
    function fillCast(box) {
      if (!W.sheetIndex || !W.getChar) {
        box.innerHTML = "";
        return;
      }
      W.sheetIndex()
        .then(function (m) {
          var list = Object.keys(m || {})
            .map(function (k) {
              return m[k];
            })
            .filter(function (x) {
              return x && x.ok;
            });
          return Promise.all(
            list.map(function (x) {
              return W.getChar(x.mid).then(
                function (c) {
                  return { x: x, c: c || {} };
                },
                function () {
                  return { x: x, c: {} };
                },
              );
            }),
          );
        })
        .then(function (rows) {
          if (!rows.length) {
            box.innerHTML = '<p class="al-muted al-cast-empty">Nessuna scheda approvata, per ora.</p>';
            return;
          }
          var nm = function (r) {
            return charName(r.c) || r.x.title || "";
          };
          rows.sort(function (a, b) {
            return nm(a).localeCompare(nm(b));
          });
          var fame = rows.filter(function (r) {
              return r.x.fame;
            }),
            rest = rows.filter(function (r) {
              return !r.x.fame;
            });
          var item = function (r, big) {
            var c = r.c,
              v = villageOf(c) || NONE,
              name = nm(r);
            return (
              '<a class="al-ci' +
              (big ? " al-ci-fame" : "") +
              '" href="' +
              esc(r.x.href) +
              '" style="--vc:' +
              v.c +
              '"><span class="al-ci-pic">' +
              (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(name.charAt(0)) + "</i>") +
              "</span>" +
              '<span class="al-ci-txt"><b>' +
              esc(name) +
              "</b><small>" +
              [v.name, c.ruolo].filter(Boolean).map(esc).join(" · ") +
              "</small>" +
              (c.nick ? "<em>Interpretato da " + esc(c.nick) + "</em>" : "") +
              "</span>" +
              (v.name ? crest(v, "al-crest-sm") : "") +
              "</a>"
            );
          };
          box.innerHTML =
            (fame.length
              ? '<h3 class="al-box-h">Muro della fama</h3><div class="al-cast-fame">' +
                fame
                  .map(function (r) {
                    return item(r, true);
                  })
                  .join("") +
                "</div>"
              : "") +
            '<h3 class="al-box-h">Personaggi attivi <span class="al-cast-n">' +
            rest.length +
            '</span></h3><div class="al-cast-list">' +
            (rest.length
              ? rest
                  .map(function (r) {
                    return item(r);
                  })
                  .join("")
              : '<p class="al-muted">Tutti i personaggi attivi sono nel Muro della fama.</p>') +
            "</div>";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Elenco non disponibile.</p>';
        });
    }
    function userIco() {
      var a = q(".wg-topbar ul.left > li:first-child > a");
      if (!a || q(".al-user-ico", a)) return;
      a.insertAdjacentHTML(
        "afterbegin",
        '<span class="wg-ico al-user-ico"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>',
      );
      a.setAttribute("title", "Il mio account");
    }
    function boot() {
      [userIco, home, tint, partners, rail].forEach(function (fn) {
        W.safe(fn);
      });
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    var C = W.C,
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      svg = W.svg,
      store = W.store,
      isUrl = W.isUrl,
      AMP = W.AMP;
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "");
    }
    function catName(id) {
      var h = id ? q("#" + id + " .mtitle") : null;
      return h ? h.getAttribute("data-ghost") || txt(h) : "";
    }
    function isGame(r) {
      var n = fold(catName(r.cat));
      return (
        !!n &&
        (C.gameCategories || []).some(function (g) {
          return fold(g) === n;
        })
      );
    }
    function tagRows(ol) {
      var me = W.myId ? W.myId() : "",
        fresh = false;
      qa(":scope > li", ol).forEach(function (li) {
        if (li.getAttribute("data-wg")) return;
        li.setAttribute("data-wg", "1");
        fresh = true;
        Array.from(li.childNodes).forEach(function (n) {
          if (n.nodeType === 3 && !n.nodeValue.trim()) n.remove();
        });
        var nick = q(".nickname", li),
          mid = nick ? (nick.className.match(/user(\d+)/) || [])[1] || "" : "";
        li.classList.add("wg-tm");
        if (mid && mid === me) li.classList.add("wg-tm-me");
        li.insertAdjacentHTML(
          "afterbegin",
          '<span class="wg-ava"' +
            (nick ? ' data-user="' + esc(nick.getAttribute("href") || "") + '"' : "") +
            ">" +
            esc((txt(nick) || "?").charAt(0)) +
            "</span>",
        );
      });
      if (fresh && C.avatars && W.loadAvatars) W.loadAvatars(ol);
    }
    function buildHub() {
      var FALO = /[?&]olf=falo(&|$)/.test(location.search);
      var hub = q(".wg-hub");
      if (!hub && FALO && q("div.tag")) {
        hub = d.createElement("div");
        hub.className = "wg-hub";
        d.body.appendChild(hub);
      }
      if (!hub || hub.getAttribute("data-wg")) return;
      hub.setAttribute("data-wg", "1");
      var tabs = FALO ? [["tag", "tag", "Tagboard"]] : [["forum", "chat", "Ultimi messaggi"]],
        cur = store("wg-hub");
      if (
        !tabs.some(function (t) {
          return t[0] === cur;
        })
      )
        cur = "tag";
      hub.innerHTML =
        '<div class="wg-hub-tabs" role="tablist">' +
        tabs
          .map(function (t) {
            return '<button type="button" role="tab" data-hub="' + t[0] + '">' + svg(t[1], 13) + "<span>" + t[2] + "</span></button>";
          })
          .join("") +
        "</div>" +
        tabs
          .map(function (t) {
            return (
              '<div class="wg-hub-pane" data-pane="' +
              t[0] +
              '">' +
              (t[0] === "tag" ? '<p class="wg-recent-empty">La tagboard non &egrave; attiva.</p>' : '<div class="wg-recent-list"></div>') +
              "</div>"
            );
          })
          .join("");
      function show(k) {
        cur = k;
        store("wg-hub", k);
        qa("[data-hub]", hub).forEach(function (b) {
          var on = b.getAttribute("data-hub") === k;
          b.classList.toggle("on", on);
          b.setAttribute("aria-selected", String(on));
        });
        qa(".wg-hub-pane", hub).forEach(function (p) {
          p.classList.toggle("on", p.getAttribute("data-pane") === k);
        });
      }
      hub.addEventListener("click", function (e) {
        var b = e.target.closest("[data-hub]");
        if (b) show(b.getAttribute("data-hub"));
      });
      var tb = FALO ? q(".container > div.tag") || q("div.tag") : null;
      show(FALO ? "tag" : "forum");
      if (tb) {
        var pane = q('[data-pane="tag"]', hub);
        pane.innerHTML = "";
        pane.classList.add("is-tag");
        pane.appendChild(tb);
        var ta = q("textarea", tb);
        if (ta) ta.setAttribute("placeholder", "Scrivi un messaggio\u2026");
        var ol = q("#tagObject", tb);
        if (ol) {
          tagRows(ol);
          new MutationObserver(function () {
            tagRows(ol);
          }).observe(ol, { childList: true });
        }
      }
      (W.after = W.after || []).push(function () {
        var rl = q('[data-pane="forum"] .wg-recent-list', hub);
        if (rl) W.renderRecent(rl, null, 8);
      });
    }
    function markGameCats() {
      qa(".board > li.skin_tbl").forEach(function (c) {
        var n = fold(txt(q(".mtitle", c)));
        if (
          n &&
          (C.gameCategories || []).some(function (g) {
            return fold(g) === n;
          })
        )
          c.classList.add("wg-cat-game");
      });
    }
    if (d.body.id === "board") W.safe(markGameCats);
    if (d.body.id === "board" || /[?&]olf=falo(&|$)/.test(location.search)) W.safe(buildHub);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    if (W.al3HomeDone || document.body.id !== "board") return;
    W.al3HomeDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AMP = W.AMP || "&";
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var AL = window.NR,
      VILL = AL.VILL,
      fold = AL.fold,
      villageOf = AL.villageOf,
      ago = AL.ago,
      prof = AL.prof;
    function chars() {
      return P(W.sheetIndex()).then(function (idx) {
        var ents = Object.keys(idx || {})
          .map(function (k) {
            return idx[k];
          })
          .filter(function (e) {
            return e && e.ok;
          });
        return Promise.all(
          ents.map(function (e) {
            return P(W.getChar(e.mid))
              .then(function (c) {
                return { e: e, c: c };
              })
              .catch(function () {
                return { e: e, c: null };
              });
          }),
        );
      });
    }
    function summit() {
      var sm = one(".al-summit");
      if (!sm || sm.classList.contains("al3-sm")) return;
      sm.classList.add("al3-sm");
      var core = one(".al-core", sm),
        stage = one(".al-stage", sm),
        S = C.sections || {},
        st = {};
      all(".al-plate", sm).forEach(function (a) {
        var m = (a.getAttribute("href") || "").match(/f=([0-9]+)/),
          fid = m ? m[1] : "",
          img = (S["f" + fid] || {}).img || "";
        var row = d.getElementById("f" + fid),
          when = row ? tx(one(".zz .when", row)) : "";
        st[fid] = { n: 0, g: row ? parseInt(tx(one(".topics em", row)), 10) || 0 : 0, t: when ? W.parseWhen(when) || 0 : 0, a: a };
        if (img) a.insertAdjacentHTML("afterbegin", '<span class="al3-pl-img" style="--pimg:url(' + esc(img) + ')"></span>');
        a.insertAdjacentHTML("beforeend", '<span class="al3-pl-st"><i data-k="n">0</i> personaggi · <i>' + st[fid].g + "</i> discussioni</span>");
        a.addEventListener("mouseenter", function () {
          if (core && img) {
            core.style.setProperty("--cimg", "url(" + img + ")");
            core.classList.add("al3-core-img");
          }
        });
      });
      if (stage && core)
        stage.addEventListener("mouseleave", function () {
          core.classList.remove("al3-core-img");
        });
      var tot = d.createElement("div");
      tot.className = "al3-sm-tot";
      sm.appendChild(tot);
      chars()
        .then(function (list) {
          list.forEach(function (x) {
            var v = villageOf(x.c);
            if (v && st[v.f]) st[v.f].n++;
          });
          var n = 0,
            g = 0,
            last = 0;
          Object.keys(st).forEach(function (k) {
            var s = st[k],
              i = one("[data-k=n]", s.a);
            if (i) i.textContent = s.n;
            n += s.n;
            g += s.g;
            last = Math.max(last, s.t);
          });
          tot.innerHTML =
            "<div><b>" +
            n +
            "</b><span>Personaggi delle Quattro Nazioni</span></div><div><b>" +
            g +
            "</b><span>Discussioni aperte</span></div><div><b>" +
            (last ? ago(last) : "-") +
            "</b><span>Ultima attività</span></div>";
        })
        .catch(function () {});
    }
    function alRecent() {
      return new Promise(function (res) {
        var n = 0;
        (function k() {
          if (Array.isArray(W.recent)) return res(W.recent);
          if (++n > 25) return res([]);
          setTimeout(k, 200);
        })();
      });
    }
    function registry() {
      var col = one(".al-registry .al-reg-col");
      if (!col || col.classList.contains("al3-rc")) return;
      col.classList.add("al3-rc");
      col.innerHTML =
        '<div class="al-day al3-hide"></div><h3 class="al-box-h">Visti di recente</h3><div class="al3-seen"><p class="al-muted">Caricamento…</p></div><p class="al3-seen-c"></p><div class="al3-newest"></div>';
      var box = one(".al3-seen", col),
        cnt = one(".al3-seen-c", col),
        nw = one(".al3-newest", col);
      Promise.all([
        P(W.memberIds()).then(function (ids) {
          return P(W.apiUsers(ids));
        }),
        P(W.active24()).catch(function () {
          return {};
        }),
        alRecent(),
      ])
        .then(function (r) {
          var users = Array.isArray(r[0]) ? r[0] : [],
            act = r[1] || {},
            on = {},
            seen = {},
            now = Date.now(),
            list = [],
            me = String(W.myId() || "");
          (act.list || []).forEach(function (u) {
            on[String(u.id)] = 1;
          });
          (r[2] || []).forEach(function (x) {
            var m = String(x.whoHref || "").match(/MID=([0-9]+)/);
            if (m && x.t > (seen[m[1]] || 0)) seen[m[1]] = x.t;
          });
          users.forEach(function (u) {
            var id = String(u.id),
              t = Date.parse(u.lastActivity || u.lastVisit || "");
            if (isNaN(t)) t = on[id] ? now : 0;
            if (id === me) t = now;
            if (seen[id] > t) t = seen[id];
            if (t && now - t <= 2592e6 && !(W.isHiddenUser && W.isHiddenUser(u.nickname))) list.push({ u: u, t: t });
          });
          list.sort(function (a, b) {
            return b.t - a.t;
          });
          box.innerHTML = list.length
            ? list
                .map(function (x) {
                  var u = x.u;
                  return (
                    '<a class="al3-seen-u" href="' +
                    prof(u.id) +
                    '" title="' +
                    esc(u.nickname) +
                    '"><span class="al3-seen-av">' +
                    (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : "") +
                    "</span><b>" +
                    esc(u.nickname) +
                    "</b><small>" +
                    (now - x.t < 864e5 ? "oggi" : ago(x.t)) +
                    "</small></a>"
                  );
                })
                .join("")
            : '<p class="al-muted">Nessuno negli ultimi 30 giorni.</p>';
          cnt.innerHTML = "<b>" + list.length + "</b>" + (list.length === 1 ? " persona" : " persone") + " negli ultimi 30 giorni";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Non disponibile.</p>';
        });
      chars()
        .then(function (list) {
          var best = null;
          list.forEach(function (x) {
            var n = x.e && x.e.n != null ? x.e.n : 1e9;
            if (!best || n < best.n) best = { n: n, x: x };
          });
          return best ? best.x : null;
        })
        .then(function (x) {
          if (!x || !x.c) return;
          var c = x.c,
            v = villageOf(c) || { c: "var(--gold)", name: "", kanji: "\u2726" };
          nw.style.setProperty("--vc", v.c);
          nw.innerHTML =
            '<span class="al3-nw-k"><svg class="al3-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.1 1.2 6-5.4-3.1-5.4 3.1 1.2-6L3.3 9.3l6.1-.7z"/></svg>Ultimo personaggio</span>' +
            '<a class="al3-nw" href="' +
            esc(x.e.href) +
            '"><span class="al3-nw-pic">' +
            (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
            '<span class="al-crest" style="--vc:' +
            v.c +
            '"><i>' +
            glyphOf(v) +
            "</i></span></span>" +
            '<span class="al3-nw-id"><b>' +
            esc(c.nome || x.e.title) +
            "</b><em>" +
            esc([c.ruolo, v.name].filter(Boolean).join(" · ")) +
            "</em><small>Interpretato da " +
            esc(c.nick || "") +
            "</small></span></a>";
        })
        .catch(function () {});
    }
    function boot() {
      setTimeout(function () {
        [summit, registry].forEach(function (fn) {
          W.safe(fn);
        });
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
/* ===== OLTRE LA FOSCHIA - TOCCA A TE: turni nelle giocate ===== */
(function () {
  function run(W) {
    if (W.alTurnsDone) return;
    W.alTurnsDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      BID = d.body.id,
      AL = window.NR || {};
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(t, c, h) {
      var e = d.createElement(t);
      if (c) e.className = c;
      if (h != null) e.innerHTML = h;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    function ago(t) {
      return t && AL.ago ? AL.ago(t) : "";
    }
    var ME = String((W.myId && W.myId()) || "");
    if (!ME) return;
    var TURNS = (C.turnSections || []).map(String),
      WIN = 12,
      KEEP = 30,
      MAXT = 60,
      TTL = 6e5,
      KEY = "al-turns1:" + ME,
      SKIP = (C.turnSkip || []).map(String);
    var ICO =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12M6 21h12M7 3c0 5 10 6 10 9s-10 4-10 9M17 3c0 5-10 6-10 9s10 4 10 9"/></svg>';
    function isGame(f) {
      return TURNS.indexOf(String(f)) > -1;
    }
    function param(h, k) {
      var m = String(h || "").match(new RegExp("[?&;]" + k + "=([0-9]+)"));
      return m ? m[1] : "";
    }
    function when(s) {
      return W.parseWhen(String(s || "").replace(/^\s*inviato il\s*/i, "")) || 0;
    }
    function load() {
      var o = null;
      try {
        o = JSON.parse(localStorage.getItem(KEY) || "null");
      } catch (e) {}
      return o && o.x ? o : { t: 0, x: {} };
    }
    function save(o) {
      try {
        Object.keys(o.x)
          .sort(function (a, b) {
            return (o.x[b].lt || 0) - (o.x[a].lt || 0);
          })
          .slice(MAXT)
          .forEach(function (k) {
            delete o.x[k];
          });
        localStorage.setItem(KEY, JSON.stringify(o));
      } catch (e) {}
    }
    function merge(a, b) {
      var by = {};
      (a || []).concat(b || []).forEach(function (x) {
        if (x && x[2]) by[x[2]] = x;
      });
      return Object.keys(by)
        .map(function (k) {
          return by[k];
        })
        .sort(function (x, y) {
          return +x[2] - +y[2];
        });
    }
    /* Il turno: tra chi ha scritto negli ultimi messaggi, tocca a chi aspetta da più tempo. */
    function turnOf(seq) {
      var w = seq
          .filter(function (x) {
            return SKIP.indexOf(String(x[0])) < 0;
          })
          .slice(-WIN),
        last = {};
      w.forEach(function (x, i) {
        last[x[0]] = i;
      });
      var order = Object.keys(last).sort(function (a, b) {
        return last[a] - last[b];
      });
      return { order: order, next: order.length > 1 ? order[0] : "", lw: w.length ? w[w.length - 1][0] : "", solo: order.length < 2 };
    }
    function state(x) {
      var seq = (x.p || []).slice(),
        lp = seq[seq.length - 1],
        t;
      if (!seq.length) {
        t = { order: x.lw ? [x.lw] : [], next: x.lw && x.lw !== ME ? ME : "", lw: x.lw, solo: false, exact: false };
      } else {
        var extra = x.n != null && x.pc != null ? x.n - x.pc : (x.lt || 0) > lp[1] ? 2 : 0;
        if (extra > 0 && x.lw) seq.push([x.lw, x.lt, ""]);
        t = turnOf(seq);
        t.exact = extra < 2;
      }
      t.lt = Math.max(x.lt || 0, lp ? lp[1] : 0);
      t.mine = !!t.next && t.next === ME;
      return t;
    }
    function shown(x) {
      return x.me && isGame(x.f) && (!x.hide || (x.lt || 0) > x.hide);
    }
    function nameOf(mid) {
      var h = W.store("olf-char1:" + mid),
        c = h && h.c;
      return c ? c.nome || c.nick || "" : "";
    }
    /* ----- dentro la discussione ----- */
    function topicPage() {
      var tp = one(".topic"),
        tid = param(location.search, "t");
      if (!tp || !tid) return;
      var navs = all(".nav a"),
        fid = "";
      navs.forEach(function (a) {
        var f = param(a.getAttribute("href"), "f");
        if (f) fid = f;
      });
      if (!isGame(fid)) return;
      var posts = all("li.post", tp)
        .map(function (li) {
          var m = li.className.match(/box_m([0-9]+)/),
            pid = (li.id || "").replace(/\D/g, ""),
            w = one(".when", li) || one(".al3-pbar-l", li);
          return m && pid ? [m[1], when(tx(w)), pid] : null;
        })
        .filter(Boolean);
      if (!posts.length) return;
      var cur = +(param(location.search, "st") || 0),
        max = cur;
      all('a[href*="st="]').forEach(function (a) {
        var h = a.getAttribute("href") || "";
        if (param(h, "t") !== tid) return;
        var s = +param(h, "st");
        if (s > max) max = s;
      });
      var isLast = max <= cur;
      var o = load(),
        x = o.x[tid] || {},
        seq = merge(x.p, posts);
      if (
        x.me ||
        seq.some(function (q) {
          return q[0] === ME;
        })
      ) {
        var sn = tx(navs[navs.length - 1]),
          ti = d.title;
        if (sn && ti.slice(-(sn.length + 3)) === " - " + sn) ti = ti.slice(0, -(sn.length + 3));
        x.me = 1;
        x.ti = ti;
        x.f = fid;
        x.sn = sn;
        x.p = seq.slice(-KEEP);
        if (isLast) {
          var lp = seq[seq.length - 1];
          x.lw = lp[0];
          x.lt = lp[1];
          x.n = cur + posts.length - 1;
          x.pc = x.n;
        }
        o.x[tid] = x;
        save(o);
      }
      if (!isLast) return;
      var t = turnOf(seq);
      if (t.solo) return;
      bar(tp, t);
      qr(t);
    }
    function who(mid) {
      return P(W.getChar(mid))
        .then(function (c) {
          c = c || {};
          return { name: c.nome || c.nick || "", pic: c.nome ? c.ritratto : c.ava };
        })
        .catch(function () {
          return { name: "", pic: "" };
        });
    }
    function bar(tp, t) {
      if (one(".al-tt-bar", tp)) return;
      var mine = t.next === ME,
        box = el("section", "al-tt-bar" + (mine ? " is-me" : ""));
      box.innerHTML =
        '<span class="al-tt-k">' +
        ICO +
        'Turno</span><p class="al-tt-now">' +
        (mine ? '<b>Tocca a te!</b><a class="al-tt-go" href="#newReply">Rispondi</a>' : 'Tocca a <b data-mid="' + esc(t.next) + '">…</b>') +
        '</p><ol class="al-tt-ord" aria-label="Ordine dei turni"></ol>';
      var ol = one(".al-tt-ord", box);
      t.order.forEach(function (mid, i) {
        var li = el("li", i === 0 ? "is-next" : "", "<i>" + (i + 1) + "</i><span>…</span>");
        ol.appendChild(li);
        who(mid).then(function (w) {
          one("span", li).textContent = w.name || "?";
          if (w.pic) one("i", li).innerHTML = '<img src="' + esc(w.pic) + '" alt="">';
        });
      });
      if (!mine)
        who(t.next).then(function (w) {
          var b = one("b[data-mid]", box);
          if (b) b.textContent = w.name || "?";
        });
      var list = one("ol.List", tp);
      if (list && list.parentNode) list.parentNode.insertBefore(box, list);
      else tp.insertBefore(box, tp.firstChild);
      var go = one(".al-tt-go", box);
      if (go)
        go.addEventListener("click", function (e) {
          var f = d.getElementById("newReply");
          if (!f) return;
          e.preventDefault();
          f.scrollIntoView({ behavior: "smooth", block: "start" });
          var ta = one("textarea", f);
          if (ta)
            setTimeout(function () {
              ta.focus();
            }, 400);
        });
    }
    function qr(t) {
      var f = d.getElementById("newReply"),
        h = f && one(".mtitle", f);
      if (!h || one(".al-tt-qr", h)) return;
      var mine = t.next === ME,
        s = el("span", "al-tt-qr" + (mine ? " is-me" : ""), mine ? "È il tuo turno" : "Tocca a <b>…</b>");
      h.appendChild(s);
      if (!mine)
        who(t.next).then(function (w) {
          one("b", s).textContent = w.name || "?";
        });
    }
    /* ----- elenchi delle sezioni (anche quelli scaricati) ----- */
    function rows(doc, o, fid, sn) {
      var ch = false;
      all(".big_list > li", doc).forEach(function (li) {
        var t = (li.className.match(/\bt(\d+)\b/) || [])[1];
        if (!t) return;
        var st = (li.className.match(/\bm(\d+)\b/) || [])[1],
          x = o.x[t],
          wa = one(".zz .who a", li) || one('.zz a[class*="user"]', li),
          lw = wa ? (wa.className.match(/user(\d+)/) || [])[1] || param(wa.getAttribute("href"), "MID") : "",
          lt = when(tx(one(".zz .when", li))),
          n = +(tx(one(".replies", li)).replace(/\D/g, "") || 0);
        if (!x) {
          if (st !== ME && lw !== ME) return;
          x = o.x[t] = { me: 1, p: [] };
          ch = true;
        }
        x.ti = tx(one(".web a", li)) || x.ti;
        x.f = fid;
        if (sn) x.sn = sn;
        if (x.n == null || n > x.n || lt > (x.lt || 0)) {
          if (n !== x.n || lw !== x.lw) ch = true;
          x.n = n;
          if (lw) x.lw = lw;
          if (lt) x.lt = lt;
        }
      });
      return ch;
    }
    function forumPage() {
      var fid = param(location.search, "f");
      if (!isGame(fid)) return;
      var o = load();
      if (rows(d, o, fid, d.title.split(" - ")[0])) save(o);
    }
    function homePage() {
      var o = load(),
        ch = false;
      (W.recent || []).forEach(function (r) {
        var t = param(r.href, "t"),
          f = param(r.secHref, "f"),
          lw = param(r.whoHref, "MID"),
          lt = when(r.when),
          x = o.x[t];
        if (!t || !isGame(f)) return;
        if (!x) {
          if (lw !== ME) return;
          x = o.x[t] = { me: 1, p: [], ti: r.topic, f: f, sn: r.sec };
          ch = true;
        }
        if (lt > (x.lt || 0)) {
          x.lt = lt;
          x.lw = lw;
          ch = true;
        }
      });
      if (ch) save(o);
    }
    var busy = false;
    function refresh(force) {
      var o = load();
      if (busy || (!force && o.t > Date.now() - TTL) || (force && o.t > Date.now() - 6e4)) return P(false);
      busy = true;
      var fids = [];
      Object.keys(o.x).forEach(function (k) {
        var x = o.x[k];
        if (shown(x) && (!x.lt || x.lt > Date.now() - 2592e6) && fids.indexOf(x.f) < 0) fids.push(x.f);
      });
      return Promise.all(
        fids.slice(0, 4).map(function (f) {
          return fetch("/?f=" + f, { credentials: "same-origin" })
            .then(W.decodePage)
            .then(function (html) {
              var doc = new DOMParser().parseFromString(html, "text/html");
              rows(doc, o, f, doc.title.split(" - ")[0]);
            })
            .catch(function () {});
        }),
      ).then(function () {
        o.t = Date.now();
        save(o);
        busy = false;
        return true;
      });
    }
    /* ----- pulsante e pannello nella barra in alto ----- */
    var btn = null,
      pop = null;
    function counts() {
      var o = load(),
        n = 0;
      Object.keys(o.x).forEach(function (k) {
        var x = o.x[k];
        if (shown(x) && state(x).mine) n++;
      });
      return n;
    }
    function badge() {
      if (!btn) return;
      var n = counts(),
        em = one("em", btn);
      if (!n) {
        if (em) em.parentNode.removeChild(em);
        btn.classList.remove("is-on");
        return;
      }
      if (!em) {
        em = d.createElement("em");
        btn.appendChild(em);
      }
      em.textContent = n;
      btn.classList.add("is-on");
    }
    function topbar() {
      var labels = all(".wg-topbar a.wg-navlink"),
        ref = null;
      labels.forEach(function (a) {
        if (/notifich/i.test(tx(one(".wg-nav-label", a))) && !ref) ref = a.closest("li") || a;
      });
      if (!ref || one(".al-tt-btn")) return;
      var li = d.createElement(ref.tagName === "LI" ? "li" : "span");
      li.className = (ref.tagName === "LI" ? "menu " : "") + "al-tt-li";
      li.innerHTML =
        '<a class="wg-navlink al-tt-btn" href="#" title="Tocca a te" aria-label="Tocca a te" aria-haspopup="true" aria-expanded="false"><span class="wg-ico">' +
        ICO +
        '</span><span class="wg-nav-label">Tocca a te</span></a>';
      ref.parentNode.insertBefore(li, ref);
      btn = one("a", li);
      badge();
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      });
      d.addEventListener("click", function (e) {
        if (pop && !pop.hidden && !pop.contains(e.target) && !btn.contains(e.target)) close();
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && pop && !pop.hidden) close();
      });
    }
    function place() {
      var r = btn.getBoundingClientRect();
      pop.style.top = Math.round(r.bottom + 8) + "px";
      pop.style.right = Math.max(8, Math.round(window.innerWidth - r.right - 60)) + "px";
    }
    function close() {
      if (!pop) return;
      pop.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }
    function toggle() {
      if (pop && !pop.hidden) return close();
      if (!pop) {
        pop = el("div", "al-tt-pop");
        pop.setAttribute("role", "dialog");
        pop.setAttribute("aria-label", "Tocca a te");
        d.body.appendChild(pop);
        pop.addEventListener("click", onPop);
      }
      pop.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      place();
      render(false);
      refresh(false).then(function (ch) {
        if (ch && !pop.hidden) render(false);
        badge();
      });
    }
    function onPop(e) {
      var x = e.target.closest("[data-hide]"),
        r = e.target.closest(".al-tt-rf");
      if (x) {
        e.preventDefault();
        var o = load(),
          k = x.getAttribute("data-hide");
        if (o.x[k]) {
          o.x[k].hide = o.x[k].lt || Date.now();
          save(o);
        }
        render(false);
        badge();
      }
      if (r) {
        e.preventDefault();
        render(true);
        refresh(true).then(function () {
          render(false);
          badge();
        });
      }
    }
    function render(loading) {
      var o = load(),
        items = Object.keys(o.x)
          .filter(function (k) {
            return shown(o.x[k]);
          })
          .map(function (k) {
            return { k: k, x: o.x[k], s: state(o.x[k]) };
          })
          .sort(function (a, b) {
            return b.s.mine - a.s.mine || (b.s.lt || 0) - (a.s.lt || 0);
          }),
        need = [];
      function item(it) {
        var x = it.x,
          s = it.s,
          label;
        if (s.mine) label = s.exact ? "Tocca a te" : "Forse tocca a te";
        else if (s.next) {
          label = 'Tocca a <span data-mid="' + esc(s.next) + '">' + esc(nameOf(s.next) || "…") + "</span>";
          if (!nameOf(s.next)) need.push(s.next);
        } else label = "In attesa";
        return (
          '<div class="al-tt-row"><a class="al-tt-it' +
          (s.mine ? " is-me" : "") +
          '" href="/?t=' +
          esc(it.k) +
          '#newpost"><span class="al-tt-txt"><b>' +
          esc(x.ti || "Giocata") +
          "</b><small>" +
          esc([x.sn, s.lt ? ago(s.lt) : ""].filter(Boolean).join(" · ")) +
          '</small></span><em class="al-tt-st">' +
          label +
          '</em></a><button type="button" class="al-tt-x" data-hide="' +
          esc(it.k) +
          '" title="Togli dalla lista finché qualcuno non risponde" aria-label="Togli dalla lista">×</button></div>'
        );
      }
      var mine = items.filter(function (i) {
          return i.s.mine;
        }),
        wait = items.filter(function (i) {
          return !i.s.mine;
        });
      var h =
        '<header class="al-tt-head"><h3>Tocca a te</h3><small>' +
        (loading ? "Aggiorno…" : o.t ? "Aggiornato " + ago(o.t) : "") +
        '</small><button type="button" class="al-tt-rf">Aggiorna</button></header>';
      if (!items.length) h += '<p class="al-tt-empty">Nessuna giocata per ora. Le discussioni di gioco in cui scrivi compaiono qui da sole.</p>';
      else {
        if (mine.length) h += '<p class="al-tt-grp">Tocca a te</p>' + mine.map(item).join("");
        if (wait.length) h += '<p class="al-tt-grp">In attesa</p>' + wait.map(item).join("");
      }
      h += '<p class="al-tt-note">Il turno segue l\'ordine di chi scrive: tocca a chi aspetta da più tempo.</p>';
      pop.innerHTML = h;
      if (need.length)
        P(
          W.apiUsers(
            need.filter(function (v, i, a) {
              return a.indexOf(v) === i;
            }),
          ),
        )
          .then(function (us) {
            (us || []).forEach(function (u) {
              all('[data-mid="' + u.id + '"]', pop).forEach(function (s) {
                s.textContent = u.nickname;
              });
            });
          })
          .catch(function () {});
    }
    function boot() {
      setTimeout(function () {
        if (BID === "topic") W.safe(topicPage);
        if (BID === "forum") W.safe(forumPage);
        if (BID === "board") W.safe(homePage);
        W.safe(topbar);
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function (C) {
  "use strict";
  if (!C) return;
  var d = document;
  var ICONS = {
    home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
    book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5",
    map: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",
    users: "M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 20v-2a4 4 0 0 0-3-3.9M16 2.1a4 4 0 0 1 0 7.8",
    scroll: "M8 3h11v14a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1h11v1a3 3 0 0 0 3 3M8 3a3 3 0 0 0-3 3v10M11 8h5M11 12h5",
    chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z",
    clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
    crown: "M3 18h18M4 16 3 7l5 4 4-6 4 6 5-4-1 9z",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    star: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z",
    rss: "M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16M5 19h.01",
    help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
    lock: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",
    pin: "M9 4h6l-1 6 3 3H7l3-3zM12 13v8",
    flame: "M12 21c-4 0-7-3-7-7 0-4 4-6 4-10 2 2 3 4 3 6 1-1 2-2 2-4 3 3 5 5 5 8 0 4-3 7-7 7z",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0",
    plus: "M12 5v14M5 12h14",
    reply: "M9 14 4 9l5-5M4 9h10a6 6 0 0 1 6 6v5",
    print: "M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z",
    layers: "M12 3 2 8l10 5 10-5zM2 13l10 5 10-5",
    left: "M15 18l-6-6 6-6",
    right: "M9 18l6-6-6-6",
    mail: "M3 5h18v14H3zM3 6l9 7 9-7",
    pen: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
    sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
    moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
    up: "M18 15l-6-6-6 6",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
    user: "M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
    image: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01",
    upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1",
    logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
    send: "M22 2 11 13M22 2l-7 20-4-9-9-4z",
    folder: "M3 6h6l2 2h10v11H3z",
    archive: "M3 4h18v4H3zM5 8v12h14V8M10 12h4",
    note: "M5 3h10l4 4v14H5zM14 3v5h5M8 13h8M8 17h6",
  };
  function svg(name, size) {
    var s = size || 14;
    return (
      '<svg width="' +
      s +
      '" height="' +
      s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      (ICONS[name] || (C.icons || {})[name] || ICONS.home) +
      '"/></svg>'
    );
  }
  var AMP = String.fromCharCode(38),
    LT = String.fromCharCode(60);
  function esc(s) {
    return String(s == null ? "" : s)
      .split(AMP)
      .join(AMP + "amp;")
      .split(LT)
      .join(AMP + "lt;")
      .split(">")
      .join(AMP + "gt;")
      .split('"')
      .join(AMP + "quot;")
      .split("'")
      .join(AMP + "#39;");
  }
  function q(sel, root) {
    return (root || d).querySelector(sel);
  }
  function qa(sel, root) {
    return Array.from((root || d).querySelectorAll(sel));
  }
  function txt(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function attr(el, name) {
    return el ? el.getAttribute(name) || "" : "";
  }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      return null;
    }
  }
  var HERO_ART =
    "";
  function forumName() {
    if (C.title) return C.title;
    var rss = attr(q('link[type="application/rss+xml"]'), "title");
    if (d.body.id === "board" && rss) {
      store("wg-name", rss);
      return rss;
    }
    return store("wg-name") || txt(q(".nav a")) || rss || d.title;
  }
  function buildHero() {
    var h = q(".header"),
      box = q(".container");
    if (!h && box) {
      box.insertAdjacentHTML("afterbegin", '<h1 class="header wg-hero"><a href="/"><span>' + esc(forumName()) + "</span></a></h1>");
      h = q(".header");
    }
    if (!h) return;
    if (C.banner) {
      h.style.setProperty("--banner", 'url("' + C.banner.split('"').join("") + '")');
      h.classList.add("has-img");
    } else if (!q(".wg-hero-art", h)) h.insertAdjacentHTML("afterbegin", HERO_ART);
    var a = q("a", h);
    if (a && C.tagline && !q(".wg-tagline", h)) a.insertAdjacentHTML("beforeend", '<span class="wg-tagline">' + esc(C.tagline) + "</span>");
  }
  function buildNav() {
    var right = q(".menuwrap .right");
    if (!right || q(".wg-nav", right) || !C.nav) return;
    right.insertAdjacentHTML(
      "afterbegin",
      C.nav
        .map(function (n) {
          return (
            '<li class="wg-nav"><a href="' +
            esc(abs(n.href)) +
            '" title="' +
            esc(n.label) +
            '"><span class="wg-ico">' +
            svg(n.icon) +
            '</span><span class="wg-nav-label">' +
            esc(n.label) +
            "</span></a></li>"
          );
        })
        .join(""),
    );
    qa("li.icon", right).forEach(function (li, i) {
      var sp = q(":scope > a > span", li);
      if (!sp || sp.classList.contains("wg-ico")) return;
      var name = li.classList.contains("rss") ? "rss" : li.classList.contains("help") ? "help" : i === 0 ? "star" : "users";
      sp.removeAttribute("style");
      sp.className = "wg-ico";
      sp.innerHTML = svg(name);
    });
  }
  function section(li) {
    var link = q(".web a", li),
      where = q(".zz .where a", li),
      who = q(".zz .who a", li);
    var nums = qa(".yy em", li).map(txt);
    var desc = q(".desc", li);
    return {
      id: li.id,
      name: txt(link),
      href: attr(link, "href") || "#",
      desc: desc ? desc.innerHTML.trim() : "",
      subs: qa(".subs a", li).map(function (a) {
        return { href: attr(a, "href"), label: txt(a) };
      }),
      topics: nums[0] || "0",
      replies: nums[1] || "0",
      when: where ? txt(q(".zz .when", li)) : "",
      topic: txt(where),
      topicHref: attr(where, "href"),
      who: txt(who),
      whoHref: attr(who, "href"),
      on: li.classList.contains("on"),
      cat: (li.closest(".skin_tbl") || {}).id || "",
      cfg: (C.sections && (C.sections[li.id] || C.sections[txt(link)])) || {},
    };
  }
  function avatarBox(s) {
    return '<span class="wg-ava" data-user="' + esc(s.whoHref) + '">' + esc(s.who.charAt(0)) + "</span>";
  }
  var RECENT = [],
    RAWCATS = [];
  function lastPost(s) {
    if (!s.topic) return '<div class="wg-last wg-last-empty">Nessun messaggio, per ora.</div>';
    RECENT.push({ topic: s.topic, href: s.topicHref, when: s.when, who: s.who, whoHref: s.whoHref, sec: s.name, secHref: s.href, cat: s.cat });
    return (
      avatarBox(s) +
      '<div class="wg-last"><a class="wg-last-title" href="' +
      esc(s.topicHref) +
      '">' +
      esc(s.topic) +
      "</a>" +
      '<div class="wg-last-when">' +
      esc(s.when) +
      "</div>" +
      '<div class="wg-last-who">Scritto da <a href="' +
      esc(s.whoHref) +
      '">' +
      esc(s.who) +
      "</a></div></div>"
    );
  }
  function count(s) {
    return '<span class="wg-count">' + esc(s.topics) + " discussioni &middot; " + esc(s.replies) + " risposte</span>";
  }
  function paint(el, cfg) {
    if (cfg.acc) el.style.setProperty("--acc", cfg.acc);
    if (cfg.img) {
      el.style.setProperty("--img", 'url("' + cfg.img.replace(/"/g, "") + '")');
      el.classList.add("has-img");
    } else {
      el.style.removeProperty("--img");
      el.classList.remove("has-img");
    }
  }
  function buildCard(li) {
    if (li.classList.contains("wg-card")) return;
    var s = section(li);
    if (!s.name) return;
    var chips = s.subs.length
      ? '<div class="wg-card-rule"></div><div class="wg-chips">' +
        s.subs
          .map(function (x) {
            return '<a href="' + esc(x.href) + '">' + esc(x.label) + "</a>";
          })
          .join("") +
        "</div>"
      : "";
    li.classList.add("wg-card");
    paint(li, s.cfg);
    li.innerHTML =
      '<div class="wg-card-top"><h3 class="wg-card-title"><a href="' +
      esc(s.href) +
      '">' +
      esc(s.name) +
      "</a></h3>" +
      (s.desc ? '<div class="wg-card-desc">' + s.desc + "</div>" : "") +
      chips +
      "</div>" +
      '<div class="wg-card-bar">' +
      lastPost(s) +
      count(s) +
      "</div>";
  }
  function loadAvatars(root) {
    if (!window.fetch) return;
    var need = {},
      me = myId(),
      mine = q(".menuwrap .left .avatar img, .menuwrap .v2-console .avatar img");
    if (me && mine && mine.getAttribute("src")) store("wg-ava2:" + me, { t: Date.now(), src: mine.getAttribute("src") });
    qa(".wg-ava[data-user]", root).forEach(function (box) {
      if (box.getAttribute("data-done")) return;
      box.setAttribute("data-done", "1");
      var id = (box.getAttribute("data-user").match(/MID=(\d+)/i) || [])[1];
      if (!id) return;
      box.setAttribute("data-mid", id);
      var hit = store("wg-ava2:" + id);
      if (hit && hit.src) setAva(box, hit.src);
      if (!hit || hit.t < Date.now() - 6e5) need[id] = 1;
    });
    var ids = Object.keys(need);
    if (!ids.length) return;
    apiUsers(ids)
      .then(function (users) {
        users.forEach(function (u) {
          var src = u.avatar || "";
          store("wg-ava2:" + u.id, { t: Date.now(), src: src });
          if (src)
            qa('.wg-ava[data-mid="' + u.id + '"]').forEach(function (b) {
              setAva(b, src);
            });
        });
      })
      .catch(function () {});
  }
  function setAva(box, src) {
    box.innerHTML = '<img src="' + esc(src) + '" alt="">';
  }
  function ghosts() {
    qa(".board .mtitle").forEach(function (h) {
      h.setAttribute("data-ghost", txt(h));
    });
  }
  function findCat(key) {
    if (!key) return null;
    var k = String(key).trim().toLowerCase();
    return (
      qa(".board > li.skin_tbl").filter(function (c) {
        return c.id.toLowerCase() === k || txt(q(".mtitle", c)).toLowerCase() === k;
      })[0] || null
    );
  }
  function buildStats() {
    var st = q("ul.stats");
    if (st) st.style.display = "none";
  }
  function parseWhen(str) {
    var low = String(str || "").toLowerCase(),
      now = new Date(),
      day = null;
    var tm = low.match(/(\d{1,2}):(\d{2})/),
      dm = low.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (/oggi|today/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    else if (/ieri|yesterday/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    else if (dm) day = new Date(+dm[3] < 100 ? 2000 + +dm[3] : +dm[3], +dm[2] - 1, +dm[1]);
    if (!day) return 0;
    if (tm) day.setHours(+tm[1], +tm[2]);
    return day.getTime();
  }
  function renderRecent(el, only, n) {
    var seen = {};
    var list = RECENT.filter(function (r) {
      if (!r.href || seen[r.href] || (only && !only(r))) return false;
      seen[r.href] = 1;
      r.t = parseWhen(r.when);
      return true;
    })
      .sort(function (a, b) {
        return b.t - a.t;
      })
      .slice(0, n || 6);
    if (!list.length) {
      el.innerHTML = '<p class="wg-recent-empty">Nessuna attivit&agrave; da mostrare.</p>';
      return;
    }
    el.innerHTML = list
      .map(function (r) {
        return (
          '<div class="wg-recent-item">' +
          avatarBox({ who: r.who || "?", whoHref: r.whoHref }) +
          '<div class="wg-recent-txt"><a class="wg-recent-title" href="' +
          esc(r.href) +
          '">' +
          esc(r.topic) +
          "</a>" +
          "<small>" +
          (r.sec ? 'in <a href="' + esc(r.secHref) + '">' + esc(r.sec) + "</a> &middot; " : "") +
          "di " +
          esc(r.who) +
          "</small></div>" +
          "<time>" +
          esc(r.when) +
          "</time></div>"
        );
      })
      .join("");
  }
  /* campi della scheda di Crystal Tokyo (nome interno, etichetta) */
  var FIELDS = [
    ["villaggio", "Vocazione"],
    ["razza", "Origine"],
    ["regno", "Ruolo"],
    ["natale", "Dimora"],
    ["casata", "Famiglia"],
    ["anno", "Rango"],
    ["alias", "Nome stellare"],
    ["stilem", "Costellazione"],
    ["scuolam", "Sfogo"],
    ["eta", "Età"],
    ["pressione", "Crepe"],
    ["esposizione", "Retaggio"],
    ["cicatrici", "Fratture"],
    ["talenti", "Talenti"],
    ["specialita", "Astro"],
    ["colpi", "Colpi"],
    ["gadget", "Talismano"],
    ["handler", "Mentore"],
    ["combattere", "Combattere"],
    ["mirare", "Mirare"],
    ["danzare", "Danzare"],
    ["spezzare", "Spezzare"],
    ["programmare", "Programmare"],
    ["studiare", "Studiare"],
    ["osservare", "Osservare"],
    ["risuonare", "Risuonare"],
    ["ispirare", "Ispirare"],
    ["incantare", "Incantare"],
    ["legare", "Legare"],
    ["mascherare", "Mascherare"],
    ["stato", "Stato"],
    ["pv", "Volto"],
    ["player", "Interpretato da"],
    ["citazione", "Citazione"],
    ["galleria", "Galleria"],
    ["scheda", "Scheda"],
    ["nome", "Nome"],
    ["ritratto", "Ritratto"],
  ];
  var ALIASES = {
    playbook: "villaggio",
    classe: "villaggio",
    razza: "razza",
    specie: "razza",
    popolo: "razza",
    occupazione: "regno",
    lavoro: "regno",
    residenza: "natale",
    quartiere: "natale",
    casata: "casata",
    clan: "casata",
    grado: "anno",
    "nome da senshi": "alias",
    soprannome: "alias",
    alias: "alias",
    squadra: "stilem",
    vizio: "scuolam",
    stress: "pressione",
    eco: "esposizione",
    tempo: "esposizione",
    nostalgia: "esposizione",
    giuramento: "esposizione",
    deriva: "esposizione",
    specchio: "esposizione",
    trauma: "cicatrici",
    frattura: "cicatrici",
    patrono: "specialita",
    stella: "specialita",
    "colpi stellari": "colpi",
    attacchi: "colpi",
    doni: "colpi",
    oggetti: "gadget",
    armi: "gadget",
    prestavolto: "pv",
    faceclaim: "pv",
    giocatore: "player",
    "nome completo": "nome",
    moodboard: "galleria",
    immagini: "galleria",
    foto: "galleria",
  };
  var KEYMAP = {};
  FIELDS.forEach(function (f) {
    KEYMAP[norm(f[1])] = f[0];
    KEYMAP[f[0]] = f[0];
  });
  Object.keys(ALIASES).forEach(function (k) {
    KEYMAP[norm(k)] = ALIASES[k];
  });
  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function isUrl(s) {
    s = String(s || "").trim();
    return /^https?:\/\/\S+/i.test(s) && !/\s/.test(s);
  }
  function linesOf(el) {
    var out = [],
      cur = "";
    function walk(n) {
      Array.from(n.childNodes).forEach(function (c) {
        var tag = c.nodeName;
        if (c.nodeType === 3) cur += c.nodeValue;
        else if (tag === "BR") {
          out.push(cur);
          cur = "";
        } else if (tag === "A") cur += attr(c, "href") || c.textContent;
        else if (tag === "IMG") cur += attr(c, "src");
        else if (tag === "P" || tag === "DIV" || tag === "LI") {
          walk(c);
          out.push(cur);
          cur = "";
        } else if (c.nodeType === 1) walk(c);
      });
    }
    if (el) walk(el);
    out.push(cur);
    return out;
  }
  function parseChar(lines) {
    var o = {};
    lines.forEach(function (l) {
      var m = String(l).match(/^\s*([^:]{2,24}?)\s*:\s*(\S.*)/);
      if (!m) return;
      var k = KEYMAP[norm(m[1])];
      if (k && !o[k]) o[k] = m[2].trim();
    });
    return o;
  }
  function profileDl(root, re) {
    return (
      qa(".profile dl", root).filter(function (x) {
        return re.test(txt(q("dt", x)));
      })[0] || null
    );
  }
  function readProfile(root, mid) {
    var p = q(".profile", root);
    if (!p) return null;
    var interests = profileDl(root, /interessi/i);
    var c = parseChar(linesOf(interests ? q("dd", interests) : null));
    var img = q(".avatar img", p);
    var val = function (re) {
      var x = profileDl(root, re);
      return x ? txt(q("dd", x)) : "";
    };
    c.mid = mid;
    c.nick = txt(q(".nick", p));
    c.ava = img ? attr(img, "src") : "";
    c.sesso = c.sesso || val(/^sesso/i);
    c.gruppo = val(/^gruppo/i);
    c.msg = (val(/^messaggi/i).match(/[\d.]+/) || [""])[0];
    c.iscritto = val(/iscrizione/i);
    c.accesso = val(/ultimo accesso/i);
    c.online = /online/i.test(txt(q(".u_status dd", p)));
    var mail = q(".profile-email dd a", root),
      mp = q(".profile-mp dd a", root) || q(".profile-mp a", root);
    c.mailHref = mail ? attr(mail, "href") : "";
    c.mpHref = mp ? attr(mp, "href") : "";
    c.contatti = val(/altri contatti/i);
    return c;
  }
  function decodePage(r) {
    return r.arrayBuffer().then(function (buf) {
      var enc = d.characterSet || "windows-1252";
      try {
        return new TextDecoder(enc).decode(buf);
      } catch (e) {
        return new TextDecoder("utf-8").decode(buf);
      }
    });
  }
  function readSheetDoc(doc) {
    var sh = q(".wg-sheet", doc);
    if (!sh) {
      var fp = q("li.post .color", doc);
      if (!fp) return null;
      var pl = parseChar(linesOf(fp));
      return Object.keys(pl).length >= 4 ? pl : null;
    }
    var o = {};
    qa(".wg-sh-facts dt", sh).forEach(function (dt) {
      var k = KEYMAP[norm(txt(dt))],
        dd = dt.nextElementSibling;
      if (k && dd && txt(dd)) o[k] = txt(dd);
    });
    var src = function (sel) {
      var i = q(sel, sh);
      return i ? attr(i, "src") : "";
    };
    o.banner = src(".wg-sh-banner");
    o.stemma = src(".wg-sh-sigil");
    o.ritratto = src(".wg-sh-pic img");
    o.galleria = qa(".wg-sh-gal img", sh)
      .map(function (i) {
        return attr(i, "src");
      })
      .filter(function (u) {
        return isUrl(u) && !/placehold/.test(u);
      })
      .join(", ");
    var quote = q(".wg-sh-quote", sh);
    if (quote) o.citazione = txt(quote);
    var shn = q(".wg-sh-name", sh);
    if (shn) o.nome = txt(shn);
    var sub = q(".wg-sh-sub", sh);
    if (sub) o.titolo = txt(sub).split("\u00b7")[0].trim();
    qa(".wg-sh-foot span", sh).forEach(function (sp) {
      var t = txt(sp),
        bb = txt(q("b", sp));
      if (/interpretat|player|giocat/i.test(t)) o.player = bb;
      else if (/volto/i.test(t)) o.pv = bb;
    });
    Object.keys(o).forEach(function (k) {
      if (!o[k] || /placehold/.test(o[k])) delete o[k];
    });
    return o;
  }
  function withSheet(c) {
    FIELDS.forEach(function (f) {
      if (f[0] !== "scheda") delete c[f[0]];
    });
    return sheetFor(c)
      .then(function (x) {
        if (!x) return c;
        c.sheet = x;
        var tid = x.t || (String(x.href || "").match(/^(?:https?:\/\/[^\/]*\/)?\/?\?t=(\d+)/) || [])[1];
        if (tid && (!/^https?:/i.test(String(x.href || "")) || String(x.href).indexOf(location.host) > -1)) {
          if (x.u && !x.ok) return c;
          return apiJson("/api.php?t=" + tid).then(function (j) {
            var m = (j.messages || [])[0];
            if (!m) return c;
            var sh = readSheetDoc(
              new DOMParser().parseFromString(
                '<ol><li class="post"><table class="color"><tbody><tr><td>' + String(m.content || "") + "</td></tr></tbody></table></li></ol>",
                "text/html",
              ),
            );
            if (sh)
              Object.keys(sh).forEach(function (k) {
                c[k] = sh[k];
              });
            return c;
          });
        }
        return fetch(x.href, { credentials: "same-origin" })
          .then(decodePage)
          .then(function (html) {
            var sh = readSheetDoc(new DOMParser().parseFromString(html, "text/html"));
            if (sh)
              Object.keys(sh).forEach(function (k) {
                c[k] = sh[k];
              });
            return c;
          });
      })
      .catch(function () {
        return c;
      });
  }
  var charPending = {};
  function getChar(mid) {
    var key = "olf-char1:" + mid,
      hit = store(key);
    if (hit && hit.c && hit.t > Date.now() - 18e5) return Promise.resolve(hit.c);
    if (!charPending[mid]) {
      charPending[mid] = fetch("/?act=Profile" + AMP + "MID=" + mid, { credentials: "same-origin" })
        .then(decodePage)
        .then(function (html) {
          return withSheet(readProfile(new DOMParser().parseFromString(html, "text/html"), mid) || { mid: mid });
        })
        .then(function (c) {
          store(key, { t: Date.now(), c: c });
          return c;
        });
    }
    return charPending[mid];
  }
  function normName(s) {
    return norm(
      String(s || "")
        .split("\u2019")
        .join("'"),
    );
  }
  function apiJson(u) {
    return fetch(u + "&cookie=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("api " + r.status);
      return r.json();
    });
  }
  function unHtml(h) {
    var e = document.createElement("textarea");
    e.innerHTML = String(h || "");
    return e.value;
  }
  var sheetPending = null;
  function sheetIndex() {
    var hit = store("wg-sheets6" + myId());
    if (hit && hit.m && hit.t > Date.now() - 18e5) return Promise.resolve(hit.m);
    if (sheetPending) return sheetPending;
    if (!window.fetch || !window.DOMParser) return Promise.resolve({});
    sheetPending = Promise.all(
      (C.sheetSections || []).map(function (id, i) {
        return apiJson("/api.php?f=" + id)
          .then(function (j) {
            return (j.threads || [])
              .map(function (x, k) {
                var inf = x.info || {},
                  m = String((inf.start || {}).id || ""),
                  ti = unHtml(x.title || "");
                if (!m || !ti) return null;
                if (/modello|regolamento|leggere|istruzioni|registro/i.test(ti)) return null;
                return { mid: m, href: "/?t=" + x.id, t: String(x.id), title: ti, ok: i === 0, fame: +inf.pinned === 1, u: +(inf.unread || 0) ? 1 : 0, n: k };
              })
              .filter(Boolean);
          })
          .catch(function () {
            return [];
          });
      }),
    ).then(function (lists) {
      var map = {};
      lists.forEach(function (list) {
        list.forEach(function (x) {
          var o = map[x.mid];
          if (!o || (x.ok && !o.ok) || (x.ok === o.ok && +x.t < +o.t)) map[x.mid] = x;
        });
      });
      store("wg-sheets6" + myId(), { t: Date.now(), m: map });
      return map;
    });
    return sheetPending;
  }
  function sheetFor(c) {
    if (isUrl(c.scheda)) return Promise.resolve({ href: c.scheda, ok: true });
    return sheetIndex().then(function (m) {
      return m[c.mid] || null;
    });
  }
  function sectionCfg() {
    var ids = [],
      hit = null;
    qa(".nav a, .navsub a.current_forum").forEach(function (a) {
      var m = (attr(a, "href").match(/[?&]f=(\d+)/) || [])[1];
      if (m) ids.push(m);
    });
    var cur = (location.search.match(/[?&]f=(\d+)/) || [])[1];
    if (cur) ids.push(cur);
    ids.forEach(function (id) {
      if (C.sections && C.sections["f" + id]) hit = C.sections["f" + id];
    });
    return hit;
  }
  function buildTopic() {
    var cfg = sectionCfg(),
      box = q(".topic");
    if (cfg && box) paint(box, cfg);
    var t = q(".topic .mtitle");
    if (t) t.setAttribute("data-ghost", txt(t));
    decorateTopicBars();
    decorateBackLink();
    quickReply();
    qa(".topic li.post").forEach(movePostMeta);
    qa(".topic li.post").forEach(function (post) {
      post.classList.add("wg-char");
    });
  }
  function movePostMeta(post) {
    var top = q("tr.top", post) || q(".title2.top", post),
      color = q(".color", post);
    if (!top || !color || q(".wg-pmeta", post)) return;
    var cell = q("td.right", top) || top,
      meta = d.createElement("div");
    meta.className = "wg-pmeta";
    Array.from(cell.children).forEach(function (el) {
      if (!el.classList.contains("Break")) meta.appendChild(el);
    });
    color.parentNode.insertBefore(meta, color);
    post.classList.add("wg-meta-in");
  }
  function decorateTopicBars() {
    qa(".topic .title .left a").forEach(function (a) {
      var t = txt(a);
      if (/precedente/i.test(t)) {
        a.classList.add("wg-tlink");
        a.innerHTML = svg("left", 12) + "<span>Precedente</span>";
      } else if (/successiva/i.test(t)) {
        a.classList.add("wg-tlink");
        a.innerHTML = "<span>Successiva</span>" + svg("right", 12);
      }
    });
    var map = { similar: ["layers", "Discussioni simili"], print: ["print", "Stampa"], track: ["bell", ""] };
    qa(".topic .title .right a").forEach(function (a) {
      Object.keys(map).forEach(function (k) {
        if (!a.classList.contains(k) || a.getAttribute("data-wg")) return;
        a.setAttribute("data-wg", "1");
        a.setAttribute("title", map[k][1] || txt(a));
        a.classList.add("wg-tlink", "wg-tbtn");
        a.innerHTML = svg(map[k][0], 14);
      });
    });
  }
  function decorateBackLink() {
    qa(".navsub a.current_forum").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a);
      a.classList.add("wg-back");
      a.innerHTML = '<span class="wg-back-ico">' + svg("left", 14) + '</span><span class="wg-back-txt"><small>Torna alla sezione</small>' + esc(t) + "</span>";
    });
  }
  function quickReply() {
    var ta = q("#newReply textarea"),
      cfg = sectionCfg();
    if (!ta || q(".wg-qr-count")) return;
    var min = cfg ? (C.minChars === undefined ? 1500 : C.minChars) : 0,
      box = d.createElement("div");
    ta.setAttribute("placeholder", "Scrivi la tua risposta\u2026");
    box.className = "wg-qr-count";
    ta.parentNode.insertBefore(box, ta.nextSibling);
    function upd() {
      var n = ta.value.length;
      box.innerHTML = "<b>" + n.toLocaleString("it-IT") + "</b> caratteri" + (min ? "<span>minimo " + min.toLocaleString("it-IT") + "</span>" : "");
      box.classList.toggle("ok", !min || n >= min);
    }
    ta.addEventListener("input", upd);
    upd();
  }
  var MENU_ICONS = [
    [/email|opzioni/i, "mail"],
    [/notifiche/i, "bell"],
    [/profilo/i, "user"],
    [/avatar/i, "image"],
    [/firma/i, "pen"],
    [/album/i, "layers"],
    [/upload/i, "upload"],
    [/impostazioni|lingua/i, "gear"],
    [/password/i, "lock"],
    [/^esci|logout/i, "logout"],
    [/invia|nuovo messaggio|scrivi/i, "send"],
    [/cartell/i, "folder"],
    [/archivi/i, "archive"],
    [/rubrica/i, "users"],
    [/note|appunti/i, "note"],
    [/messaggi/i, "chat"],
    [/discussion/i, "scroll"],
    [/amministra|pannello/i, "crown"],
    [/moderaz/i, "shield"],
    [/statistic/i, "clock"],
    [/preferit/i, "star"],
    [/cerca|ricerca/i, "search"],
  ];
  function decorateMenus() {
    qa(".menuwrap .menu > ul > li > a").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a),
        hit = MENU_ICONS.filter(function (m) {
          return m[0].test(t);
        })[0];
      a.classList.add("wg-mi");
      if (/^esci/i.test(t)) a.parentNode.classList.add("wg-mi-out");
      a.insertAdjacentHTML("afterbegin", '<span class="wg-mi-ico">' + (hit ? svg(hit[1], 14) : "<i></i>") + "</span>");
    });
  }
  function decorateButtons() {
    qa(".navsub .buttons a").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a),
        ic = /rispondi/i.test(t) ? "reply" : /nuov/i.test(t) ? "plus" : /sondaggio/i.test(t) ? "chat" : "pen";
      qa("img", a).forEach(function (i) {
        i.remove();
      });
      a.classList.add("wg-btn");
      a.insertAdjacentHTML("afterbegin", '<i class="wg-bico">' + svg(ic, 16) + "</i>");
    });
  }
  function decorateCreate() {
    qa(".menuwrap > ul > li > a").forEach(function (a) {
      if (a.getAttribute("data-wg") || !(/newforum/.test(attr(a, "href")) || /crea.*forum/i.test(txt(a)))) return;
      a.setAttribute("data-wg", "1");
      a.classList.add("wg-navlink", "al-ff-create");
      a.setAttribute("title", txt(a) || "Crea il tuo forum");
      Array.from(a.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          var sp = d.createElement("span");
          sp.className = "wg-nav-label";
          sp.textContent = n.nodeValue.trim();
          a.replaceChild(sp, n);
        }
      });
      a.insertAdjacentHTML("afterbegin", '<span class="wg-ico">' + svg("plus") + "</span>");
    });
  }
  function decorateLeftMenu() {
    var map = [
      [/messenger/i, "chat"],
      [/discussioni/i, "scroll"],
      [/notifiche/i, "bell"],
      [/amministrazione/i, "crown"],
      [/moderazione/i, "shield"],
    ];
    qa(".menuwrap .left > li > a").forEach(function (a) {
      if (q(".avatar", a) || a.getAttribute("data-wg")) return;
      var t = txt(a),
        hit = map.filter(function (m) {
          return m[0].test(t);
        })[0];
      if (!hit) return;
      a.setAttribute("data-wg", "1");
      a.classList.add("wg-navlink");
      Array.from(a.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          var sp = d.createElement("span");
          sp.className = "wg-nav-label";
          sp.textContent = n.nodeValue.trim();
          a.replaceChild(sp, n);
        }
      });
      a.insertAdjacentHTML("afterbegin", '<span class="wg-ico">' + svg(hit[1]) + "</span>");
    });
  }
  function isHiddenUser(nick) {
    return (C.hiddenUsers || []).some(function (n) {
      return normName(n) === normName(nick);
    });
  }
  function myId() {
    var a = qa(".menuwrap .left a, .menuwrap .v2-console a").filter(function (x) {
      return /\buser\d+/.test(x.className);
    })[0];
    return a ? (a.className.match(/user(\d+)/) || [])[1] : "";
  }
  var memPending = null;
  function memberIds() {
    var hit = store("wg-mem1");
    if (hit && hit.ids && hit.t > Date.now() - 18e5) return Promise.resolve(hit.ids.slice());
    if (memPending) return memPending;
    var out = [],
      seen = {};
    function page(st) {
      return fetch("/?act=Members" + AMP + "max_results=100" + AMP + "sort_key=posts" + AMP + "sort_order=desc" + AMP + "st=" + st, {
        credentials: "same-origin",
      })
        .then(decodePage)
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html");
          var ids = qa(".members .big_list > li", doc)
            .map(function (li) {
              return (li.className.match(/box_m(\d+)/) || [])[1];
            })
            .filter(Boolean);
          ids.forEach(function (id) {
            if (!seen[id]) {
              seen[id] = 1;
              out.push(id);
            }
          });
          if (ids.length >= 100 && st < 900) return page(st + 100);
        });
    }
    memPending = page(0)
      .catch(function () {})
      .then(function () {
        memPending = null;
        if (out.length) store("wg-mem1", { t: Date.now(), ids: out });
        return out.slice();
      });
    return memPending;
  }
  function apiUsers(ids) {
    var chunks = [];
    for (var i = 0; i < ids.length; i += 40) chunks.push(ids.slice(i, i + 40));
    return Promise.all(
      chunks.map(function (ch) {
        return fetch("/api.php?mid=" + ch.join(","), { credentials: "same-origin" })
          .then(function (r) {
            return r.json();
          })
          .catch(function () {
            return {};
          });
      }),
    ).then(function (res) {
      var users = [];
      res.forEach(function (o) {
        Object.keys(o).forEach(function (k) {
          if (/^m\d+/.test(k) && o[k] && o[k].id) users.push(o[k]);
        });
      });
      return users;
    });
  }
  function active24() {
    var hit = store("wg-active7" + myId());
    if (hit && hit.list && hit.staff && hit.t > Date.now() - 6e5) return Promise.resolve(hit);
    var me = myId(),
      limit = Date.now() - 864e5;
    return memberIds()
      .then(function (ids) {
        if (me && ids.indexOf(me) < 0) ids.push(me);
        return apiUsers(ids);
      })
      .then(function (users) {
        var list = users
          .filter(function (u) {
            if (+u.banned || isHiddenUser(u.nickname)) return false;
            if (String(u.id) === String(me)) return true;
            if (/online/i.test(u.status)) return true;
            var t = Date.parse(u.lastActivity || u.lastVisit);
            return !isNaN(t) && t >= limit;
          })
          .map(function (u) {
            return { id: u.id, nick: u.nickname, cls: (u.group && u.group["class"]) || "" };
          });
        var staff = users
          .filter(function (u) {
            return !+u.banned && !isHiddenUser(u.nickname) && u.group && /amministr|moderat|staff|admin/i.test(u.group.name || "");
          })
          .map(function (u) {
            return { id: u.id, nick: u.nickname, cls: u.group["class"] || "", role: u.group.name || "", ava: u.avatar || "" };
          })
          .sort(function (a, b) {
            return /amm|admin/i.test(b.role) - /amm|admin/i.test(a.role);
          });
        var counts = {};
        users.forEach(function (u) {
          var k = normName(u.group && u.group.name);
          if (k && !isHiddenUser(u.nickname)) counts[k] = (counts[k] || 0) + 1;
        });
        var newest = users
          .filter(function (u) {
            return !+u.banned && !isHiddenUser(u.nickname);
          })
          .sort(function (a, b) {
            return b.id - a.id;
          })[0];
        var res = { t: Date.now(), list: list, staff: staff, counts: counts, newest: newest ? { id: newest.id, nick: newest.nickname } : null };
        store("wg-active7" + myId(), res);
        return res;
      });
  }
  function buildUserCP() {
    ["textarea[name=Interests]", "input[name=member_title]", "input[name=Location]", "input[name=WebSite]"].forEach(function (s) {
      var e = q(s);
      if (e) {
        var r = e.closest("tr,dl,li") || e.parentNode;
        r.style.display = "none";
      }
    });
  }
  function buildForum() {
    var box = q(".forum");
    if (!box || q(".wg-sec-head")) return;
    var cfg = sectionCfg() || {};
    var fid = (location.search.match(/[?&]f=(\d+)/) || [])[1] || "";
    var known = (store("wg-sec") || {})["f" + fid] || {};
    var name = known.name || txt(q(".mtitle", box)) || d.title;
    var crumbs = qa(".nav a").map(txt).slice(1);
    var head = d.createElement("div");
    head.className = "wg-sec-head";
    paint(head, cfg);
    head.innerHTML =
      '<div class="wg-sec-text">' +
      (crumbs.length ? "<small>" + esc(crumbs.join(" \u00b7 ")) + "</small>" : "") +
      '<h2 data-ghost="' +
      esc(name) +
      '">' +
      esc(name) +
      "</h2>" +
      (known.desc ? "<p>" + esc(known.desc) + "</p>" : "") +
      (cfg.seat || cfg.quote
        ? '<div class="wg-sec-meta">' +
          (cfg.seat ? "<span>Seggio \u00b7 " + esc(cfg.seat) + "</span>" : "") +
          (cfg.quote ? "<em>" + esc(cfg.quote) + "</em>" : "") +
          "</div>"
        : "") +
      '</div><div class="wg-sec-acts"></div>';
    var navEl = q(".container > .nav");
    if (navEl) navEl.parentNode.insertBefore(head, navEl.nextSibling);
    else box.parentNode.insertBefore(head, box);
    var acts = q(".wg-sec-acts", head);
    qa(".title.top a", box).forEach(function (a) {
      a.classList.add("wg-sec-link");
      acts.appendChild(a);
    });
    if (cfg.acc) d.body.style.setProperty("--acc", cfg.acc);
    qa(".container > .board > li.skin_tbl").forEach(function (cat) {
      var mt = q(".mtitle", cat);
      if (mt) {
        mt.textContent = "Da esplorare";
        mt.setAttribute("data-ghost", "Da esplorare");
      }
      qa(".big_list > li", cat).forEach(function (li) {
        buildCard(li);
        if (cfg.acc && !li.style.getPropertyValue("--acc")) li.style.setProperty("--acc", cfg.acc);
      });
    });
    topicRows(box);
  }
  function topicRows(box) {
    qa(".big_list > li", box).forEach(function (li) {
      if (li.getAttribute("data-wg")) return;
      li.setAttribute("data-wg", "1");
      li.classList.add("wg-trow");
      var pinned = li.classList.contains("annuncio") || li.classList.contains("importante");
      var aa = q(".aa", li),
        st = attr(q(".aa img", li), "alt");
      var ico =
        { B_PIN: "mark", B_ANNUNCIO: "horn", B_HOT: "flame", B_HOT_NN: "flame", B_POLL: "poll", B_POLL_NN: "poll", B_MOVED: "move", B_LOCKED: "lock" }[st] ||
        (li.classList.contains("chiusa") ? "lock" : pinned ? "mark" : "scroll");
      if (["B_NEW", "B_HOT", "B_POLL"].indexOf(st) > -1) li.classList.add("wg-unread");
      li.classList.remove("thumb");
      qa(".tmb", li).forEach(function (im) {
        im.remove();
      });
      if (aa) aa.innerHTML = '<span class="wg-ticon">' + svg(ico, 18) + "</span>";
      var bb = q(".bb", li);
      if (bb && pinned)
        bb.insertAdjacentHTML("afterbegin", '<span class="wg-ttag">' + (li.classList.contains("annuncio") ? "Annuncio" : "In evidenza") + "</span>");
      var who = q(".zz .who a", li),
        zz = q(".zz", li);
      if (who && zz && C.avatars)
        zz.insertAdjacentHTML("afterbegin", '<span class="wg-ava" data-user="' + esc(attr(who, "href")) + '">' + esc(txt(who).charAt(0)) + "</span>");
      var xx = q(".xx", li);
      if (xx && xx.firstChild) xx.insertAdjacentHTML("afterbegin", "<small>Aperta da</small>");
      var wf = (attr(q(".bb .where a", li), "href").match(/[?&]f=(\d+)/) || [])[1],
        sc = wf && C.sections && C.sections["f" + wf];
      if (sc && sc.acc) li.style.setProperty("--acc", sc.acc);
    });
    if (C.avatars) loadAvatars(d);
  }
  function rename() {
    var rss = attr(q('link[type="application/rss+xml"]'), "title");
    if (d.body.id === "board" && rss) store("wg-real", rss);
    var real = store("wg-real") || rss || txt(q(".nav a"));
    if (!C.title || !real || real === C.title) return;
    function swap(t) {
      return t.split(real).join(C.title);
    }
    if (d.title.indexOf(real) > -1) d.title = swap(d.title);
    qa(".container > .header, .container > .nav, .menuwrap, .wg-stats, .wg-rail, .wg-sec-head").forEach(function (root) {
      var w = d.createTreeWalker(root, 4),
        n;
      while ((n = w.nextNode())) if (n.nodeValue.indexOf(real) > -1) n.nodeValue = swap(n.nodeValue);
    });
  }
  function safe(fn) {
    try {
      fn();
    } catch (e) {
      if (window.console) console.warn("Skin WG:", e);
    }
  }
  var BASE = "";
  function siteBase() {
    if (location.hostname.indexOf("msg.") !== 0) return "";
    var a = q(".nav li a") || q(".header a");
    try {
      return a ? new URL(a.href).origin : "";
    } catch (e) {
      return "";
    }
  }
  function abs(href) {
    return BASE && /^\//.test(href) ? BASE + href : href;
  }
  function alignBar() {
    var bar = q(".wg-topbar"),
      box = q(".container"),
      body = d.body;
    if (!bar || !box) return;
    var rail = q(".wg-rail"),
      rw = rail && rail.getClientRects().length ? 68 : 0,
      r = box.getBoundingClientRect(),
      room = r.left - rw,
      boxed = !C.fullBar && window.innerWidth > 768 && room > 110;
    if (!r.width) return;
    body.classList.toggle("wg-bar-boxed", boxed);
    ["left", "width", "right"].forEach(function (k) {
      bar.style.removeProperty(k);
    });
    body.classList.remove("wg-bar-compact");
    var av = q(".menuwrap .left > li:first-child > a .avatar");
    if (av) av.style.removeProperty("left");
    if (!boxed) return;
    bar.style.setProperty("left", r.left + "px", "important");
    bar.style.setProperty("width", r.width + "px", "important");
    bar.style.setProperty("right", "auto", "important");
    if (av && av.offsetWidth) {
      var w = av.offsetWidth,
        edge = !rw ? 0 : r.left - 236 > w + 20 ? 236 : 68;
      av.style.setProperty(
        "left",
        parseFloat(getComputedStyle(av).left) + edge + (r.left - edge - w) / 2 - av.getBoundingClientRect().left + "px",
        "important",
      );
    }
    var L = q(".menuwrap .left"),
      R = q(".menuwrap .right");
    if (L && R && R.getBoundingClientRect().left - L.getBoundingClientRect().right < 12) body.classList.add("wg-bar-compact");
  }
  function watchBar() {
    var raf = 0;
    function later() {
      if (!raf)
        raf = requestAnimationFrame(function () {
          raf = 0;
          alignBar();
        });
    }
    alignBar();
    window.addEventListener("resize", later);
    window.addEventListener("load", later);
    [200, 800, 2000].forEach(function (ms) {
      setTimeout(later, ms);
    });
  }
  function isLight() {
    return d.documentElement.classList.contains("wg-light");
  }
  function setTheme(light) {
    d.documentElement.classList.toggle("wg-light", light);
    try {
      localStorage.setItem("wg-theme", light ? "light" : "dark");
    } catch (e) {}
    qa(".wg-theme-btn").forEach(function (b) {
      b.classList.toggle("is-light", light);
      b.setAttribute("aria-pressed", String(light));
      var l = q(".wg-rail-label", b);
      if (l) l.textContent = light ? "Tema chiaro" : "Tema scuro";
    });
  }
  function buildRail() {
    if (q(".wg-rail") || !C.rail) return;
    var bar = q(".menuwrap");
    if (bar && bar.parentNode && bar.parentNode !== d.body) bar.parentNode.classList.add("wg-topbar");
    var here = location.pathname + location.search,
      name = forumName() || "W";
    function item(r) {
      if (r.group) return '<span class="wg-rail-group">' + esc(r.group) + "</span>";
      var on = r.href !== "#" && (r.href === "/" ? here === "/" : here.indexOf(r.href.replace(/^\//, "")) > -1);
      return (
        '<a class="wg-rail-item' +
        (on ? " on" : "") +
        (r.href === "#" ? " is-soon" : "") +
        '" href="' +
        esc(abs(r.href)) +
        '" title="' +
        esc(r.label) +
        '">' +
        '<span class="wg-rail-ico">' +
        svg(r.icon, 18) +
        '</span><span class="wg-rail-label">' +
        esc(r.label) +
        "</span></a>"
      );
    }
    var nav = d.createElement("nav");
    nav.className = "wg-rail";
    nav.style.zIndex = "999";
    nav.setAttribute("aria-label", "Menu laterale");
    nav.innerHTML =
      '<a class="wg-rail-crest" href="' +
      esc(abs("/")) +
      '" title="' +
      esc(name) +
      '"><span class="wg-rail-shield">' +
      (isUrl(C.railLogo) ? '<img src="' + esc(C.railLogo) + '" alt="">' : "<b>" + esc(name.charAt(0)) + "</b>") +
      '</span><span class="wg-rail-label wg-rail-name">' +
      esc(name) +
      "</span></a>" +
      '<div class="wg-rail-list">' +
      C.rail.map(item).join("") +
      "</div>" +
      '<div class="wg-rail-foot">' +
      '<button type="button" class="wg-rail-item wg-theme-btn" title="Cambia tema"><span class="wg-rail-ico wg-theme-ico">' +
      svg("moon", 16) +
      svg("sun", 16) +
      '</span><span class="wg-rail-label">Tema scuro</span><i class="wg-switch" aria-hidden="true"></i></button>' +
      '<button type="button" class="wg-rail-item wg-up-btn" title="Torna su"><span class="wg-rail-ico">' +
      svg("up", 18) +
      '</span><span class="wg-rail-label">Torna su</span></button></div>';
    d.body.appendChild(nav);
    d.body.classList.add("wg-has-rail");
    setTheme(isLight());
    q(".wg-theme-btn", nav).addEventListener("click", function () {
      setTheme(!isLight());
    });
    q(".wg-up-btn", nav).addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  function freshSheets() {
    var ids = (C.sheetSections || []).map(String),
      f = (location.search.match(/[?&]f=(\d+)/) || [])[1];
    if (!f)
      qa(".nav a").forEach(function (a) {
        var m = (attr(a, "href").match(/[?&]f=(\d+)/) || [])[1];
        if (m) f = m;
      });
    if (!f || ids.indexOf(String(f)) < 0) return;
    var hit = store("wg-sheets4" + myId());
    if (hit && hit.t > Date.now() - 6e4) return;
    try {
      localStorage.removeItem("wg-sheets4" + myId());
      qa('li[class*="box_m"], .big_list > li').forEach(function (li) {
        var m = (li.className.match(/(?:box_m|\bm)(\d+)/) || [])[1];
        if (m) localStorage.removeItem("olf-char1:" + m);
      });
    } catch (e) {}
  }
  function init() {
    BASE = siteBase();
    safe(freshSheets);
    qa(".wg-update").forEach(function (el) {
      if ((el.getAttribute("style") || "").indexOf("--img") > -1) el.classList.add("has-img");
    });
    safe(buildRail);
    var API = {
      ready: true,
      BASE: BASE,
      abs: abs,
      C: C,
      q: q,
      qa: qa,
      txt: txt,
      esc: esc,
      svg: svg,
      store: store,
      isUrl: isUrl,
      AMP: AMP,
      decodePage: decodePage,
      memberIds: memberIds,
      apiUsers: apiUsers,
      isHiddenUser: isHiddenUser,
      parseWhen: parseWhen,
      safe: safe,
      loadAvatars: loadAvatars,
      myId: myId,
      recent: RECENT,
      renderRecent: renderRecent,
      getChar: getChar,
      sheetIndex: sheetIndex,
      readSheetDoc: readSheetDoc,
      sheetFor: sheetFor,
      avatarBox: avatarBox,
      rawCats: RAWCATS,
      active24: active24,
    };
    window.WG = API;
    (window.WG_PLUGINS || []).forEach(function (fn) {
      safe(function () {
        fn(API);
      });
    });
    safe(decorateMenus);
    safe(buildHero);
    safe(buildNav);
    safe(watchBar);
    safe(decorateLeftMenu);
    safe(decorateCreate);
    safe(decorateButtons);
    if (d.body.id === "user") safe(buildUserCP);
    if (d.body.id === "topic") safe(buildTopic);
    if (d.body.id === "forum") safe(buildForum);
    if (d.body.id === "search")
      safe(function () {
        var f = q(".forum");
        if (f) topicRows(f);
      });
    if (d.body.id === "board") safe(boardParts);
    (API.after || []).forEach(safe);
    if (C.avatars && d.body.id === "board")
      safe(function () {
        loadAvatars(d);
      });
    safe(rename);
    [1500, 4000].forEach(function (ms) {
      setTimeout(function () {
        safe(rename);
      }, ms);
    });
  }
  function boardParts() {
    safe(function () {
      var map = {};
      qa(".board .big_list > li[id]").forEach(function (li) {
        map[li.id] = { name: txt(q(".web a", li)), desc: txt(q(".desc", li)) };
      });
      store("wg-sec", map);
    });
    safe(ghosts);
    var realms = (C.realmCategories || []).map(findCat);
    qa(".board > li.skin_tbl").forEach(function (cat) {
      RAWCATS.push(cat.cloneNode(true));
      safe(function () {
        if (realms.indexOf(cat) < 0) qa(".big_list > li", cat).forEach(buildCard);
      });
    });
    safe(buildStats);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init);
  else init();
})(window.WG_CONFIG);

/* ===== OLTRE LA FOSCHIA - aspetto: intestazioni delle categorie e sezioni ===== */
(function () {
  function run(W) {
    if (W.avLookDone) return;
    W.avLookDone = true;
    var C = W.C || {},
      d = document;
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(x) {
      return String(x || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "")
        .replace(/\s+/g, " ")
        .trim();
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    /* categorie: sottotitolo e ideogramma nel cerchio */
    function cats() {
      var info = C.catInfo || {};
      all(".board > li.skin_tbl").forEach(function (cat) {
        if (cat.getAttribute("data-av")) return;
        var t = one(".mtitle", cat);
        if (!t) return;
        var name = t.getAttribute("data-ghost") || tx(t),
          k = fold(name),
          x = info[k];
        cat.setAttribute("data-av", "1");
        cat.classList.add("av-cat");
        cat.classList.add("av-cat-" + k.replace(/[^a-z]+/g, "-"));
        if (x) {
          t.setAttribute("data-kick", x[0]);
          var c = one(".mback_center", cat) || t.parentNode;
          if (c) c.setAttribute("data-k", x[1]);
        }
      });
    }
    /* sezioni: motivo della fascia in alto */
    function cards() {
      var S = C.sections || {};
      all("li.wg-card").forEach(function (li) {
        if (li.getAttribute("data-av")) return;
        li.setAttribute("data-av", "1");
        var cfg = S[li.id] || {};
        li.classList.add("av-pat-" + (cfg.pat || "lattice"));
      });
    }
    /* pagina di una sezione: colore della sezione nella testata */
    function page() {
      if (d.body.id !== "forum" && d.body.id !== "topic") return;
      var S = C.sections || {},
        f = "";
      all("ul.nav a").forEach(function (a) {
        var m = (a.getAttribute("href") || "").match(/[?&]f=([0-9]+)/);
        if (m) f = m[1];
      });
      var m = location.search.match(/[?&]f=([0-9]+)/);
      if (m) f = m[1];
      var cfg = S["f" + f];
      if (cfg && cfg.acc) {
        d.documentElement.style.setProperty("--sec-acc", cfg.acc);
        d.body.classList.add("av-sec-" + (cfg.pat || "lattice"));
      }
    }
    /* pulsante giorno / notte nella barra in alto: sole di giorno, luna di notte */
    function themeBtn() {
      var b = one(".wg-topbar .al-theme button");
      if (!b || b.getAttribute("data-av")) return;
      b.setAttribute("data-av", "1");
      b.title = "Giorno / notte";
      b.setAttribute("aria-label", "Giorno / notte");
      b.innerHTML =
        '<svg class="av-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="av-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
    }
    /* barra in alto: i menu si aprono con un clic, in un pannello a tutta pagina */
    var PK = {
      account: ["A", "Il mio account"],
      msg: ["M", "Messenger"],
      disc: ["D", "Discussioni"],
      admin: ["A", "Amministrazione"],
      mod: ["M", "Moderazione"],
      users: ["U", "Utenti"],
      ff: ["F", "Utenti e ForumFree"],
    };
    var PI = {
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
      edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
      img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
      up: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
      key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
      out: '<path d="M15 4h4v16h-4"/><path d="M10 17l5-5-5-5M15 12H3"/>',
      bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
      talk: '<path d="M4 5h16v11H9l-5 4z"/>',
      fire: '<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5"/>',
      folder: '<path d="M3 6h7l2 2h9v11H3z"/>',
      box: '<path d="M3 7h18v13H3zM3 7l2-3h14l2 3M10 12h4"/>',
      book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>',
      lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
      pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      move: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
      users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/><path d="M16 4a3.5 3.5 0 0 1 0 7M19 14a5 5 0 0 1 3 5v1"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
      star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
      check: '<path d="M5 12l5 5 9-10"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      grid: '<rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/><rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/>',
      dot: '<path d="M12 7l5 5-5 5-5-5z"/>',
    };
    var PW = [
      [/esci|logout/, "out"],
      [/password/, "key"],
      [/avatar|album|logo|immagin|emotic/, "img"],
      [/upload/, "up"],
      [/firma|modifica (profilo|titolo|nome)|modifica$/, "edit"],
      [/profilo|utente|convalida/, "user"],
      [/impostaz|opzion|colori|skin|codice|script|grafica|tabs|men[uù]/, "gear"],
      [/email|newsletter|messagg|invia|rubrica/, "mail"],
      [/notific/, "bell"],
      [/attive|popolari/, "fire"],
      [/cartell|archivi/, "folder"],
      [/chiudi|apri discus|blocca/, "lock"],
      [/rilievo|annuncio|importante/, "pin"],
      [/spost|trasferisc|unisci|dividi/, "move"],
      [/elimin|cancell|ban\b/, "trash"],
      [/gruppi|staff|utenti|membri|livelli/, "users"],
      [/cerca|search/, "search"],
      [/online/, "eye"],
      [/preferit|top /, "star"],
      [/forumfree|crea il tuo|mobile|app|blog|forum/, "globe"],
      [/lette|approva/, "check"],
      [/discussion|post|iscrizion|sezion/, "talk"],
      [/pagine|wiki|guida|aiuto|categorie|regolam/, "book"],
    ];
    function pico(label) {
      var f = fold(label),
        k = "dot";
      for (var i = 0; i < PW.length; i++)
        if (PW[i][0].test(f)) {
          k = PW[i][1];
          break;
        }
      return '<svg viewBox="0 0 24 24" aria-hidden="true">' + PI[k] + "</svg>";
    }
    function esc(x) {
      return String(x == null ? "" : x).replace(/[&<>"']/g, function (ch) {
        return "&#" + ch.charCodeAt(0) + ";";
      });
    }
    function kindOf(li) {
      var a = one(":scope > a", li);
      if (!a) return "";
      var t = fold(a.getAttribute("title") || "") + " " + fold(tx(a));
      if (li.parentNode && li.parentNode.classList.contains("left") && li === li.parentNode.firstElementChild) return "account";
      if (/messenger/.test(t)) return "msg";
      if (/amministraz/.test(t)) return "admin";
      if (/moderaz/.test(t)) return "mod";
      if (/^ ?discussioni\b/.test(t) && li.parentNode.classList.contains("left")) return "disc";
      if (li.classList.contains("icon") && !li.classList.contains("help")) return one('a[href*="act=Members"]', li) ? "users" : "ff";
      return "";
    }
    var POP = null,
      PLAST = null;
    function closePop() {
      if (!POP) return;
      POP.classList.remove("is-open");
      d.body.classList.remove("av-pop-on");
      var p = POP;
      setTimeout(function () {
        if (p.parentNode && !p.classList.contains("is-open")) p.parentNode.removeChild(p);
      }, 220);
      POP = null;
      if (PLAST && PLAST.focus) PLAST.focus();
    }
    function openPop(li, kind, trigger) {
      closePop();
      var ul = one(":scope > ul", li),
        top = one(":scope > a", li);
      if (!ul) return;
      var info = PK[kind] || ["\u2726", tx(top)];
      var groups = [{ h: "", items: [] }],
        links = [];
      function add(a, label) {
        links.push(a);
        groups[groups.length - 1].items.push(
          '<a class="av-pop-i" href="' +
            esc(/^javascript:/i.test(a.getAttribute("href") || "") ? "#" : a.getAttribute("href") || "#") +
            '"' +
            (a.target ? ' target="' + esc(a.target) + '" rel="noopener"' : "") +
            ' data-i="' +
            (links.length - 1) +
            '"><i>' +
            pico(label) +
            "</i><span>" +
            esc(label) +
            "</span></a>",
        );
      }
      var th = top && (top.getAttribute("href") || "");
      if (th && !/^(#|javascript:)/i.test(th) && (kind === "account" || kind === "msg")) add(top, kind === "account" ? "Il mio profilo" : "Apri il Messenger");
      function walk(u) {
        all(":scope > li", u).forEach(function (x) {
          var sub = one(":scope > ul", x),
            a = one(":scope > a", x),
            label = a ? tx(a) : tx(x);
          if (sub) {
            groups.push({ h: label || "", items: [] });
            all("a", sub).forEach(function (s) {
              if (tx(s)) add(s, tx(s));
            });
            groups.push({ h: "", items: [] });
            return;
          }
          if (a && label) {
            add(a, label);
            return;
          }
          if (label) groups.push({ h: label, items: [] });
          else if (groups[groups.length - 1].items.length) groups.push({ h: "", items: [] });
        });
      }
      var uli = kind === "ff" ? one(".wg-topbar li.av-m-users") : null,
        uul = uli && one(":scope > ul", uli);
      if (kind === "users" || uul) {
        if (uul) groups[0].h = "Utenti";
        var on = d.createElement("a");
        on.setAttribute("href", "/?act=Online");
        add(on, "Chi \u00e8 online");
      }
      if (uul) {
        walk(uul);
        groups.push({ h: "ForumFree", items: [] });
      }
      walk(ul);
      var who = kind === "account" ? tx(one(".nick", top)) : "",
        ava = kind === "account" ? one(".avatar img", top) : null;
      var h =
        '<div class="av-pop-bg" data-x="1"></div><div class="av-pop-card" role="dialog" aria-modal="true" aria-labelledby="av-pop-t"><span class="av-pop-ghost" aria-hidden="true">' +
        info[0] +
        '</span><i class="av-pop-rod"></i><header class="av-pop-h">' +
        (ava ? '<span class="av-pop-ava"><img src="' + esc(ava.getAttribute("src")) + '" alt=""></span>' : "") +
        '<span class="av-pop-seal" aria-hidden="true">' +
        info[0] +
        '</span><div class="av-pop-tt"><small>Crystal Tokyo · ' +
        esc(info[1]) +
        '</small><h2 id="av-pop-t">' +
        esc(who || info[1]) +
        '</h2></div><button type="button" class="av-pop-x" data-x="1" aria-label="Chiudi">×</button></header><div class="av-pop-body">';
      groups.forEach(function (g) {
        if (!g.items.length) return;
        h += '<section class="av-pop-g">' + (g.h ? "<h3>" + esc(g.h) + "</h3>" : "") + '<div class="av-pop-grid">' + g.items.join("") + "</div></section>";
      });
      h += '</div><i class="av-pop-rod av-pop-rod-b"></i></div>';
      var p = d.createElement("div");
      p.className = "av-pop av-pop-" + kind;
      p.innerHTML = h;
      d.body.appendChild(p);
      POP = p;
      PLAST = trigger;
      d.body.classList.add("av-pop-on");
      p.addEventListener("click", function (e) {
        var x = e.target.closest("[data-x]");
        if (x) {
          e.preventDefault();
          closePop();
          return;
        }
        var it = e.target.closest(".av-pop-i");
        if (!it) return;
        var orig = links[+it.getAttribute("data-i")];
        if (!orig) return;
        var hr = orig.getAttribute("href") || "",
          special = !hr || /^(#|javascript:)/i.test(hr) || orig.getAttribute("onclick");
        if (special || !(e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1)) {
          if (special) {
            e.preventDefault();
            closePop();
            setTimeout(function () {
              orig.click();
            }, 30);
          }
        }
      });
      requestAnimationFrame(function () {
        p.classList.add("is-open");
        var f = one(".av-pop-i", p);
        if (f) f.focus();
      });
    }
    function menus() {
      all(".wg-topbar .menuwrap li.menu, .menuwrap li.menu").forEach(function (li) {
        if (li.getAttribute("data-avm")) return;
        var kind = kindOf(li),
          top = one(":scope > a", li);
        if (!kind || !top || !one(":scope > ul", li)) return;
        li.setAttribute("data-avm", kind);
        li.classList.add("av-m", "av-m-" + kind);
        top.setAttribute("aria-haspopup", "dialog");
        if (kind === "ff") {
          top.removeAttribute("title");
          top.setAttribute("data-av-tip", PK.ff[1]);
          top.setAttribute("aria-label", PK.ff[1]);
        } else if (!top.getAttribute("title")) top.setAttribute("title", (PK[kind] || [])[1] || tx(top));
        top.addEventListener(
          "click",
          function (e) {
            e.preventDefault();
            e.stopPropagation();
            openPop(li, kind, top);
          },
          true,
        );
      });
      all(".wg-topbar ul.right>li.wg-nav>a").forEach(function (a) {
        var l = tx(one(".wg-nav-label", a)) || tx(a);
        a.removeAttribute("title");
        a.removeAttribute("data-av-tip");
        if (l) a.setAttribute("aria-label", l);
      });
      all(".wg-topbar ul.left>li.menu>a").forEach(function (a) {
        if (a.getAttribute("title") || a.getAttribute("data-av-tip") || a.classList.contains("al-tt-btn") || a.classList.contains("al-cal-btn")) return;
        var l = (tx(one(".wg-nav-label", a)) || tx(a)).replace(/[0-9]+/g, "").trim();
        if (l) {
          a.setAttribute("title", l);
          if (!a.getAttribute("aria-label")) a.setAttribute("aria-label", l);
        }
      });
      var ffl = one(".wg-topbar ul.right>li.av-m-ff:not(.rss)");
      if (ffl)
        all(".wg-topbar ul.right>li").forEach(function (x) {
          var c = x.classList;
          if (
            c.contains("wg-nav") ||
            c.contains("av-m") ||
            c.contains("al-theme") ||
            c.contains("av-m-x") ||
            c.contains("login") ||
            one("form", x) ||
            getComputedStyle(x).display === "none"
          )
            return;
          c.add("av-m-x");
          ffl.parentNode.insertBefore(x, ffl.nextSibling);
        });
      if (!d.body.getAttribute("data-avm")) {
        d.body.setAttribute("data-avm", "1");
        d.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && POP) closePop();
        });
      }
    }
    /* suggerimenti al passaggio del mouse, nello stile del pannello a destra (al posto di quelli grigi del browser) */
    var TIP = null,
      TNO = ".wg-topbar li.wg-nav a, .wg-topbar li.al-tt-li a, .wg-topbar .al-tt-btn, .wg-topbar li.al-cal-li a",
      TSEL =
        ".wg-topbar [title], .wg-topbar ul.left>li.menu>a, .wg-topbar [data-av-tip], .al3-ns [title], .al3-ns [data-av-tip], .al3-pbar [title], .al3-pbar [data-av-tip], .al3-tools [title]";
    function tipShow(t) {
      if (t.matches(TNO)) {
        t.removeAttribute("title");
        t.removeAttribute("data-av-tip");
        return;
      }
      var s = t.getAttribute("title");
      if (s) {
        t.setAttribute("data-av-tip", s);
        t.removeAttribute("title");
        if (!t.getAttribute("aria-label")) t.setAttribute("aria-label", s);
      }
      s = t.getAttribute("data-av-tip") || (t.closest(".wg-topbar") ? t.getAttribute("aria-label") : "");
      if (!s) return;
      if (!TIP) {
        TIP = d.createElement("div");
        TIP.className = "av-tip";
        TIP.setAttribute("role", "tooltip");
        d.body.appendChild(TIP);
      }
      var p = s.split("|");
      TIP.innerHTML = esc(p[0]) + (p[1] ? "<small>" + esc(p.slice(1).join(" ")) + "</small>" : "");
      TIP.classList.add("is-on");
      var r = t.getBoundingClientRect(),
        w = TIP.offsetWidth,
        h = TIP.offsetHeight,
        x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8),
        y = t.closest(".wg-topbar") ? r.top + r.height / 2 + 23 : r.bottom + 10;
      if (y + h > innerHeight - 8) y = r.top - h - 10;
      TIP.style.left = Math.round(x) + "px";
      TIP.style.top = Math.round(y) + "px";
    }
    function tips() {
      if (d.documentElement.getAttribute("data-avtip")) return;
      d.documentElement.setAttribute("data-avtip", "1");
      d.addEventListener(
        "mouseover",
        function (e) {
          var t = e.target.closest && e.target.closest(TSEL);
          if (t) tipShow(t);
        },
        true,
      );
      d.addEventListener(
        "focusin",
        function (e) {
          var t = e.target.closest && e.target.closest(TSEL);
          if (t && t.matches && t.matches(":focus-visible")) tipShow(t);
        },
        true,
      );
      function hide(e) {
        var t = e.target.closest && e.target.closest("[data-av-tip]");
        if (!t || !TIP) return;
        if (e.relatedTarget && t.contains(e.relatedTarget)) return;
        TIP.classList.remove("is-on");
      }
      d.addEventListener("mouseout", hide, true);
      d.addEventListener("focusout", hide, true);
      window.addEventListener(
        "scroll",
        function () {
          if (TIP) TIP.classList.remove("is-on");
        },
        { passive: true },
      );
    }
    /* Messenger: lettura di un messaggio come una lettera (mittente in testa, testo a tutta larghezza) */
    function msgView() {
      var b = d.body;
      if (!b || b.id !== "msg" || !b.classList.contains("code-03")) return;
      all("li.post").forEach(function (li) {
        if (li.getAttribute("data-avmv")) return;
        var tb = one(":scope > table", li);
        if (!tb) return;
        li.setAttribute("data-avmv", "1");
        li.classList.add("av-mv");
        var nick = one(".nick a", li),
          img = one("td.left .avatar img", li),
          g = tx(one(".u_group dd", li)),
          ps = tx(one(".u_posts dd", li)),
          jn = tx(one(".u_joined dd", li)),
          when = tx(one(".when", li)).replace(/^inviato il\s*/i, ""),
          btn = one("tr.top .mini_buttons.rt", li);
        if (/^(utente|member)$/i.test(g)) g = "Nuovo arrivato";
        var h = d.createElement("div");
        h.className = "av-mv-head";
        h.innerHTML =
          '<a class="av-mv-ava"' +
          (nick ? ' href="' + esc(nick.getAttribute("href") || "#") + '"' : "") +
          ">" +
          (img ? '<img src="' + esc(img.getAttribute("src")) + '" alt="">' : "<span>" + esc((tx(nick) || "?").charAt(0)) + "</span>") +
          '</a><div class="av-mv-who"><small class="av-mv-k">Da</small>' +
          (nick ? '<a href="' + esc(nick.getAttribute("href") || "#") + '">' + esc(tx(nick)) + "</a>" : "<b>" + esc("Utente") + "</b>") +
          "<small>" +
          esc([g, ps ? ps + " messaggi" : "", jn ? "iscritto il " + jn : ""].filter(Boolean).join(" · ")) +
          '</small></div><div class="av-mv-side"><span class="av-mv-when">' +
          esc(when) +
          "</span></div>";
        if (btn) one(".av-mv-side", h).appendChild(btn);
        li.insertBefore(h, tb);
      });
    }
    /* utenti collegati: una scheda per persona (ritratto, personaggio, dove si trova, da quanto) */
    function onlineView() {
      var b = d.body;
      if (!b || b.id !== "online") return;
      var list = one(".online ol.big_list") || one("ol.big_list");
      if (!list || list.getAttribute("data-avon")) return;
      list.setAttribute("data-avon", "1");
      list.classList.add("av-on-list");
      var GRP = { gruppo1: "Staff", gruppo2: "Giocatore", gruppo3: "Lettore" },
        MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
        PIN =
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/></svg>';
      function ago(t) {
        if (!t) return "";
        var m = Math.round((Date.now() - t) / 6e4),
          x = new Date(t);
        if (m < 1) return "adesso";
        if (m < 60) return m + " min fa";
        return "alle " + x.getHours() + ":" + ("0" + x.getMinutes()).slice(-2);
      }
      var nu = 0,
        ng = 0;
      all(":scope > li", list).forEach(function (li) {
        var mid = (li.className.match(/\bbox_m(\d+)/) || [])[1] || "",
          nick = one(".bb .nick a", li),
          img = one(".aa img", li),
          dev = one(".bb .nick div", li),
          what = one(".yy .what", li),
          wl = what ? one("a", what) : null,
          whenEl = one(".yy .when", li),
          mp = one(".zz .mini_buttons a", li);
        if (mid) nu++;
        else ng++;
        var g = "";
        if (nick)
          Object.keys(GRP).forEach(function (k) {
            if (nick.classList.contains(k)) g = k;
          });
        var doing = what
            ? tx(what)
                .replace(wl ? tx(wl) : "\u0000", "")
                .replace(/[:\s]+$/, "")
            : "",
          t = whenEl ? (W.parseWhen ? W.parseWhen(tx(whenEl)) : 0) : 0,
          name = nick ? tx(nick) : tx(one(".bb .nick", li)) || "Visitatore";
        var c = d.createElement("div");
        c.className = "av-on-card" + (mid ? "" : " is-guest") + (li.classList.contains("box_mine") ? " is-me" : "") + (g ? " av-on-" + g : "");
        c.innerHTML =
          (mid
            ? '<a class="av-on-pic" href="' +
              esc(nick.getAttribute("href") || "#") +
              '" tabindex="-1" aria-hidden="true">' +
              (img ? '<img src="' + esc(img.getAttribute("src")) + '" alt="" loading="lazy">' : "<span>" + esc(name.charAt(0)) + "</span>") +
              "</a>"
            : '<span class="av-on-pic av-on-guest" aria-hidden="true">\u2726</span>') +
          '<div class="av-on-id">' +
          (mid
            ? '<a class="av-on-name" href="' + esc(nick.getAttribute("href") || "#") + '">' + esc(name) + "</a>"
            : '<b class="av-on-name">' + esc(/^\s*$/.test(name) ? "Visitatore" : name) + "</b>") +
          '<small class="av-on-sub">' +
          (g ? '<em class="av-on-g">' + GRP[g] + "</em>" : "") +
          '<span class="av-on-pl"></span></small></div>' +
          (mp && mid
            ? '<a class="av-on-mp" href="' +
              esc(mp.getAttribute("href") || "#") +
              '" aria-label="Scrivi un messaggio a ' +
              esc(name) +
              '" data-av-tip="Messaggio">' +
              MAIL +
              "</a>"
            : "") +
          '<div class="av-on-act">' +
          PIN +
          '<span class="av-on-doing">' +
          esc(doing || "In giro per il forum") +
          (wl ? ' <a href="' + esc(wl.getAttribute("href") || "#") + '">' + esc(tx(wl)) + "</a>" : "") +
          "</span>" +
          (t ? '<time title="' + esc(tx(whenEl)) + '">' + ago(t) + "</time>" : "") +
          "</div>" +
          (dev && tx(dev) ? '<small class="av-on-dev" title="Visibile solo allo staff">' + esc(tx(dev)) + "</small>" : "");
        li.classList.add("av-on-li");
        li.insertBefore(c, li.firstChild);
        if (mid && W.getChar)
          Promise.resolve(W.getChar(mid))
            .then(function (ch) {
              ch = ch || {};
              if (ch.nome && ch.nome !== name) {
                var n = one(".av-on-name", c);
                n.textContent = ch.nome;
                one(".av-on-pl", c).textContent = "Interpretato da " + name;
              }
              if (ch.ritratto) {
                var p = one(".av-on-pic", c);
                p.innerHTML = '<img src="' + esc(ch.ritratto) + '" alt="" loading="lazy">';
              }
            })
            .catch(function () {});
      });
      var bar = one(".online .title.bottom") || one(".title.bottom");
      var head = d.createElement("div");
      head.className = "av-on-head";
      head.innerHTML =
        '<p class="av-on-count"><b>' +
        nu +
        "</b> " +
        (nu === 1 ? "utente" : "utenti") +
        (ng ? " · <b>" + ng + "</b> " + (ng === 1 ? "visitatore" : "visitatori") : "") +
        "</p>";
      if (bar) head.appendChild(bar);
      list.parentNode.insertBefore(head, list);
    }
    /* gruppi di sezioni in homepage: quando si chiudono e riaprono, ForumFree riscrive la classe del gruppo
   (solo "skin_tbl box_minus/box_plus") e la grafica si perde; qui le nostre classi vengono rimesse subito */
    function keepCats() {
      if (!window.MutationObserver) return;
      var skip = { skin_tbl: 1, box_minus: 1, box_plus: 1, nascosta: 1 };
      var mo = new MutationObserver(function (ms) {
        ms.forEach(function (m) {
          var el = m.target,
            miss = String(m.oldValue || "")
              .split(/\s+/)
              .filter(function (c) {
                return c && !skip[c] && !el.classList.contains(c);
              });
          if (miss.length) el.classList.add.apply(el.classList, miss);
        });
      });
      all("ul.board>li.skin_tbl[id]").forEach(function (li) {
        if (li.getAttribute("data-avkeep")) return;
        li.setAttribute("data-avkeep", "1");
        mo.observe(li, { attributes: true, attributeFilter: ["class"], attributeOldValue: true });
      });
    }
    function boot() {
      [keepCats, cats, cards, page, themeBtn, menus, tips, msgView, onlineView].forEach(function (fn) {
        W.safe(fn);
      });
      setTimeout(function () {
        W.safe(cats);
        W.safe(cards);
        W.safe(themeBtn);
      }, 800);
      setTimeout(function () {
        W.safe(themeBtn);
        W.safe(menus);
      }, 2000);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();

/* ===== OLTRE LA FOSCHIA - CALENDARIO: giocate in corso, turni, eventi e assenze =====
   Si apre dall'icona accanto a "Tocca a te" (o con #calendario nell'indirizzo).
   Legge i dati solo quando si preme Aggiorna, e solo dall'API di ForumFree (api.php): nessuna pagina
   viene aperta, quindi le visite delle discussioni non cambiano. Le sezioni si rileggono solo se hanno
   messaggi nuovi, le discussioni solo se e' cambiato il numero di risposte e se le hai gia' lette
   (cosi' il segno "nuovo" resta finche' non le apri tu). In memoria, solo nel browser di chi lo usa:
   id delle discussioni, titoli, id di chi ha scritto e date dei messaggi, date delle assenze.
   - Ogni turno dura C.turnDays giorni (7) dall'ultimo messaggio; tocca a chi aspetta da piu' tempo.
   - Eventi: discussioni di gioco con il titolo che comincia per [Evento] (date facoltative nel titolo).
   - Assenze: messaggi nel topic C.absenceTopic, es. "Assente dal 10/12 al 15/12"; i giorni di assenza
     di chi deve rispondere spostano la scadenza in avanti. */
(function () {
  function run(W) {
    if (W.alCalDone) return;
    W.alCalDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc;
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var ME = String((W.myId && W.myId()) || "");
    if (!ME) return;
    var GAME = (C.turnSections || []).map(String),
      SKIP = (C.turnSkip || []).map(String),
      DAY = 864e5,
      TURN = +(C.turnDays || 7),
      WIN = 12,
      ACTIVE = 45,
      MAXS = 8,
      MAXT = 12,
      KEY = "al-cal1",
      CID = String(C.forumId || "1090762");
    var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
      GG = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"],
      GW = ["domenica", "luned\u00ec", "marted\u00ec", "mercoled\u00ec", "gioved\u00ec", "venerd\u00ec", "sabato"];
    var ICO =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></svg>';
    function dec(h) {
      var t = d.createElement("textarea");
      t.innerHTML = String(h || "");
      return t.value;
    }
    function day0(t) {
      var x = new Date(t);
      x.setHours(0, 0, 0, 0);
      return x.getTime();
    }
    function dm(t) {
      var x = new Date(t);
      return x.getDate() + "/" + (x.getMonth() + 1);
    }
    function when(s) {
      return W.parseWhen(String(s || "").replace(/^\s*inviato il\s*/i, "")) || 0;
    }
    function aj(u) {
      return fetch(u + "&cookie=1", { credentials: "same-origin" }).then(function (r) {
        if (!r.ok) throw new Error("api " + r.status);
        return r.json();
      });
    }
    function plain(h) {
      var x = new DOMParser().parseFromString(String(h || ""), "text/html");
      return String(x.body ? x.body.textContent : "")
        .replace(/\s+/g, " ")
        .trim();
    }
    function msgs(j) {
      return ((j && j.messages) || [])
        .map(function (m) {
          var u = (m && m.user) || {},
            i = (m && m.info) || {};
          return m && m.id && u.id ? { id: String(m.id), m: String(u.id), t: Date.parse(i.date || "") || 0, c: m.content } : null;
        })
        .filter(Boolean);
    }
    function load() {
      var o = null;
      try {
        o = JSON.parse(localStorage.getItem(KEY) || "null");
      } catch (e) {}
      return o && o.v === 1 ? o : { v: 1, api: null, sec: {}, top: {}, abs: null };
    }
    function save(o) {
      try {
        var keep = {};
        Object.keys(o.sec).forEach(function (f) {
          (o.sec[f].rows || []).forEach(function (r) {
            keep[r.t] = 1;
          });
        });
        Object.keys(o.top).forEach(function (t) {
          if (!keep[t]) delete o.top[t];
        });
        localStorage.setItem(KEY, JSON.stringify(o));
      } catch (e) {}
    }
    /* ----- date scritte a mano: 10/12, 10/12/2026, 10 dicembre, "dal 10 al 15/12" ----- */
    function mon(w) {
      w = String(w || "")
        .toLowerCase()
        .slice(0, 3);
      for (var i = 0; i < 12; i++) if (MESI[i].slice(0, 3) === w) return i;
      return -1;
    }
    function dates(t, ref) {
      var out = [],
        R = new Date(ref || Date.now()),
        m;
      t = String(t || "").replace(
        /\bdal\s+(\d{1,2})\s+al\s+(\d{1,2})((?:\s*[\/.\-]\s*\d{1,2}(?:[\/.\-]\d{2,4})?)|(?:\s+[a-z\u00e0-\u00f9]{3,}))/gi,
        "dal $1$3 al $2$3",
      );
      var re = /\b(\d{1,2})(?:\s*[\/.\-]\s*(\d{1,2})(?:[\/.\-](\d{2,4}))?|\s+([a-z]{3,9})\.?(?:\s+(\d{4}))?)/gi;
      while ((m = re.exec(t))) {
        var dd = +m[1],
          mm = m[2] ? +m[2] - 1 : mon(m[4]),
          yy = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : m[5] ? +m[5] : 0;
        if (mm < 0 || mm > 11 || dd < 1 || dd > 31) continue;
        var y = yy || R.getFullYear(),
          x = new Date(y, mm, dd).getTime();
        if (!yy && x < (ref || Date.now()) - 60 * DAY) x = new Date(y + 1, mm, dd).getTime();
        out.push(x);
      }
      return out;
    }
    function isEvent(ti) {
      return /^\s*[\[(]\s*evento\b|^\s*evento\s*[:\-\u2013\u2014]/i.test(String(ti || ""));
    }
    function evTitle(ti) {
      return (
        String(ti || "")
          .replace(/^\s*[\[(]\s*evento\s*[\])]?\s*[:\-\u2013\u2014]?\s*/i, "")
          .replace(/^\s*evento\s*[:\-\u2013\u2014]\s*/i, "")
          .replace(/\s*[(\[]\s*\d{1,2}[^)\]]*[)\]]\s*$/, "") || ti
      );
    }
    /* ----- turni (stessa regola di "Tocca a te") ----- */
    function merge(a, b) {
      var by = {};
      (a || []).concat(b || []).forEach(function (x) {
        if (x && x[2]) by[x[2]] = x;
      });
      return Object.keys(by)
        .map(function (k) {
          return by[k];
        })
        .sort(function (x, y) {
          return +x[2] - +y[2];
        });
    }
    function turnOf(seq) {
      var w = seq
          .filter(function (x) {
            return SKIP.indexOf(String(x[0])) < 0;
          })
          .slice(-WIN),
        last = {};
      w.forEach(function (x, i) {
        last[x[0]] = i;
      });
      var order = Object.keys(last).sort(function (a, b) {
        return last[a] - last[b];
      });
      return { order: order, next: order.length > 1 ? order[0] : "", solo: order.length < 2 };
    }
    function awayAt(abs, mid, t) {
      for (var i = 0; i < abs.length; i++) {
        var x = abs[i];
        if (x.m === mid && t >= x.a && t <= x.b) return x;
      }
      return null;
    }
    function due(lt, mid, abs) {
      var end = lt + TURN * DAY,
        used = {},
        frozen = 0,
        again = true,
        n = 0;
      while (again && n++ < 12) {
        again = false;
        abs.forEach(function (x, i) {
          if (used[i] || x.m !== mid) return;
          var s = Math.max(x.a, lt),
            e = Math.min(x.b, end);
          if (e > s) {
            used[i] = 1;
            end += e - s;
            frozen += e - s;
            again = true;
          }
        });
      }
      return { end: end, frozen: frozen };
    }
    /* ----- caricamento ----- */
    function api(o) {
      return aj("/api.php?cid=" + CID)
        .then(function (j) {
          var s = {},
            k = {};
          (function walk(list) {
            (list || []).forEach(function (x) {
              var id = String(x.id || "");
              if (id) {
                var lt = x.lastTopic || {},
                  v = {
                    n: dec(x.name || ""),
                    d: lt.date ? Date.parse(lt.date) : 0,
                    c: +(x.topics || 0),
                    k: +(x.topics || 0) + "/" + +(x.replies || 0) + "@" + (lt.date || ""),
                  };
                k[id] = v.k;
                if (GAME.indexOf(id) > -1) s[id] = v;
              }
              walk(x.subsections || x.sections);
            });
          })(j.sections);
          o.api = { t: Date.now(), s: s, k: k };
          return s;
        })
        .catch(function () {
          return (o.api && o.api.s) || {};
        });
    }
    function sections(o, s) {
      var now = Date.now(),
        ids = Object.keys(s)
          .filter(function (f) {
            return s[f].d ? s[f].d > now - ACTIVE * DAY : s[f].c > 0;
          })
          .sort(function (a, b) {
            return s[b].d - s[a].d || s[b].c - s[a].c;
          }),
        todo = ids
          .filter(function (f) {
            var c = o.sec[f];
            return !c || c.k !== s[f].k;
          })
          .slice(0, MAXS);
      Object.keys(o.sec).forEach(function (f) {
        if (ids.indexOf(f) < 0) delete o.sec[f];
      });
      return Promise.all(
        todo.map(function (f) {
          return aj("/api.php?f=" + f)
            .then(function (j) {
              o.sec[f] = { k: s[f].k, n: s[f].n, rows: rowsOf(j) };
            })
            .catch(function () {});
        }),
      ).then(function () {
        return ids;
      });
    }
    function topics(o, ids) {
      var now = Date.now(),
        list = [];
      ids.forEach(function (f) {
        var c = o.sec[f];
        if (!c) return;
        (c.rows || []).forEach(function (r) {
          if (r.x) return;
          var ev = isEvent(r.ti),
            span = ev ? dates(r.ti, r.lt) : [];
          if ((r.lt || 0) < now - ACTIVE * DAY && !(span.length && span[span.length - 1] > now)) return;
          list.push({ f: f, sn: c.n, r: r });
        });
      });
      list.sort(function (a, b) {
        return (b.r.lt || 0) - (a.r.lt || 0);
      });
      var todo = list
        .filter(function (x) {
          var c = o.top[x.r.t];
          return (!c || c.n !== x.r.n) && !x.r.u;
        })
        .slice(0, MAXT);
      return Promise.all(
        todo.map(function (x) {
          var tot = x.r.n + 1,
            got = [];
          function pg(st, k) {
            return aj("/api.php?t=" + x.r.t + (st ? "&st=" + st : "")).then(function (j) {
              var ms = msgs(j);
              got = got.concat(ms);
              if (ms.length && st + ms.length < tot && k < 2) return pg(st + ms.length, k + 1);
            });
          }
          return pg(Math.max(0, tot - 15), 0)
            .then(function () {
              var old = (o.top[x.r.t] || {}).p || [];
              o.top[x.r.t] = {
                n: x.r.n,
                p: merge(
                  old,
                  got.map(function (q) {
                    return [q.m, q.t, q.id];
                  }),
                ).slice(-30),
              };
            })
            .catch(function () {});
        }),
      ).then(function () {
        return list;
      });
    }
    function absences(o) {
      var id = String(C.absenceTopic || "");
      if (!id) return P([]);
      var A = o.abs,
        K = (o.api && o.api.k) || {};
      if (A && A.id === id && A.f && A.k && K[A.f] === A.k) return P(A.l);
      var all = [],
        info = {};
      function pg(st, k) {
        return aj("/api.php?t=" + id + (st ? "&st=" + st : "")).then(function (j) {
          if (j.info) info = j.info;
          var ms = msgs(j);
          all = all.concat(ms);
          var tot = +(info.replies || 0) + 1,
            nx = st + ms.length;
          if (!st && nx < tot - 45) nx = tot - 45;
          if (ms.length && nx < tot && k < 4) return pg(nx, k + 1);
        });
      }
      return pg(0, 0)
        .then(function () {
          var map = {},
            seen = {},
            sp = String(info.start_pid || "");
          all
            .sort(function (a, b) {
              return a.t - b.t;
            })
            .forEach(function (q) {
              if (seen[q.id] || q.id === sp) return;
              seen[q.id] = 1;
              var m = q.m,
                t0 = q.t || Date.now(),
                t = plain(q.c);
              if (!t || /GG\/MM/i.test(t)) return;
              if (/rientrat|tornat|sono di nuovo|fine (dell')?assenza|annull/i.test(t)) {
                (map[m] || []).forEach(function (p) {
                  if (p[1] > t0) p[1] = t0;
                });
                return;
              }
              var ds = dates(t, t0),
                a,
                z;
              if (!ds.length && !/\bassent|\bvia\b|vacanz|ferie|impegn|\bpausa|non (ci )?sar[o\u00f2]|non potr[o\u00f2]|\bfuori\b|lontan|\bgiorn/i.test(t))
                return;
              if (ds.length > 1) {
                a = ds[0];
                z = ds[ds.length - 1];
              } else if (ds.length === 1) {
                if (/\b(dal|da|a partire)\b/i.test(t) && !/\bfino\b/i.test(t)) {
                  a = ds[0];
                  z = ds[0] + 6 * DAY;
                } else {
                  a = day0(t0);
                  z = ds[0];
                }
              } else {
                a = day0(t0);
                var nd = t.match(/\b(\d{1,2})\s+giorn/i);
                z = a + ((nd ? Math.max(1, +nd[1]) : 7) - 1) * DAY;
              }
              if (z < a) {
                var k = a;
                a = z;
                z = k;
              }
              (map[m] = map[m] || []).push([day0(a), day0(z) + DAY - 1]);
            });
          var l = [];
          Object.keys(map).forEach(function (m) {
            map[m].forEach(function (p) {
              if (p[1] > p[0]) l.push({ m: m, a: p[0], b: p[1] });
            });
          });
          var f = String(info.section_id || "");
          o.abs = { id: id, f: f, k: K[f] || "", l: l };
          return l;
        })
        .catch(function () {
          return (o.abs && o.abs.l) || [];
        });
    }
    function rowsOf(j) {
      return (j.threads || []).map(function (x) {
        var i = x.info || {},
          n = i.stats || {},
          a = i.start || {},
          z = i.last || {};
        return {
          t: String(x.id),
          ti: dec(x.title || ""),
          st: String(a.id || ""),
          lw: String(z.id || ""),
          lt: Date.parse(z.date || "") || 0,
          n: +(n.replies || 0),
          x: /clos|chius/i.test(String(i.status || "")) ? 1 : 0,
          u: +(i.unread || 0) ? 1 : 0,
        };
      });
    }
    function done(o) {
      var id = String(C.doneSection || ""),
        K = (o.api && o.api.k) || {};
      if (!id) return P();
      var c = o.done;
      if (c && c.k && c.k === K[id]) return P();
      return aj("/api.php?f=" + id)
        .then(function (j) {
          o.done = { k: K[id] || "", n: dec((j.info && j.info.name) || "Giocate concluse"), rows: rowsOf(j).slice(0, 30) };
        })
        .catch(function () {});
    }
    function doneList(o) {
      var list = [],
        seen = {};
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          if (r.x && !seen[r.t]) {
            seen[r.t] = 1;
            list.push({ f: f, sn: o.sec[f].n, r: r });
          }
        });
      });
      if (o.done)
        (o.done.rows || []).forEach(function (r) {
          if (!seen[r.t]) {
            seen[r.t] = 1;
            list.push({ f: String(C.doneSection || ""), sn: o.done.n, r: r });
          }
        });
      return list
        .sort(function (a, b) {
          return (b.r.lt || 0) - (a.r.lt || 0);
        })
        .slice(0, 30)
        .map(function (x) {
          var r = x.r,
            tp = o.top[r.t],
            parts = [];
          (tp ? tp.p : []).concat([[r.st], [r.lw]]).forEach(function (q) {
            var m = q && q[0];
            if (m && parts.indexOf(m) < 0 && SKIP.indexOf(String(m)) < 0) parts.push(m);
          });
          return {
            t: r.t,
            ti: r.ti,
            sn: x.sn,
            ev: isEvent(r.ti),
            lt: r.lt || 0,
            lw: r.lw,
            parts: parts,
            order: parts,
            done: true,
            st: "done",
            mine: false,
            me: parts.indexOf(ME) > -1,
          };
        });
    }
    /* ----- modello: una voce per giocata ----- */
    function uniq(list) {
      var by = {};
      list.forEach(function (x) {
        var k = x.r.t,
          c = by[k];
        if (!c || (x.r.lt || 0) > (c.r.lt || 0)) by[k] = x;
      });
      return Object.keys(by).map(function (k) {
        return by[k];
      });
    }
    function model(o, list, abs) {
      var now = Date.now();
      return uniq(list).map(function (x) {
        var r = x.r,
          tp = o.top[r.t],
          seq = tp ? tp.p.slice() : [],
          lp = seq[seq.length - 1],
          g = { t: r.t, ti: r.ti, sn: x.sn, ev: isEvent(r.ti), lt: Math.max(r.lt || 0, lp ? lp[1] : 0), parts: [], next: "", solo: false, exact: !!tp };
        if (tp && r.lw && lp && lp[0] !== r.lw && (r.lt || 0) > lp[1]) seq.push([r.lw, r.lt, ""]);
        if (seq.length) {
          var seen = {};
          seq.forEach(function (q) {
            if (!seen[q[0]] && SKIP.indexOf(String(q[0])) < 0) {
              seen[q[0]] = 1;
              g.parts.push(q[0]);
            }
          });
          var t = turnOf(seq);
          g.next = t.next;
          g.solo = t.solo;
          g.order = t.order;
        } else {
          [r.st, r.lw].forEach(function (m) {
            if (m && g.parts.indexOf(m) < 0) g.parts.push(m);
          });
          g.solo = g.parts.length < 2;
          g.next = g.solo
            ? ""
            : g.parts.filter(function (m) {
                return m !== r.lw;
              })[0] || "";
          g.order = g.next
            ? [g.next].concat(
                g.parts.filter(function (m) {
                  return m !== g.next;
                }),
              )
            : g.parts.slice();
        }
        if (g.ev) {
          g.span = dates(r.ti, r.lt);
          if (g.span.length === 1) g.span.push(g.span[0]);
        }
        if (!g.solo && g.lt) {
          var dd = due(g.lt, g.next, abs);
          g.due = dd.end;
          g.frozen = dd.frozen;
          var aw = awayAt(abs, g.next, now);
          g.away = aw;
          g.st = aw ? "pause" : g.due < now ? "late" : g.due - now < 2 * DAY ? "soon" : "ok";
        } else g.st = "wait";
        g.mine = g.next === ME;
        return g;
      });
    }
    /* ----- nomi e ritratti ----- */
    var WHO = {};
    function who(mid) {
      if (!WHO[mid])
        WHO[mid] = P(W.getChar(mid))
          .then(function (c) {
            c = c || {};
            return { name: c.nome || c.nick || "", nick: c.nick || "", pic: (c.nome && c.ritratto) || c.ava || "" };
          })
          .catch(function () {
            return { name: "", nick: "", pic: "" };
          });
      return WHO[mid];
    }
    function fillNames(root) {
      all("[data-mid]", root).forEach(function (n) {
        var mid = n.getAttribute("data-mid");
        who(mid).then(function (w) {
          if (n.classList.contains("av-cal-av")) {
            n.title = w.name + (w.nick && w.nick !== w.name ? " (" + w.nick + ")" : "");
            if (w.pic) n.innerHTML = '<img src="' + esc(w.pic) + '" alt="">';
            else n.textContent = (w.name || "?").charAt(0);
          } else n.textContent = mid === ME && !n.classList.contains("av-cal-nm") ? "te" : w.name || "?";
        });
      });
    }

    /* ----- eventi: "[Evento]" diventa un'etichetta dorata, con le date leggibili ----- */
    function fmtSpan(sp) {
      if (!sp.length) return "";
      var a = new Date(sp[0]),
        b = new Date(sp[sp.length - 1]);
      if (sp.length < 2 || day0(sp[0]) === day0(sp[sp.length - 1])) return a.getDate() + " " + MESI[a.getMonth()];
      return a.getMonth() === b.getMonth()
        ? "dal " + a.getDate() + " al " + b.getDate() + " " + MESI[b.getMonth()]
        : "dal " + a.getDate() + " " + MESI[a.getMonth()] + " al " + b.getDate() + " " + MESI[b.getMonth()];
    }
    function decorate() {
      var w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT, {
          acceptNode: function (n) {
            return /^\s*[\[(]\s*evento\s*[\])]/i.test(n.nodeValue) &&
              !(n.parentElement && n.parentElement.closest("script,style,textarea,input,select,[contenteditable],.av-pop,.av-ev-done"))
              ? 1
              : 3;
          },
        }),
        list = [],
        n;
      while ((n = w.nextNode())) list.push(n);
      list.forEach(function (n) {
        var el = n.parentElement;
        if (!el) return;
        var raw = n.nodeValue,
          span = dates(raw, Date.now()),
          ti = evTitle(raw).trim(),
          head = el.closest(".av-thead"),
          frag = d.createDocumentFragment(),
          chip = d.createElement("em");
        chip.className = "av-ev-chip";
        chip.textContent = "Evento";
        if (head) {
          var kick = one(".al-topic-kick", head);
          if (kick && !one(".av-ev-chip", kick)) kick.appendChild(chip);
          head.classList.add("av-thead-ev");
        } else frag.appendChild(chip);
        frag.appendChild(d.createTextNode(ti));
        if (span.length) {
          var wh = d.createElement("small");
          wh.className = "av-ev-when";
          wh.textContent = fmtSpan(span);
          frag.appendChild(wh);
        }
        el.replaceChild(frag, n);
        el.classList.add("av-ev-done");
        var row = el.closest("li.wg-trow");
        if (row) row.classList.add("av-ev-row");
      });
    }
    /* ----- finestra ----- */
    var box = null,
      trig = null,
      S = { y: 0, m: 0, sel: 0, data: null, done: [], abs: [], busy: false, f: "all", t: 0 };
    function chip(g) {
      var now = Date.now();
      if (g.done) return '<span class="av-cal-due">Conclusa' + (g.lt ? " \u00b7 " + dm(g.lt) : "") + "</span>";
      if (g.st === "wait") return '<span class="av-cal-due">In attesa di altri</span>';
      if (g.st === "pause")
        return '<span class="av-cal-due" title="Il conteggio riparte al rientro">In pausa \u00b7 assente fino al ' + dm(g.away.b) + "</span>";
      var left = g.due - now,
        lab;
      if (left < 0) {
        var n = Math.ceil(-left / DAY);
        lab = "Scaduto da " + n + (n === 1 ? " giorno" : " giorni");
      } else if (day0(g.due) === day0(now)) lab = "Scade oggi";
      else if (day0(g.due) === day0(now + DAY)) lab = "Scade domani";
      else lab = "Fra " + Math.ceil(left / DAY) + " giorni";
      return (
        '<span class="av-cal-due" title="Scadenza: ' +
        esc(GW[new Date(g.due).getDay()] + " " + dm(g.due)) +
        (g.frozen ? " (spostata per assenza)" : "") +
        '">' +
        lab +
        (g.frozen ? " \u00b7 +" + Math.round(g.frozen / DAY) + " g" : "") +
        "</span>"
      );
    }
    function card(g) {
      var ord = (g.order && g.order.length ? g.order : g.parts).slice(),
        pp =
          ord
            .slice(0, 6)
            .map(function (m, i) {
              return '<i class="av-cal-av' + (i === 0 && g.st !== "wait" && !g.done ? " is-cur" : "") + '" data-mid="' + esc(m) + '"></i>';
            })
            .join("") + (ord.length > 6 ? '<i class="av-cal-av av-cal-more">+' + (ord.length - 6) + "</i>" : "");
      var w = g.done
        ? g.lw
          ? 'Ultimo messaggio di <b data-mid="' + esc(g.lw) + '">\u2026</b>'
          : "Conclusa"
        : g.st === "wait"
          ? "Solo " + (g.parts[0] ? '<b data-mid="' + esc(g.parts[0]) + '">\u2026</b>' : "un giocatore")
          : g.mine
            ? "<b>Tocca a te</b>"
            : 'Tocca a <b data-mid="' + esc(g.next) + '">\u2026</b>';
      return (
        '<a class="av-cal-g is-' +
        g.st +
        (g.mine ? " is-me" : "") +
        (g.ev ? " is-ev" : "") +
        '" href="/?t=' +
        esc(g.t) +
        '&amp;view=getnewpost"><span class="av-cal-g-top"><small>' +
        esc(g.sn || "") +
        "</small>" +
        (g.ev
          ? '<em class="av-cal-tag">Evento' +
            (g.span && g.span.length ? " \u00b7 " + dm(g.span[0]) + (g.span[1] !== g.span[0] ? "\u2013" + dm(g.span[1]) : "") : "") +
            "</em>"
          : "") +
        '</span><b class="av-cal-g-ti">' +
        esc(g.ev ? evTitle(g.ti) : g.ti) +
        '</b><span class="av-cal-g-pp"' +
        (g.done ? "" : ' title="In ordine di turno"') +
        ">" +
        pp +
        '</span><span class="av-cal-g-bot"><span class="av-cal-who">' +
        w +
        "</span>" +
        chip(g) +
        "</span></a>"
      );
    }
    function awayRow(x) {
      var now = Date.now(),
        on = now >= x.a && now <= x.b;
      return (
        '<div class="av-cal-a' +
        (on ? " is-on" : "") +
        '"><i class="av-cal-av" data-mid="' +
        esc(x.m) +
        '"></i><span><b data-mid="' +
        esc(x.m) +
        '">\u2026</b><small>' +
        (on ? "Assente fino al " + dm(x.b) : "Dal " + dm(x.a) + " al " + dm(x.b)) +
        "</small></span></div>"
      );
    }
    function dayInfo(t) {
      var e = t + DAY - 1,
        g = S.data || [];
      return {
        turn: g.filter(function (x) {
          return x.due && x.st !== "wait" && x.due >= t && x.due <= e;
        }),
        ev: g.filter(function (x) {
          return x.ev && x.span && x.span.length && x.span[0] <= e && x.span[1] + DAY - 1 >= t;
        }),
        away: S.abs.filter(function (x) {
          return x.a <= e && x.b >= t;
        }),
      };
    }
    function grid() {
      var first = new Date(S.y, S.m, 1),
        start = first.getTime() - ((first.getDay() + 6) % 7) * DAY,
        today = day0(Date.now()),
        h = "";
      GG.forEach(function (n) {
        h += '<span class="av-cal-wd">' + n + "</span>";
      });
      for (var i = 0; i < 42; i++) {
        var t = day0(start + i * DAY + 3600e3 * 3),
          dt = new Date(t),
          inm = dt.getMonth() === S.m,
          inf = dayInfo(t),
          cls =
            "av-cal-d" +
            (inm ? "" : " is-out") +
            (t === today ? " is-today" : "") +
            (t < today ? " is-past" : "") +
            (S.sel === t ? " is-sel" : "") +
            (inf.ev.length ? " has-ev" : "") +
            (inf.away.length ? " has-away" : "");
        var dots = "";
        if (inf.turn.length) {
          var me = inf.turn.some(function (x) {
            return x.mine;
          });
          dots += '<i class="k-turn' + (me ? " k-me" : "") + '"></i>';
          if (inf.turn.length > 1) dots += '<i class="k-turn"></i>';
        }
        if (inf.away.length) dots += '<i class="k-away"></i>';
        var lab =
          GW[dt.getDay()] +
          " " +
          dt.getDate() +
          " " +
          MESI[dt.getMonth()] +
          (inf.turn.length ? ", " + inf.turn.length + (inf.turn.length === 1 ? " scadenza" : " scadenze") : "") +
          (inf.ev.length ? ", evento" : "") +
          (inf.away.length ? ", " + inf.away.length + (inf.away.length === 1 ? " assenza" : " assenze") : "");
        h +=
          '<button type="button" class="' +
          cls +
          '" data-d="' +
          t +
          '" aria-label="' +
          esc(lab) +
          '"' +
          (S.sel === t ? ' aria-pressed="true"' : "") +
          "><b>" +
          dt.getDate() +
          '</b><span class="av-cal-dots">' +
          dots +
          "</span></button>";
        if (i === 34 && new Date(start + 35 * DAY + 3600e3 * 3).getMonth() !== S.m) break;
      }
      return h;
    }
    function side() {
      var g = (S.data || []).slice(),
        h = "",
        now = Date.now();
      if (S.sel) {
        var inf = dayInfo(S.sel),
          dt = new Date(S.sel);
        h +=
          '<div class="av-cal-sh"><h3>' +
          GW[dt.getDay()] +
          " " +
          dt.getDate() +
          " " +
          MESI[dt.getMonth()] +
          '</h3><button type="button" class="av-cal-all" data-all="1">Tutte le giocate</button></div>';
        var gt = inf.turn.filter(function (x) {
          return !x.ev;
        });
        if (inf.ev.length) h += "<h4>Eventi</h4>" + inf.ev.map(card).join("");
        if (gt.length) h += "<h4>Giocate</h4>" + gt.map(card).join("");
        if (inf.away.length) h += "<h4>Assenti</h4>" + inf.away.map(awayRow).join("");
        if (!inf.ev.length && !gt.length && !inf.away.length) h += '<p class="av-cal-none">Nessuna scadenza, evento o assenza in questo giorno.</p>';
        return h;
      }
      var rank = { late: 0, pause: 1, soon: 2, ok: 3, wait: 4 };
      g.sort(function (a, b) {
        return b.ev - a.ev || b.mine - a.mine || rank[a.st] - rank[b.st] || (a.due || 9e15) - (b.due || 9e15);
      });
      var meIn = function (x) {
          return x.parts.indexOf(ME) > -1;
        },
        nMine = g.filter(meIn).length,
        nTurn = g.filter(function (x) {
          return x.mine;
        }).length,
        tot = g.length,
        F = S.f,
        TT = { all: "In corso", mine: "Le mie giocate", turn: "Tocca a me", done: "Concluse" };
      if (F === "mine") g = g.filter(meIn);
      else if (F === "turn")
        g = g.filter(function (x) {
          return x.mine;
        });
      else if (F === "done") g = (S.done || []).slice();
      var cnt =
        F === "done"
          ? g.length + (g.length === 1 ? " giocata conclusa" : " giocate concluse")
          : tot + (tot === 1 ? " giocata" : " giocate") + (nTurn ? " \u00b7 <b>" + nTurn + " tocca a te</b>" : "");
      h +=
        '<div class="av-cal-sh"><h3>' +
        TT[F] +
        '</h3><span class="av-cal-n">' +
        cnt +
        '</span></div><div class="av-cal-fl" role="group" aria-label="Mostra">' +
        [
          ["all", "Tutte"],
          ["mine", "Le mie" + (nMine ? " \u00b7 " + nMine : "")],
          ["turn", "Tocca a me" + (nTurn ? " \u00b7 " + nTurn : "")],
          ["done", "Concluse"],
        ]
          .map(function (b) {
            return '<button type="button" data-fl="' + b[0] + '" aria-pressed="' + (F === b[0]) + '">' + b[1] + "</button>";
          })
          .join("") +
        "</div>";
      var ge = g.filter(function (x) {
          return x.ev;
        }),
        gg = g.filter(function (x) {
          return !x.ev;
        });
      ge.sort(function (a, b) {
        return F === "done" ? b.lt - a.lt : ((a.span && a.span[0]) || 9e15) - ((b.span && b.span[0]) || 9e15);
      });
      var none = {
        all: "Nessuna giocata attiva negli ultimi " + ACTIVE + " giorni.",
        mine: "Non partecipi a nessuna giocata in corso.",
        turn: "Al momento non tocca a te in nessuna giocata.",
        done: "Nessuna giocata conclusa, per ora.",
      };
      h += g.length
        ? (ge.length ? "<h4>Eventi</h4>" + ge.map(card).join("") : "") + (gg.length ? (ge.length ? "<h4>Giocate</h4>" : "") + gg.map(card).join("") : "")
        : S.busy
          ? '<p class="av-cal-none">Caricamento\u2026</p>'
          : !S.t
            ? '<p class="av-cal-none">Premi <b>Aggiorna</b> per caricare le giocate.<br><button type="button" class="av-cal-go" data-rf="1">Aggiorna</button></p>'
            : '<p class="av-cal-none">' + none[F] + "</p>";
      if (F === "done") return h;
      var aw = S.abs
        .filter(function (x) {
          return x.b >= now;
        })
        .sort(function (a, b) {
          return a.a - b.a;
        });
      if (aw.length) h += "<h4>Assenze</h4>" + aw.map(awayRow).join("");
      return h;
    }
    function paint() {
      if (!box) return;
      one(".av-cal-mt", box).textContent = MESI[S.m] + " " + S.y;
      one(".av-cal-grid", box).innerHTML = grid();
      var sd = one(".av-cal-side", box);
      sd.innerHTML = side();
      fillNames(sd);
      var t = S.t ? new Date(S.t) : null;
      one(".av-cal-st", box).textContent = S.busy
        ? "Aggiornamento\u2026"
        : t
          ? "Aggiornato " + (day0(S.t) === day0(Date.now()) ? "alle " : "il " + dm(S.t) + " alle ") + t.getHours() + ":" + ("0" + t.getMinutes()).slice(-2)
          : "";
    }
    function compute(o, list, abs) {
      S.abs = abs || [];
      S.data = model(o, list || [], S.abs);
      S.done = doneList(o);
      dot();
    }
    function fromCache() {
      var o = load(),
        list = [];
      S.t = o.t || 0;
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          var now = Date.now(),
            ev = isEvent(r.ti),
            span = ev ? dates(r.ti, r.lt) : [];
          if (r.x) return;
          if ((r.lt || 0) < now - ACTIVE * DAY && !(span.length && span[span.length - 1] > now)) return;
          list.push({ f: f, sn: o.sec[f].n, r: r });
        });
      });
      compute(o, list, o.abs ? o.abs.l : []);
    }
    function refresh() {
      if (S.busy) return;
      S.busy = true;
      paint();
      var o = load();
      api(o)
        .then(function (s) {
          return Promise.all([
            sections(o, s).then(function (ids) {
              return topics(o, ids);
            }),
            absences(o),
            done(o),
          ]);
        })
        .then(function (r) {
          o.t = Date.now();
          save(o);
          compute(o, r[0], r[1]);
        })
        .catch(function () {})
        .then(function () {
          S.busy = false;
          S.t = load().t || S.t;
          paint();
        });
    }
    function open() {
      if (box) return;
      var now = new Date();
      S.y = now.getFullYear();
      S.m = now.getMonth();
      S.sel = 0;
      fromCache();
      box = d.createElement("div");
      box.className = "av-pop av-pop-cal";
      box.innerHTML =
        '<div class="av-pop-bg" data-x="1"></div><div class="av-pop-card" role="dialog" aria-modal="true" aria-labelledby="av-cal-t"><span class="av-pop-ghost" aria-hidden="true">C</span><i class="av-pop-rod"></i><header class="av-pop-h"><span class="av-pop-seal" aria-hidden="true">C</span><div class="av-pop-tt"><small>Crystal Tokyo \u00b7 Turni, eventi e assenze</small><h2 id="av-cal-t">Calendario delle giocate</h2></div><span class="av-cal-st" aria-live="polite"></span><button type="button" class="av-cal-rf" data-rf="1" aria-label="Aggiorna"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg></button><button type="button" class="av-pop-x" data-x="1" aria-label="Chiudi">\u00d7</button></header>' +
        '<div class="av-cal-body"><section class="av-cal-mon"><div class="av-cal-nav"><button type="button" data-nav="-1" aria-label="Mese precedente">\u2039</button><b class="av-cal-mt"></b><button type="button" data-nav="1" aria-label="Mese successivo">\u203a</button></div><div class="av-cal-grid"></div>' +
        '<ul class="av-cal-leg"><li><i class="k-turn"></i>Scadenza di un turno</li><li><i class="k-turn k-me"></i>Tocca a te</li><li><i class="k-ev"></i>Evento</li><li><i class="k-away"></i>Assenze</li></ul>' +
        '<p class="av-cal-rule">Ogni turno dura <b>' +
        TURN +
        " giorni</b> dall\u2019ultimo messaggio. Se chi deve rispondere ha segnalato un\u2019assenza, il conteggio si ferma per quei giorni." +
        (C.absenceTopic ? ' <a href="/?t=' + esc(C.absenceTopic) + '&amp;view=getlastpost">Segnala un\u2019assenza</a>' : "") +
        '</p></section><section class="av-cal-side" aria-live="polite"></section></div><i class="av-pop-rod av-pop-rod-b"></i></div>';
      d.body.appendChild(box);
      d.body.classList.add("av-pop-on");
      box.addEventListener("click", onClick);
      paint();
      requestAnimationFrame(function () {
        box.classList.add("is-open");
        var f = one(".av-cal-d.is-today", box) || one(".av-pop-x", box);
        if (f) f.focus();
      });
    }
    function close() {
      if (!box) return;
      var b = box;
      box = null;
      b.classList.remove("is-open");
      d.body.classList.remove("av-pop-on");
      setTimeout(function () {
        if (b.parentNode) b.parentNode.removeChild(b);
      }, 220);
      if (trig) trig.focus();
      if (location.hash === "#calendario") history.replaceState(null, "", location.pathname + location.search);
    }
    function onClick(e) {
      if (e.target.closest("[data-x]")) {
        e.preventDefault();
        close();
        return;
      }
      var fo = e.target.closest("[data-fl]");
      if (fo) {
        S.f = fo.getAttribute("data-fl");
        paint();
        return;
      }
      var n = e.target.closest("[data-nav]");
      if (n) {
        S.m += +n.getAttribute("data-nav");
        if (S.m < 0) {
          S.m = 11;
          S.y--;
        }
        if (S.m > 11) {
          S.m = 0;
          S.y++;
        }
        paint();
        return;
      }
      var dd = e.target.closest(".av-cal-d");
      if (dd) {
        var t = +dd.getAttribute("data-d");
        S.sel = S.sel === t ? 0 : t;
        var dt = new Date(t);
        if (dt.getMonth() !== S.m) {
          S.m = dt.getMonth();
          S.y = dt.getFullYear();
        }
        paint();
        var k = one('.av-cal-d[data-d="' + t + '"]', box);
        if (k) k.focus();
        return;
      }
      if (e.target.closest("[data-all]")) {
        S.sel = 0;
        paint();
        return;
      }
      if (e.target.closest("[data-rf]")) {
        refresh();
      }
    }
    function dot() {}
    function topbar() {
      var b = one(".wg-topbar .al-tt-btn");
      if (!b) return false;
      if (b.getAttribute("data-cal")) return true;
      b.setAttribute("data-cal", "1");
      b.setAttribute("aria-haspopup", "dialog");
      trig = b;
      b.addEventListener(
        "click",
        function (e) {
          e.preventDefault();
          e.stopImmediatePropagation();
          open();
        },
        true,
      );
      return true;
    }
    function learn() {
      if (d.body.id !== "topic") return;
      var t = (location.search.match(/[?&]t=(\d+)/) || [])[1];
      if (!t) return;
      var o = load(),
        row = null;
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          if (r.t === t) row = r;
        });
      });
      if (!row) return;
      row.u = 0;
      var ps = all("li.post")
        .map(function (li) {
          var m = li.className.match(/box_m(\d+)/),
            pid = (li.id || "").replace(/\D/g, "");
          return m && pid ? [m[1], when(tx(one(".when", li))), pid] : null;
        })
        .filter(Boolean);
      if (ps.length) {
        var c = o.top[t] || {},
          p = merge(c.p || [], ps).slice(-30),
          lp = p[p.length - 1];
        o.top[t] = { n: lp && lp[1] >= (row.lt || 0) - 6e4 ? row.n : c.n, p: p };
      }
      save(o);
    }
    function boot() {
      setTimeout(function () {
        try {
          learn();
        } catch (e) {}
      }, 600);
      [0, 1500, 4000].forEach(function (ms) {
        setTimeout(function () {
          try {
            decorate();
          } catch (e) {}
        }, ms);
      });
      var n = 0;
      (function k() {
        if (topbar() || ++n > 20) return;
        setTimeout(k, 300);
      })();
      if (location.hash === "#calendario") setTimeout(open, 400);
      d.addEventListener("keydown", function (e) {
        if (!box) return;
        if (e.key === "Escape") {
          e.preventDefault();
          close();
          return;
        }
        var a = d.activeElement;
        if (!a || !a.classList.contains("av-cal-d")) return;
        var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        if (!step) return;
        e.preventDefault();
        var t = day0(+a.getAttribute("data-d") + step * DAY + 3600e3 * 3),
          x = one('.av-cal-d[data-d="' + t + '"]', box);
        if (!x) {
          var dt = new Date(t);
          S.m = dt.getMonth();
          S.y = dt.getFullYear();
          paint();
          x = one('.av-cal-d[data-d="' + t + '"]', box);
        }
        if (x) x.focus();
      });
      window.addEventListener("hashchange", function () {
        if (location.hash === "#calendario") open();
      });
    }
    boot();
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
/* ===== OLTRE LA FOSCHIA - arrivo in homepage: gli archi scorrono fino al mondo ===== */
(function () {
  function go(e) {
    var a = e.target.closest ? e.target.closest("a.tc-arch, a.tc-land-cue, a.olf-jump") : null;
    if (!a) return;
    var id = (a.getAttribute("href") || "").replace(/^#/, "");
    var el = id ? document.getElementById(id) : null;
    if (!el) return;
    var box = el.closest ? el.closest("li.skin_tbl") || el : el;
    e.preventDefault();
    window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
  }
  document.addEventListener("click", go);
})();
/* ===== OLTRE LA FOSCHIA - homepage: lo staff nel cruscotto, con i ritratti ===== */
(function () {
  function run(W) {
    if (W.tcStaffDone || document.body.id !== "board") return;
    W.tcStaffDone = true;
    var box = document.querySelector(".tc-staff-list[data-auto]");
    if (!box || !W.memberIds || !W.apiUsers) return;
    var esc = W.esc;
    Promise.resolve(W.memberIds())
      .then(function (ids) {
        return W.apiUsers(ids);
      })
      .then(function (users) {
        var staff = (users || []).filter(function (u) {
          return /^(Amministrazione|Moderazione)$/.test(tcGroup(u)) && !(W.isHiddenUser && W.isHiddenUser(u.nickname));
        });
        if (!staff.length) return;
        staff.sort(function (a, b) {
          return (tcGroup(a) === "Amministrazione" ? 0 : 1) - (tcGroup(b) === "Amministrazione" ? 0 : 1);
        });
        box.innerHTML = staff
          .map(function (u) {
            var n = String(u.nickname || "");
            return (
              '<a class="tc-mem" href="/?act=Profile&amp;MID=' +
              u.id +
              '"><span class="tc-pic">' +
              (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="" loading="lazy">' : esc(n.charAt(0))) +
              '</span><span class="tc-mem-t"><b>' +
              esc(n) +
              "</b><small>" +
              esc(tcGroup(u).toLowerCase()) +
              "</small></span></a>"
            );
          })
          .join("");
      })
      .catch(function () {});
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();

/* =====================================================================
   OLTRE LA FOSCHIA - i personaggi
   Piu' personaggi per account: ogni scheda approvata e' un personaggio, di chi
   ha aperto la discussione. Nei post di gioco si sceglie "Chi scrive?" e il post
   comincia con un codice [pg:NUMERO] (il numero della scheda): la skin lo nasconde
   e mostra quel personaggio. Identita' (pannello a sinistra) raccoglie i tuoi
   personaggi, tutti quelli del Campo e le Costellazioni (le schede importanti).
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    C = window.WG_CONFIG || {},
    LIMIT = C.pgLimit || 3,
    RE = /\[pg[:=](\d{3,12})\]/i,
    REG = /\s*\[pg[:=]\d{3,12}\]\s*/gi;
  var W = null;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function ls(k, v) {
    try {
      if (arguments.length < 2) return JSON.parse(localStorage.getItem(k) || "null");
      if (v == null) localStorage.removeItem(k);
      else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
    return null;
  }
  function me() {
    return W && W.myId ? String(W.myId() || "") : "";
  }
  function api(u) {
    return fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "cookie=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("api " + r.status);
      return r.json();
    });
  }
  function unHtml(h) {
    var e = d.createElement("textarea");
    e.innerHTML = String(h || "");
    return e.value;
  }
  function NR() {
    return window.NR || {};
  }
  function vOf(c) {
    var n = NR();
    return (n.villageOf && n.villageOf(c)) || n.NONE || {};
  }
  function sub(c) {
    return window.olfSub ? window.olfSub(c, vOf(c)) : c.villaggio || "";
  }
  function crest(v, cls) {
    var n = NR();
    return v && v.name && n.crest ? n.crest(v, cls) : "";
  }

  /* ---------- l'indice: tutte le schede, approvate e in revisione ---------- */
  var idxP = null;
  function index(fresh) {
    if (idxP && !fresh) return idxP;
    var hit = ls("olf-pgx1");
    if (!fresh && hit && hit.t > Date.now() - 6e5 && hit.list) {
      idxP = Promise.resolve(shape(hit.list));
      return idxP;
    }
    var secs = C.sheetSections || [];
    idxP = Promise.all(
      secs.map(function (id, i) {
        return pages(id).then(function (threads) {
          return threads
            .map(function (x) {
              var inf = x.info || {},
                st = inf.start || {},
                ti = unHtml(x.title || "");
              if (!st.id || !ti) return null;
              if (/modello|regolamento|leggere|istruzioni|registro|come si/i.test(ti)) return null;
              return { t: String(x.id), mid: String(st.id), nick: st.name || "", title: ti, ok: i === 0 ? 1 : 0, fame: +inf.pinned === 1 ? 1 : 0 };
            })
            .filter(Boolean);
        });
      }),
    )
      .then(function (lists) {
        var seen = {},
          list = [];
        lists.forEach(function (l) {
          l.forEach(function (x) {
            if (seen[x.t]) return;
            seen[x.t] = 1;
            list.push(x);
          });
        });
        ls("olf-pgx1", { t: Date.now(), list: list });
        return shape(list);
      })
      .catch(function () {
        return shape([]);
      });
    return idxP;
  }
  function pages(fid) {
    return api("/api.php?f=" + fid)
      .then(function (j) {
        var n = Math.min(+((j.info || {}).pages || 1), 10),
          more = [];
        for (var p = 2; p <= n; p++) more.push(api("/api.php?f=" + fid + "&st=" + (p - 1) * 30).catch(function () {
          return {};
        }));
        return Promise.all(more).then(function (rest) {
          var all = (j.threads || []).slice();
          rest.forEach(function (r) {
            all = all.concat(r.threads || []);
          });
          return all;
        });
      })
      .catch(function () {
        return [];
      });
  }
  function shape(list) {
    var byT = {},
      byMid = {};
    list.sort(function (a, b) {
      return +a.t - +b.t;
    });
    list.forEach(function (x) {
      byT[x.t] = x;
      (byMid[x.mid] = byMid[x.mid] || []).push(x);
    });
    return { list: list, byT: byT, byMid: byMid };
  }

  /* ---------- una scheda: i campi letti dal primo messaggio ---------- */
  var shP = {};
  function sheet(x) {
    var t = String(x.t || x);
    if (shP[t]) return shP[t];
    var hit = ls("olf-pgs2:" + t);
    if (hit && hit.c && hit.at > Date.now() - 18e5) {
      shP[t] = Promise.resolve(dress(hit.c, x));
      return shP[t];
    }
    shP[t] = api("/api.php?t=" + t)
      .then(function (j) {
        var m = (j.messages || [])[0],
          c = {};
        if (m && W && W.readSheetDoc) {
          var doc = new DOMParser().parseFromString(
            '<ol><li class="post"><table class="color"><tbody><tr><td>' + String(m.content || "") + "</td></tr></tbody></table></li></ol>",
            "text/html",
          );
          c = W.readSheetDoc(doc) || {};
        }
        ls("olf-pgs2:" + t, { at: Date.now(), c: c });
        return dress(c, x);
      })
      .catch(function () {
        return dress({}, x);
      });
    return shP[t];
  }
  function dress(c, x) {
    var o = {};
    Object.keys(c || {}).forEach(function (k) {
      o[k] = c[k];
    });
    if (x && x.t) {
      o.t = x.t;
      o.mid = x.mid;
      o.nick = o.nick || x.nick;
      o.nome = o.nome || x.title;
      o.sheet = { href: "/?t=" + x.t, t: x.t, ok: x.ok, fame: x.fame, title: x.title };
    }
    return o;
  }
  function all() {
    return index().then(function (ix) {
      return Promise.all(
        ix.list
          .filter(function (x) {
            return x.ok;
          })
          .slice(0, 200)
          .map(sheet),
      );
    });
  }
  function mine() {
    var m = me();
    return index().then(function (ix) {
      return Promise.all((ix.byMid[m] || []).map(sheet));
    });
  }
  function current(list) {
    var t = ls("olf-pg-cur" + me()),
      ok = (list || []).filter(function (c) {
        return c.sheet && c.sheet.ok;
      });
    for (var i = 0; i < ok.length; i++) if (ok[i].t === t) return ok[i];
    return ok[0] || null;
  }
  function setCurrent(t) {
    ls("olf-pg-cur" + me(), String(t));
    d.dispatchEvent(new CustomEvent("olf-pg", { detail: { t: String(t) } }));
  }

  /* ---------- il codice nei post: si legge, si toglie dal testo ---------- */
  function bodyCell(li) {
    var cells = qa("tr.center > td.right table.color td", li);
    return cells[cells.length - 1] || q("tr.center > td.right", li);
  }
  function stripPost(li) {
    if (li.hasAttribute("data-pgok")) return;
    li.setAttribute("data-pgok", "1");
    var cell = bodyCell(li);
    if (!cell) return;
    var tw = d.createTreeWalker(cell, 4, null),
      n,
      first = true,
      hits = [];
    while ((n = tw.nextNode())) if (n.nodeValue.indexOf("[pg") > -1 || n.nodeValue.indexOf("[PG") > -1) hits.push(n);
    hits.forEach(function (t) {
      var m = t.nodeValue.match(RE);
      if (m && first && !(t.parentNode.closest && t.parentNode.closest(".quote,blockquote,.code"))) {
        li.setAttribute("data-pg", m[1]);
        first = false;
      }
      t.nodeValue = t.nodeValue.replace(REG, " ").replace(/^\s+/, "");
      if (!t.nodeValue) {
        var nx = t.nextSibling;
        if (nx && nx.nodeName === "BR") nx.parentNode.removeChild(nx);
      }
    });
  }
  function scrub(root) {
    qa("li.post", root).forEach(stripPost);
    var tw = d.createTreeWalker(root || d.body, 4, {
        acceptNode: function (n) {
          if (n.nodeValue.indexOf("[pg") < 0 && n.nodeValue.indexOf("[PG") < 0) return 3;
          var p = n.parentNode;
          if (!p || /^(TEXTAREA|SCRIPT|STYLE|INPUT)$/.test(p.nodeName)) return 2;
          return 1;
        },
      }),
      n,
      hit = [];
    while ((n = tw.nextNode())) hit.push(n);
    hit.forEach(function (t) {
      t.nodeValue = t.nodeValue.replace(REG, " ").replace(/^\s+(?=\S)/, "");
    });
  }

  /* il personaggio di un post: il codice vale solo se la scheda e' di chi scrive */
  function charFor(li, mid, game) {
    stripPost(li);
    var t = li.getAttribute("data-pg");
    if (!t || !W) return W.getChar(mid);
    return index().then(function (ix) {
      var x = ix.byT[t];
      if (!x || String(x.mid) !== String(mid) || !x.ok) return W.getChar(mid);
      return Promise.all([W.getChar(mid).catch(function () {
        return {};
      }), sheet(x)]).then(function (r) {
        var acc = r[0] || {},
          c = {};
        Object.keys(r[1]).forEach(function (k) {
          c[k] = r[1][k];
        });
        c.mid = String(mid);
        c.nick = acc.nick || c.nick;
        c.ava = acc.ava || "";
        c.gruppo = acc.gruppo || "";
        c.msg = acc.msg || "";
        return c;
      });
    });
  }

  /* ---------- "Chi scrive?" nei moduli di risposta delle sezioni di gioco ---------- */
  function forms() {
    qa("form").forEach(function (f) {
      var ta = q('textarea[name="Post"]', f),
        act = q('input[name="act"]', f),
        fi = q('input[name="f"]', f);
      if (!ta || !act || act.value !== "Post" || f.getAttribute("data-pgf")) return;
      var fid = fi ? String(fi.value) : (location.search.match(/[?&]f=(\d+)/) || [])[1] || "";
      if ((C.turnSections || []).indexOf(fid) < 0) return;
      f.setAttribute("data-pgf", "1");
      picker(f, ta);
    });
  }
  function picker(f, ta) {
    var ti = q('input[name="t"]', f),
      tid = ti ? String(ti.value || "") : "",
      pre = null,
      m = ta.value.match(/^\s*\[pg[:=](\d{3,12})\]\s*\n?/i);
    if (m) {
      pre = m[1];
      ta.value = ta.value.slice(m[0].length);
    }
    var box = d.createElement("div");
    box.className = "olf-chi is-loading";
    box.innerHTML = '<span class="olf-chi-k">Chi scrive?</span><div class="olf-chi-list"><i class="olf-chi-wait">Caricamento…</i></div>';
    var host = ta.closest(".wg-qr-box, .editor, td") || ta.parentNode;
    if (host === f || !f.contains(host)) host = ta;
    host.parentNode.insertBefore(box, host);
    var sel = null;
    mine().then(function (list) {
      var ok = list.filter(function (c) {
        return c.sheet && c.sheet.ok;
      });
      box.classList.remove("is-loading");
      var L = q(".olf-chi-list", box);
      if (!ok.length) {
        L.innerHTML = '<p class="olf-chi-none">Non hai ancora un personaggio approvato: scriverai come giocatore. <a href="/?f=' + esc((C.sheetSections || [])[1] || "") + '">Crea il tuo personaggio</a></p>';
        return;
      }
      var want = pre || ls("olf-pg-t:" + tid) || (current(list) || {}).t;
      if (!ok.some(function (c) {
          return c.t === want;
        }))
        want = ok[0].t;
      L.innerHTML = ok
        .map(function (c) {
          var v = vOf(c);
          return (
            '<button type="button" class="olf-chi-c" data-t="' +
            esc(c.t) +
            '" style="--vc:' +
            esc(v.c || "#d4a554") +
            '" aria-pressed="false"><span class="olf-chi-pic">' +
            (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc((c.nome || "?").charAt(0)) + "</i>") +
            '</span><span class="olf-chi-t"><b>' +
            esc(c.nome) +
            "</b><small>" +
            esc(sub(c)) +
            "</small></span></button>"
          );
        })
        .join("");
      function pick(t) {
        sel = t;
        qa(".olf-chi-c", box).forEach(function (b) {
          var on = b.getAttribute("data-t") === t;
          b.classList.toggle("is-on", on);
          b.setAttribute("aria-pressed", String(on));
        });
        var c = null;
        ok.forEach(function (x) {
          if (x.t === t) c = x;
        });
        if (c)
          qa(".al3-qr-as").forEach(function (el) {
            var b = q("b", el),
              im = q("img", el);
            if (b) b.textContent = c.nome;
            if (im && W.isUrl(c.ritratto)) im.src = c.ritratto;
          });
      }
      pick(want);
      L.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest(".olf-chi-c") : null;
        if (b) pick(b.getAttribute("data-t"));
      });
    });
    function stamp() {
      if (!sel) return;
      if (!/^\s*\[pg[:=]\d+\]/i.test(ta.value)) ta.value = "[pg:" + sel + "]\n" + ta.value.replace(/^\s*\[pg[:=]\d+\]\s*\n?/i, "");
      if (tid) ls("olf-pg-t:" + tid, sel);
    }
    function unstamp() {
      var mm = ta.value.match(/^\s*\[pg[:=](\d{3,12})\]\s*\n?/i);
      if (mm) ta.value = ta.value.slice(mm[0].length);
    }
    f.addEventListener("submit", stamp, true);
    qa('input[type="submit"], button[type="submit"], button:not([type])', f).forEach(function (b) {
      b.addEventListener("pointerdown", stamp, true);
      b.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") stamp();
      }, true);
    });
    ta.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") stamp();
    }, true);
    ta.addEventListener("focus", unstamp);
  }

  /* ---------- "Gioca come" nella barra in alto ---------- */
  function who() {
    if (!me() || q(".olf-who")) return;
    var acc = q(".wg-topbar li.av-m-account");
    if (!acc) return;
    var li = d.createElement("li");
    li.className = "menu olf-who";
    li.innerHTML = '<button type="button" class="olf-who-btn" aria-haspopup="true" aria-expanded="false"><span class="olf-who-pic"><i>✦</i></span><span class="olf-who-t"><small>Gioca come</small><b>…</b></span><i class="olf-who-car" aria-hidden="true"></i></button>';
    acc.parentNode.insertBefore(li, acc.nextSibling);
    var btn = q(".olf-who-btn", li),
      pop = null,
      LIST = [];
    function paint() {
      var c = current(LIST);
      if (!c) {
        q(".olf-who-t", li).innerHTML = "<small>Nessun personaggio</small><b>Crea il tuo personaggio</b>";
        q(".olf-who-pic", li).innerHTML = "<i>✦</i>";
        return;
      }
      var v = vOf(c);
      li.style.setProperty("--vc", v.c || "#d4a554");
      q(".olf-who-t", li).innerHTML = "<small>Gioca come</small><b>" + esc(c.nome) + "</b>";
      q(".olf-who-pic", li).innerHTML = W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : "<i>" + esc(c.nome.charAt(0)) + "</i>";
    }
    function close() {
      if (!pop) return;
      pop.parentNode && pop.parentNode.removeChild(pop);
      pop = null;
      btn.setAttribute("aria-expanded", "false");
    }
    function open() {
      close();
      var cur = current(LIST);
      pop = d.createElement("div");
      pop.className = "olf-who-pop";
      pop.setAttribute("role", "menu");
      var ok = LIST.filter(function (c) {
          return c.sheet && c.sheet.ok;
        }),
        pend = LIST.filter(function (c) {
          return !(c.sheet && c.sheet.ok);
        });
      pop.innerHTML =
        '<div class="olf-who-h">I tuoi personaggi <span>' +
        LIST.length +
        " di " +
        LIMIT +
        "</span></div>" +
        ok
          .map(function (c) {
            return (
              '<button type="button" role="menuitemradio" class="olf-who-i' +
              (cur && cur.t === c.t ? " is-on" : "") +
              '" data-t="' +
              esc(c.t) +
              '"><span class="olf-who-pic">' +
              (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : "<i>" + esc(c.nome.charAt(0)) + "</i>") +
              "</span><span><b>" +
              esc(c.nome) +
              "</b><small>" +
              esc(sub(c)) +
              "</small></span></button>"
            );
          })
          .join("") +
        pend
          .map(function (c) {
            return '<a class="olf-who-i is-pend" href="/?t=' + esc(c.t) + '"><span class="olf-who-pic"><i>⌛</i></span><span><b>' + esc(c.nome) + "</b><small>Scheda in revisione</small></span></a>";
          })
          .join("") +
        '<div class="olf-who-f"><button type="button" class="olf-who-pf">Apri Portfolio</button>' +
        (LIST.length < LIMIT ? '<a class="olf-who-new" href="/?f=' + esc((C.sheetSections || [])[1] || "") + '">+ Nuovo personaggio</a>' : "") +
        "</div>";
      li.appendChild(pop);
      btn.setAttribute("aria-expanded", "true");
    }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!LIST.length) {
        location.href = "/?f=" + ((C.sheetSections || [])[1] || "");
        return;
      }
      if (pop) close();
      else open();
    });
    li.addEventListener("click", function (e) {
      var i = e.target.closest ? e.target.closest("button.olf-who-i") : null;
      if (i) {
        setCurrent(i.getAttribute("data-t"));
        close();
      }
      if (e.target.closest && e.target.closest(".olf-who-pf")) {
        close();
        openPortfolio("mine");
      }
    });
    d.addEventListener("click", function (e) {
      if (pop && !li.contains(e.target)) close();
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    d.addEventListener("olf-pg", paint);
    mine().then(function (list) {
      LIST = list;
      paint();
    });
  }

  /* ---------- il Portfolio: i tuoi personaggi, il Campo, le Costellazioni ---------- */
  function openPortfolio(pane) {
    var tab = q("#al-side-tab");
    if (!d.body.classList.contains("al-side-open") && tab) tab.click();
    if (pane) {
      var b = q('.olf-pf-tabs [data-p="' + pane + '"]');
      if (b) b.click();
    }
  }
  function portfolio(side, tab) {
    var body = q(".al-side-body", side);
    side.classList.add("olf-pf");
    var head = q(".al-side-head > span", side);
    if (head) head.textContent = "Portfolio";
    side.setAttribute("aria-label", "Portfolio");
    var tl = q(".al-tab-l", tab);
    if (tl) tl.textContent = "Portfolio";
    body.innerHTML =
      '<div class="olf-pf-tabs" role="tablist"><button type="button" role="tab" data-p="mine" class="is-on" aria-selected="true">I miei</button><button type="button" role="tab" data-p="camp" aria-selected="false">Tutta l&rsquo;agenzia</button></div>' +
      '<div class="olf-pf-pane" data-p="mine"><p class="al-muted">Caricamento…</p></div>' +
      '<div class="olf-pf-pane" data-p="camp" hidden><p class="al-muted">Caricamento…</p></div>';
    var filled = {};
    function show(p) {
      qa(".olf-pf-tabs button", body).forEach(function (b) {
        var on = b.getAttribute("data-p") === p;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", String(on));
      });
      qa(".olf-pf-pane", body).forEach(function (x) {
        x.hidden = x.getAttribute("data-p") !== p;
      });
      ls("olf-pf-p", p);
      if (!filled[p]) {
        filled[p] = 1;
        if (p === "mine") fillMine(q('.olf-pf-pane[data-p="mine"]', body), tab);
        else fillCamp(q('.olf-pf-pane[data-p="camp"]', body));
      }
    }
    q(".olf-pf-tabs", body).addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-p]") : null;
      if (b) show(b.getAttribute("data-p"));
    });
    show(ls("olf-pf-p") === "camp" ? "camp" : "mine");
    if (!filled.mine) fillMine(q('.olf-pf-pane[data-p="mine"]', body), tab, true);
    d.addEventListener("olf-pg", function () {
      filled.mine = 0;
      if (!q('.olf-pf-pane[data-p="mine"]', body).hidden) show("mine");
      else fillMine(q('.olf-pf-pane[data-p="mine"]', body), tab, true);
    });
  }
  function pic(c, cls) {
    return '<span class="' + (cls || "olf-pp") + '">' + (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc((c.nome || "?").charAt(0)) + "</i>") + "</span>";
  }
  function fillMine(box, tab, quiet) {
    mine().then(function (list) {
      var cur = current(list);
      if (tab && cur) {
        var v = vOf(cur);
        tab.style.setProperty("--vc", v.c || "#d4a554");
        var k = q(".al-tab-k", tab);
        if (k) k.innerHTML = '<span class="olf-tab-pic">' + (W.isUrl(cur.ritratto) ? '<img src="' + esc(cur.ritratto) + '" alt="">' : esc(cur.nome.charAt(0))) + "</span>";
      }
      if (quiet && box.hidden) {
        box.setAttribute("data-wait", "1");
      }
      var newBtn =
        list.length < LIMIT
          ? '<a class="olf-pf-new" href="/?f=' + esc((C.sheetSections || [])[1] || "") + '"><b>+ Crea un nuovo personaggio</b><small>' + list.length + " di " + LIMIT + " personaggi</small></a>"
          : '<p class="olf-pf-full">' + LIMIT + " personaggi su " + LIMIT + ": il tuo roster &egrave; al completo.</p>";
      if (!list.length) {
        box.innerHTML =
          '<div class="olf-pf-empty"><span class="olf-pf-empty-k">✦</span><b>Nessun personaggio, ancora</b><p>Ogni scheda approvata diventa un personaggio: il ritratto, la vocazione e Stelle nel Buio compariranno qui.</p></div>' +
          newBtn;
        return;
      }
      box.innerHTML =
        list
          .map(function (c) {
            var v = vOf(c),
              ok = c.sheet && c.sheet.ok,
              on = cur && cur.t === c.t;
            return (
              '<article class="olf-pc' +
              (on ? " is-cur" : "") +
              (ok ? "" : " is-pend") +
              '" style="--vc:' +
              esc(v.c || "#d4a554") +
              '"><a class="olf-pc-pic" href="/?t=' +
              esc(c.t) +
              '">' +
              pic(c, "olf-pc-img") +
              (v.name ? crest(v) : "") +
              (ok ? "" : '<em class="olf-pc-stamp">In revisione</em>') +
              '</a><div class="olf-pc-t"><b>' +
              esc(c.nome) +
              "</b><small>" +
              esc(sub(c)) +
              "</small>" +
              (window.NR && NR().statTiles && ok ? NR().statTiles(c, true) : "") +
              '<div class="olf-pc-acts">' +
              (ok ? (on ? '<span class="olf-pc-on">In gioco</span>' : '<button type="button" class="olf-pc-use" data-t="' + esc(c.t) + '">Gioca come</button>') : "") +
              '<a href="/?t=' +
              esc(c.t) +
              '">Scheda</a></div></div></article>'
            );
          })
          .join("") + newBtn;
      box.onclick = function (e) {
        var b = e.target.closest ? e.target.closest(".olf-pc-use") : null;
        if (b) setCurrent(b.getAttribute("data-t"));
      };
    });
  }
  function fillCamp(box) {
    all().then(function (list) {
      list = list.filter(function (c) {
        return c.nome;
      });
      list.sort(function (a, b) {
        return String(a.nome).localeCompare(String(b.nome));
      });
      var fame = list.filter(function (c) {
        return c.sheet && c.sheet.fame;
      });
      var gods = {},
        kinds = {};
      list.forEach(function (c) {
        var v = vOf(c);
        if (v.name) gods[v.k || v.name] = v;
        if (c.regno) kinds[c.regno] = 1;
      });
      var godOpts = Object.keys(gods)
        .map(function (k) {
          return gods[k];
        })
        .sort(function (a, b) {
          return (a.n || 99) - (b.n || 99);
        });
      box.innerHTML =
        '<section class="olf-stars"><h3><span class="olf-stars-k">✦</span> Stelle fisse</h3><p>I nomi che Crystal Tokyo non dimentica: lo staff li mette in evidenza.</p>' +
        (fame.length
          ? '<div class="olf-stars-list">' +
            fame
              .map(function (c) {
                var v = vOf(c);
                return '<a class="olf-star" href="/?t=' + esc(c.t) + '" style="--vc:' + esc(v.c || "#d4a554") + '">' + pic(c, "olf-star-pic") + "<b>" + esc(c.nome) + "</b><small>" + esc(sub(c)) + "</small></a>";
              })
              .join("") +
            "</div>"
          : '<p class="olf-stars-none">La galleria aspetta il suo primo ritratto.</p>') +
        "</section>" +
        '<div class="olf-pf-filters"><input type="search" class="olf-pf-q" placeholder="Cerca un nome o un giocatore" aria-label="Cerca un personaggio"><select class="olf-pf-g" aria-label="Casa"><option value="">Tutte le case</option>' +
        godOpts
          .map(function (v) {
            return '<option value="' + esc(v.k || v.name) + '">' + esc((v.kanji ? v.kanji + " · " : "") + v.name) + "</option>";
          })
          .join("") +
        '</select><select class="olf-pf-s" aria-label="Ruolo"><option value="">Tutti i ruoli</option>' +
        Object.keys(kinds)
          .sort()
          .map(function (k) {
            return '<option value="' + esc(k) + '">' + esc(k) + "</option>";
          })
          .join("") +
        '</select></div><p class="olf-pf-count"><b>' +
        list.length +
        "</b> personaggi a Crystal Tokyo</p>" +
        '<div class="olf-pf-grid">' +
        list
          .map(function (c) {
            var v = vOf(c);
            return (
              '<a class="olf-gt" href="/?t=' +
              esc(c.t) +
              '" data-g="' +
              esc(v.k || v.name || "") +
              '" data-s="' +
              esc(c.regno || "") +
              '" data-q="' +
              esc(String((c.nome || "") + " " + (c.nick || "") + " " + (v.name || "")).toLowerCase()) +
              '" style="--vc:' +
              esc(v.c || "#d4a554") +
              '">' +
              pic(c, "olf-gt-pic") +
              '<span class="olf-gt-t"><b>' +
              esc(c.nome) +
              "</b><small>" +
              esc(window.olfSub ? window.olfSub(c, v) : v.name || "") +
              "</small>" +
              (c.nick ? "<em>" + esc(c.nick) + "</em>" : "") +
              "</span></a>"
            );
          })
          .join("") +
        "</div>";
      var Q = q(".olf-pf-q", box),
        G = q(".olf-pf-g", box),
        S = q(".olf-pf-s", box),
        N = q(".olf-pf-count b", box);
      function filter() {
        var s = Q.value.trim().toLowerCase(),
          g = G.value,
          k = S.value,
          n = 0;
        qa(".olf-gt", box).forEach(function (a) {
          var on = (!s || a.getAttribute("data-q").indexOf(s) > -1) && (!g || a.getAttribute("data-g") === g) && (!k || a.getAttribute("data-s") === k);
          a.hidden = !on;
          if (on) n++;
        });
        N.textContent = n;
      }
      Q.addEventListener("input", filter);
      G.addEventListener("change", filter);
      S.addEventListener("change", filter);
    });
  }

  /* ---------- fuori gioco: sotto il giocatore, i suoi personaggi ---------- */
  function playerRows() {
    qa(".al3-ac:not([data-pgr])").forEach(function (b) {
      b.setAttribute("data-pgr", "1");
      var li = b.closest("li.post"),
        m = li && (String(li.className).match(/(?:^|\s)m(\d+)(?:\s|$)/) || [])[1];
      if (!m) {
        var a = li && q(".nick a", li);
        m = a && (String(a.getAttribute("href") || "").match(/MID=(\d+)/i) || [])[1];
      }
      if (!m) return;
      index().then(function (ix) {
        var mine = (ix.byMid[m] || []).filter(function (x) {
          return x.ok;
        });
        if (!mine.length) return;
        Promise.all(mine.map(sheet)).then(function (cs) {
          var r = d.createElement("div");
          r.className = "olf-ac-pgs";
          r.innerHTML =
            "<small>I suoi personaggi</small><div>" +
            cs
              .map(function (c) {
                var v = vOf(c);
                return '<a href="/?t=' + esc(c.t) + '" title="' + esc(c.nome) + '" style="--vc:' + esc(v.c || "#d4a554") + '">' + pic(c, "olf-ac-pic") + "</a>";
              })
              .join("") +
            "</div>";
          b.appendChild(r);
        });
      });
    });
  }

  /* ---------- avvio ---------- */
  var mo = null,
    tm = 0;
  function watch() {
    if (mo || !window.MutationObserver) return;
    mo = new MutationObserver(function () {
      clearTimeout(tm);
      tm = setTimeout(function () {
        scrub(d.body);
        forms();
        playerRows();
      }, 250);
    });
    mo.observe(d.body, { childList: true, subtree: true });
  }
  window.OLF_PG = {
    index: index,
    sheet: sheet,
    all: all,
    mine: mine,
    current: current,
    setCurrent: setCurrent,
    charFor: charFor,
    portfolio: portfolio,
    open: openPortfolio,
    scrub: scrub,
    LIMIT: LIMIT,
  };
  (window.WG_PLUGINS = window.WG_PLUGINS || []).push(function (api) {
    W = api;
    try {
      scrub(d.body);
    } catch (e) {}
    (api.after = api.after || []).push(function () {
      forms();
      playerRows();
      watch();
    });
  });
})();
/* =====================================================================
   CRYSTAL TOKYO - i dettagli
   Mezzanotte e Perla (i due temi), le icone, il filo iridescente sotto la barra, il Compact
   (lo specchio con tutte le destinazioni), l'Astro sulle sezioni, l'almanacco di Crystal Tokyo
   (ora di Tokyo, alba e tramonto, la Luna con la sua cicatrice, il cielo), la luce del Cristallo
   e i Riflessi, l'Incrinatura, chi c'e', il censimento delle origini, gli ultimi arrivi,
   la Rosa di Cristallo (la mappa), la testata, il Codice d'Argento e i Prestavolti.
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement,
    B = d.body;
  if (!B || H.classList.contains("ct-on")) return;
  H.classList.add("ct-on");
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var C = window.WG_CONFIG || {};
  var FRAMED = true;
  try {
    FRAMED = window.self !== window.top;
  } catch (e) {}
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* ForumFree a volte infila un trattino invisibile negli attributi: si legge senza */
  function attr(el, k) {
    return String((el && el.getAttribute(k)) || "").replace(/[­​]/g, "");
  }
  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }
  function R(n, cls) {
    return window.CT_ASTRO ? window.CT_ASTRO(n, cls) : "";
  }
  var RUNE_KEYS = Object.keys(window.CT_ASTRI || {});
  var HOME_ABS = "https://tentativiwot.forumfree.it",
    ROOT = /^msg\./i.test(location.hostname) ? HOME_ABS : "";

  /* ---------- icone di linea ---------- */
  var ICO = {
    cloud: "M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 18z",
    rain: "M7 15h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 15zM8 18l-1 3M12 18l-1 3M16 18l-1 3",
    snow: "M7 15h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 15zM8 19h.01M12 21h.01M16 19h.01M10 21h.01M14 19h.01",
    storm: "M7 15h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 15zM12 15l-2 4h3l-2 4",
    fog: "M4 9h16M2 13h20M5 17h14M8 21h8",
    partly: "M8 4v1M3.5 6.5l.7.7M2 11h1M12.5 6.5l-.7.7M5.5 11a2.5 2.5 0 0 1 4.6-1.4M9 20h9a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.5 1.3A2.9 2.9 0 0 0 9 20z",
    nightc: "M14 3.5A6 6 0 0 0 19.5 11 6 6 0 0 1 14 3.5zM8 20h9a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.5 1.3A2.9 2.9 0 0 0 8 20z",
    sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    sunrise: "M3 18h18M6.3 13.5a6 6 0 0 1 11.4 0M12 3v5M9 6l3-3 3 3M3.5 21h17",
    sunset: "M3 18h18M6.3 13.5a6 6 0 0 1 11.4 0M12 3v5M9 5l3 3 3-3M3.5 21h17",
    users: "M9 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 3.5a4 4 0 0 1 0 7.5M18 14c2.5.8 4 3.4 4 7",
    letter: "M3 6h18v12H3zM3 6l9 7 9-7",
    book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7",
    scroll: "M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2h4M11 9h5M11 13h5",
    mask: "M2 9c3-2 6-2 10 0 4-2 7-2 10 0-.5 4-2.5 7-5 7-2 0-3-2-5-2s-3 2-5 2c-2.5 0-4.5-3-5-7zM7.5 11h.01M16.5 11h.01",
    bell: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
    calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M8 14h2M14 14h2M8 17h2",
    clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
    flame: "M12 2.5c1.2 4 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.6 1.6-4.4 2.7-5.4 0 2.2 1 3.3 2.3 3.3 0-3.2-1-5.8.5-8.4z",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    blade: "M12 2.5l2 3v10h-4v-10zM7 15.5h10M12 15.5v6M10 21.5h4",
    pin: "M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    portal: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7c3 0 5 2 5 5s-2 5-5 5-4-2-4-4 1.5-3 3-3 2 1 2 2",
    star: "M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z",
    alert: "M12 3 2 20h20zM12 10v4M12 17h.01",
    shield: "M12 3l8 3.5v5.5c0 5-3.5 8.5-8 9.5-4.5-1-8-4.5-8-9.5V6.5z",
    seal: "M12 3l2.6 2.2 3.4-.4.8 3.3 2.9 1.9-1.4 3.1 1.4 3.1-2.9 1.9-.8 3.3-3.4-.4L12 23l-2.6-2.2-3.4.4-.8-3.3-2.9-1.9 1.4-3.1-1.4-3.1 2.9-1.9.8-3.3 3.4.4z",
    witch: "M12 2.5l3.2 5.3-3.2 13.7-3.2-13.7zM8.8 7.8h6.4M12 2.5v19",
    archive: "M3 4h18v4H3zM5 8v12h14V8M10 12h4",
    hourglass: "M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9",
    tag: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
    link: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
    crystal: "M12 2l6 7-6 13-6-13zM6 9h12M9.5 9 12 22l2.5-13M12 2 9.5 9M12 2l2.5 7",
    compact: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM9 10.5l3-1.5 3 1.5",
    comm: "M8 4h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 7h6v5H9zM10 15.5h.01M14 15.5h.01M12 2v2M12 20v2",
    sparkle: "M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6zM19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z",
    mirror: "M12 2.5a6 7.5 0 1 0 0 15 6 7.5 0 0 0 0-15zM12 17.5V22M8.5 22h7M9.5 7.5l2 2-1.5 2.5 2.5 2",
    heart: "M12 20s-7.5-4.5-7.5-10A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 3c0 5.5-7.5 10-7.5 10z",
    music: "M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z",
  };
  function ico(n) {
    var p = ICO[n] || ICO.star;
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>';
  }
  window.INC_ICO = ico;
  window.CT_ICO = ico;
  function icons(root) {
    qa(".ct-i[data-ico]", root).forEach(function (s) {
      if (s.firstChild) return;
      s.innerHTML = ico(attr(s, "data-ico"));
    });
    qa("[data-rune]", root).forEach(function (s) {
      if (s.getAttribute("data-on")) return;
      s.setAttribute("data-on", "1");
      s.innerHTML = R(attr(s, "data-rune"));
    });
  }

  /* ---------- Mezzanotte e Perla: la luna nella barra cambia il tema ---------- */
  function isDay() {
    return H.classList.contains("wg-light");
  }
  var WITCH =
    '<svg class="ct-witch" viewBox="0 0 24 24" aria-hidden="true"><circle class="w-g" cx="12" cy="12" r="8.5"/><path class="w-s" d="M15.8 15.6A6 6 0 0 1 8.4 8.2a6 6 0 1 0 7.4 7.4z"/><path class="w-f" d="M16.5 4.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z"/></svg>';
  function themeNames() {
    qa(".wg-theme-btn, .al-theme button, .al-theme a").forEach(function (b) {
      var t = isDay() ? "Mezzanotte: torna alla notte di Crystal Tokyo" : "Perla: accendi la luce del giorno";
      b.setAttribute("title", t);
      b.setAttribute("aria-label", t);
      if (b.closest(".al-theme") && !b.querySelector(".ct-witch")) b.innerHTML = WITCH;
    });
  }
  if ("MutationObserver" in window) new MutationObserver(themeNames).observe(H, { attributes: true, attributeFilter: ["class"] });
  /* il cambio si apre a cerchio dalla luna, come una luce che si accende (o si spegne) */
  d.addEventListener(
    "click",
    function (e) {
      var b = e.target.closest ? e.target.closest(".al-theme button") : null;
      if (!b || !d.startViewTransition || RM || b._ctGo) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      var r = b.getBoundingClientRect(),
        x = r.left + r.width / 2,
        y = r.top + r.height / 2,
        Rr = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      H.style.setProperty("--ct-x", x + "px");
      H.style.setProperty("--ct-y", y + "px");
      H.style.setProperty("--ct-r", Rr + "px");
      H.classList.toggle("ct-to-day", !isDay());
      var vt = d.startViewTransition(function () {
        b._ctGo = 1;
        b.click();
        b._ctGo = 0;
      });
      H.classList.add("ct-vt");
      vt.finished.then(function () {
        H.classList.remove("ct-vt", "ct-to-day");
      });
    },
    true,
  );

  /* ---------- il filo iridescente sotto la barra: si accende dove passa il cursore ---------- */
  function band() {
    var bar = q(".wg-topbar");
    if (!bar || q(".ct-band", bar) || FRAMED) return;
    var el = d.createElement("div");
    el.className = "ct-band";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = "<i></i><b></b>";
    bar.appendChild(el);
    var raf = 0,
      mx = -999;
    d.addEventListener(
      "pointermove",
      function (e) {
        if (e.clientY > 140) {
          if (mx !== -999) {
            mx = -999;
            el.style.setProperty("--mx", "-999px");
          }
          return;
        }
        mx = e.clientX;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          el.style.setProperty("--mx", mx + "px");
        });
      },
      { passive: true },
    );
  }

  /* ---------- il Compact: lo specchio mostra la destinazione, la base ha tutte le strade ---------- */
  var DEST = [
    ["Crystal Tokyo", "03", [["65102412", "I Giardini del Palazzo"], ["65123613", "Azabu-Juban"], ["65123614", "Shibuya Prisma"], ["65123615", "La Baia di Cristallo"], ["65123616", "Il Quartiere degli Specchi"], ["65123617", "Oltre la Cupola"]]],
    ["Oltre l’Atmosfera", "04", [["65123618", "La Luna"], ["65123619", "Le Lune e i pianeti nani"], ["65123620", "Le Stelle lontane"], ["65123621", "Il Mare dei Sogni"], ["65123622", "Ricordi"]]],
    ["Il Benvenuto", "01", [["65102392", "Bacheca"], ["65102393", "Presentazioni"], ["65102405", "Alleanze"]]],
    ["L’Archivio Lunare", "02", [["65102406", "Il Codice d’Argento"], ["65102407", "Il Registro delle Stelle"], ["65102408", "Schede approvate"], ["65102409", "Schede in revisione"], ["65102410", "Prestavolti"], ["65102411", "Richieste e legami"]]],
    ["Fuori Orbita", "05", [["65123623", "Chiacchiere"], ["65123624", "Giochi e contest"], ["65123625", "L’Archivio"]]],
  ];
  var cpBox = null;
  function compactOpen(on) {
    if (!cpBox) return;
    if (on) {
      cpBox.hidden = false;
      cpBox.classList.remove("is-closing");
      void cpBox.offsetWidth;
      cpBox.classList.add("is-open");
    } else {
      cpBox.classList.remove("is-open");
      if (RM) cpBox.hidden = true;
      else {
        cpBox.classList.add("is-closing");
        setTimeout(function () {
          if (!cpBox.classList.contains("is-open")) cpBox.hidden = true;
          cpBox.classList.remove("is-closing");
        }, 420);
      }
    }
    H.classList.toggle("ct-compact-on", on);
    qa(".ct-cp-btn").forEach(function (b) {
      b.setAttribute("aria-expanded", String(on));
    });
    if (on) {
      var f = q(".ct-cp-list:not([hidden]) a", cpBox);
      if (f)
        setTimeout(function () {
          f.focus({ preventScroll: true });
        }, 120);
    }
  }
  function compact() {
    var bar = q(".wg-topbar");
    if (!bar || FRAMED || q(".ct-cp-btn")) return;
    var right = q(".menuwrap ul.right", bar) || bar;
    var li = d.createElement("li");
    li.className = "menu ct-cp-li";
    li.innerHTML =
      '<button type="button" class="ct-cp-btn" aria-haspopup="dialog" aria-expanded="false" title="Apri la Spilla (Alt+C)"><span class="ct-cp-pearl" aria-hidden="true"><i></i></span><span class="ct-cp-t">Spilla</span></button>';
    var navs = qa(":scope > li.wg-nav", right);
    right.insertBefore(li, navs.length ? navs[navs.length - 1].nextSibling : right.firstChild);
    var S = C.sections || {},
      here = (String(B.className).match(/(^|\s)f(\d+)(\s|$)/) || [])[2] || (location.search.match(/[?&]f=(\d+)/) || [])[1] || "",
      cur = 0;
    DEST.forEach(function (g, i) {
      g[2].forEach(function (s) {
        if (s[0] === here) cur = i;
      });
    });
    cpBox = d.createElement("div");
    cpBox.id = "ct-compact";
    cpBox.setAttribute("role", "dialog");
    cpBox.setAttribute("aria-label", "La Spilla: scegli dove andare");
    cpBox.hidden = true;
    cpBox.innerHTML =
      '<div class="ct-cp-bg" data-x="1"></div>' +
      '<div class="ct-cp">' +
      '<div class="ct-cp-lid"><div class="ct-cp-mirror"><span class="ct-cp-img" aria-hidden="true"></span><span class="ct-cp-shine" aria-hidden="true"></span>' +
      '<svg class="ct-cp-crack" viewBox="0 0 100 100" aria-hidden="true"><path d="M58 2 52 20 60 27 49 44 55 51 44 70 50 77 42 98"/><path d="M55 51 66 57 71 66M49 44 38 47"/></svg>' +
      '<p class="ct-cp-where"><small>Lo specchio mostra</small><b>Crystal Tokyo</b><em>Passa su una destinazione</em></p></div></div>' +
      '<span class="ct-cp-hinge" aria-hidden="true"><i></i><i></i></span>' +
      '<div class="ct-cp-base"><div class="ct-cp-face">' +
      '<header><p class="ct-cp-k">La Spilla &middot; Alt+C</p><h2>Dove ti porta<br>la tua stella?</h2></header>' +
      '<div class="ct-cp-tabs" role="tablist" aria-label="Zone">' +
      DEST.map(function (g, i) {
        return '<button type="button" role="tab" data-g="' + i + '" aria-selected="' + (i === cur) + '" style="--i:' + i + '"><span aria-hidden="true">' + g[1] + "</span><small>" + esc(g[0]) + "</small></button>";
      }).join("") +
      "</div>" +
      DEST.map(function (g, i) {
        return (
          '<ul class="ct-cp-list" data-g="' + i + '"' + (i === cur ? "" : " hidden") + ">" +
          g[2]
            .map(function (s, j) {
              var c = S["f" + s[0]] || {};
              return '<li style="--j:' + j + '"><a href="' + ROOT + "/?f=" + s[0] + '" data-f="' + s[0] + '"' + (c.img ? ' data-img="' + esc(c.img.replace(/w=\d+/, "w=700")) + '"' : "") + ' data-q="' + esc(c.quote || "") + '"' + (s[0] === here ? ' aria-current="page"' : "") + "><span>" + esc(s[1]) + "</span><i aria-hidden=\"true\">&rarr;</i></a></li>";
            })
            .join("") +
          "</ul>"
        );
      }).join("") +
      '<p class="ct-cp-foot"><a href="' + ROOT + '/">Home</a><a href="' + ROOT + '/?act=Members">Personaggi</a><a href="' + ROOT + '/?f=65102406">Il Codice</a></p>' +
      "</div></div>" +
      '<button type="button" class="ct-cp-x" data-x="1" aria-label="Chiudi la Spilla">&times;</button></div>';
    B.appendChild(cpBox);
    var where = q(".ct-cp-where", cpBox),
      img = q(".ct-cp-img", cpBox);
    function aim(a) {
      if (!a) return;
      q("b", where).textContent = q("span", a).textContent;
      q("em", where).textContent = attr(a, "data-q") || "";
      var u = attr(a, "data-img");
      img.style.backgroundImage = u ? "url(" + u + ")" : "";
      cpBox.classList.toggle("has-aim", !!u);
    }
    function tab(i) {
      qa(".ct-cp-tabs button", cpBox).forEach(function (b) {
        b.setAttribute("aria-selected", String(attr(b, "data-g") === String(i)));
      });
      qa(".ct-cp-list", cpBox).forEach(function (u) {
        u.hidden = attr(u, "data-g") !== String(i);
      });
    }
    cpBox.addEventListener("mouseover", function (e) {
      var a = e.target.closest(".ct-cp-list a");
      if (a) aim(a);
    });
    cpBox.addEventListener("focusin", function (e) {
      var a = e.target.closest(".ct-cp-list a");
      if (a) aim(a);
    });
    cpBox.addEventListener("click", function (e) {
      if (e.target.closest("[data-x]")) return compactOpen(false);
      var t = e.target.closest(".ct-cp-tabs button");
      if (t) return tab(attr(t, "data-g"));
      var a = e.target.closest(".ct-cp-list a");
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || RM) return;
      e.preventDefault();
      aim(a);
      cpBox.classList.add("is-jump");
      setTimeout(function () {
        location.href = a.href;
      }, 560);
    });
    q(".ct-cp-btn", li).addEventListener("click", function () {
      compactOpen(cpBox.hidden);
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && cpBox && !cpBox.hidden) compactOpen(false);
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "c" || e.key === "C" || e.code === "KeyC")) {
        e.preventDefault();
        compactOpen(cpBox.hidden);
      }
    });
  }

  /* ---------- il Comunicatore: un tasto nella barra apre la chat ---------- */
  function fireBtn() {
    var bar = q(".wg-topbar");
    if (!bar || FRAMED || q(".ct-comm-li", bar)) return;
    var right = q(".menuwrap ul.right", bar);
    if (!right) return;
    var li = d.createElement("li");
    li.className = "menu icon ct-comm-li";
    li.innerHTML = '<a href="#" class="ct-comm-btn" data-olf="iris" data-iris="falo" title="Il Comunicatore: la chat di Crystal Tokyo (Alt+I)" aria-label="Il Comunicatore">' + ico("comm") + "<i></i></a>";
    right.insertBefore(li, right.firstChild);
  }

  /* ---------- l'Astro delle sezioni ---------- */
  var SEAL = {
    65102392: "sirio", 65102393: "polaris", 65102405: "vega", 65102406: "titania", 65102407: "polaris",
    65102408: "sirio", 65102409: "haumea", 65102410: "algol", 65102411: "antares", 65102412: "ganimede",
    65123613: "europa", 65123614: "vega", 65123615: "tritone", 65123616: "algol", 65123617: "sedna",
    65123618: "titania", 65123619: "callisto", 65123620: "cometa", 65123621: "titano", 65123622: "caronte",
    65123623: "encelado", 65123624: "eris", 65123625: "haumea",
  };
  function seals() {
    qa("li.wg-card").forEach(function (li) {
      if (li.getAttribute("data-ct")) return;
      li.setAttribute("data-ct", "1");
      var f = String(li.id || "").replace(/\D/g, ""),
        top = q(".wg-card-top", li) || li;
      var s = d.createElement("span");
      s.className = "ct-seal";
      s.setAttribute("aria-hidden", "true");
      s.innerHTML = R(SEAL[f] || "polaris");
      top.insertBefore(s, top.firstChild);
    });
    /* le intestazioni delle sezioni e delle discussioni: l'Astro grande in filigrana */
    qa(".wg-sec-head").forEach(function (h) {
      if (h.getAttribute("data-ct")) return;
      h.setAttribute("data-ct", "1");
      var f = (String(B.className).match(/(^|\s)f(\d+)(\s|$)/) || [])[2] || (location.search.match(/[?&]f=(\d+)/) || [])[1];
      var s = d.createElement("span");
      s.className = "ct-sec-astro";
      s.setAttribute("aria-hidden", "true");
      s.innerHTML = R(SEAL[f] || "polaris");
      h.appendChild(s);
    });
  }

  /* ---------- l'ora di Tokyo ---------- */
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
    GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  function tkNow() {
    var n = new Date();
    try {
      var p = {};
      new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23", weekday: "short" })
        .formatToParts(n)
        .forEach(function (x) {
          p[x.type] = x.value;
        });
      var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
      return { y: +p.year, m: +p.month - 1, d: +p.day, h: +p.hour % 24, mi: +p.minute, s: +p.second, wd: wd < 0 ? n.getDay() : wd };
    } catch (e) {
      return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate(), h: n.getHours(), mi: n.getMinutes(), s: n.getSeconds(), wd: n.getDay() };
    }
  }
  /* l'anno di gioco: quello del riquadro homepage (data-ct-year), altrimenti 3027 */
  function gameYear() {
    var el = q("[data-ct-year]");
    var y = el ? parseInt(attr(el, "data-ct-year"), 10) : NaN;
    if (!isNaN(y)) {
      try {
        localStorage.setItem("ct-year", String(y));
      } catch (e) {}
      return y;
    }
    try {
      y = parseInt(localStorage.getItem("ct-year"), 10);
    } catch (e) {}
    return isNaN(y) ? 3027 : y;
  }
  window.INC_DATE = function () {
    var t = tkNow();
    return new Date(gameYear(), t.m, t.d, 12);
  };
  function season(m, dd) {
    var k = m * 100 + dd;
    if (k >= 1121 || k < 220) return "Inverno";
    if (k < 521) return "Primavera";
    if (k < 822) return "Estate";
    return "Autunno";
  }
  function clock() {
    var boxes = qa("[data-ct-clock]");
    if (!boxes.length || clock.on) return;
    clock.on = 1;
    var gy = gameYear();
    function tick() {
      var t = tkNow();
      boxes.forEach(function (b) {
        var put = function (k, v) {
          qa("[data-c]", b).forEach(function (x) {
            if (attr(x, "data-c") === k && x.textContent !== String(v)) x.textContent = v;
          });
        };
        put("hm", pad(t.h) + ":" + pad(t.mi));
        put("s", pad(t.s));
        put("wd", GIORNI[t.wd]);
        put("date", t.d + " " + MESI[t.m]);
        put("y", gy);
        put("season", season(t.m, t.d));
        put("part", t.h < 5 ? "notte fonda" : t.h < 7 ? "prima dell’alba" : t.h < 12 ? "mattina" : t.h < 18 ? "pomeriggio" : t.h < 21 ? "sera" : "notte");
        b.classList.toggle("is-night", t.h < 6 || t.h >= 18);
      });
    }
    tick();
    setInterval(tick, 1000);
  }
  /* alba e tramonto a Tokyo (algoritmo del NOAA, semplificato) */
  function sunTimes() {
    var box = qa("[data-ct-sun]");
    if (!box.length || sunTimes.on) return;
    sunTimes.on = 1;
    var lat = 35.6762,
      lng = 139.6503,
      now = new Date(),
      start = Date.UTC(now.getUTCFullYear(), 0, 0),
      N = Math.floor((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - start) / 864e5),
      rad = Math.PI / 180;
    function calc(rise) {
      var lh = lng / 15,
        t = N + ((rise ? 6 : 18) - lh) / 24,
        M = 0.9856 * t - 3.289,
        L = M + 1.916 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 282.634;
      L = (L + 360) % 360;
      var RA = Math.atan(0.91764 * Math.tan(L * rad)) / rad;
      RA = (RA + 360) % 360;
      RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
      var sd = 0.39782 * Math.sin(L * rad),
        cd = Math.cos(Math.asin(sd)),
        ch = (Math.cos(90.833 * rad) - sd * Math.sin(lat * rad)) / (cd * Math.cos(lat * rad));
      if (ch > 1 || ch < -1) return null;
      var Hh = rise ? 360 - Math.acos(ch) / rad : Math.acos(ch) / rad;
      Hh /= 15;
      var T = Hh + RA - 0.06571 * t - 6.622,
        UT = (T - lh + 48) % 24;
      var u = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) + UT * 36e5);
      try {
        return new Intl.DateTimeFormat("it-IT", { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit" }).format(u);
      } catch (e) {
        return pad(u.getHours()) + ":" + pad(u.getMinutes());
      }
    }
    var r = calc(true),
      s = calc(false);
    box.forEach(function (b) {
      qa("[data-sun]", b).forEach(function (x) {
        x.textContent = attr(x, "data-sun") === "rise" ? r || "--:--" : s || "--:--";
      });
    });
  }
  /* la fase della luna: da un anno, con la sua cicatrice di luce */
  var FASI = ["Luna nuova", "Falce crescente", "Primo quarto", "Gibbosa crescente", "Luna piena", "Gibbosa calante", "Ultimo quarto", "Falce calante"];
  function moon() {
    var box = qa("[data-ct-moon]");
    if (!box.length || moon.on) return;
    moon.on = 1;
    var syn = 29.530588853,
      ref = Date.UTC(2000, 0, 6, 18, 14),
      age = (((Date.now() - ref) / 864e5) % syn + syn) % syn,
      f = age / syn,
      idx = Math.round(f * 8) % 8,
      lit = Math.round((1 - Math.cos(f * 2 * Math.PI)) * 50);
    /* il disco: la parte illuminata disegnata con due archi */
    var k = Math.cos(f * 2 * Math.PI),
      wax = f < 0.5,
      rx = Math.abs(k) * 9;
    var path = wax ? "M12 3a9 9 0 0 1 0 18a" + rx + " 9 0 0 " + (k > 0 ? 1 : 0) + " 0-18z" : "M12 3a9 9 0 0 0 0 18a" + rx + " 9 0 0 " + (k > 0 ? 0 : 1) + " 0-18z";
    box.forEach(function (b) {
      qa("[data-moon]", b).forEach(function (x) {
        var k2 = attr(x, "data-moon");
        if (k2 === "n") x.textContent = FASI[idx];
        else if (k2 === "p") x.textContent = lit + "% illuminata";
        else if (k2 === "i") x.innerHTML = '<svg viewBox="0 0 24 24" class="ct-moon" aria-hidden="true"><circle cx="12" cy="12" r="9" class="m-d"/><path class="m-l" d="' + path + '"/><path class="m-c" d="M13.5 3.2 12 7.5l1.6 1.8-2 4 1.2 1.4-1.6 5.1"/></svg>';
      });
      b.classList.toggle("is-full", idx === 4);
    });
  }
  /* il cielo sopra Tokyo (Open-Meteo, senza chiavi), tenuto da parte per 20 minuti */
  var WX = [
    [[0], "Sereno", "sun", "moon"],
    [[1, 2], "Qualche nuvola", "partly", "nightc"],
    [[3], "Coperto", "cloud", "cloud"],
    [[45, 48], "Nebbia sulla Baia", "fog", "fog"],
    [[51, 53, 55, 56, 57], "Pioviggine", "rain", "rain"],
    [[61, 63, 65, 66, 67, 80, 81, 82], "Pioggia", "rain", "rain"],
    [[71, 73, 75, 77, 85, 86], "Neve", "snow", "snow"],
    [[95, 96, 99], "Temporale", "storm", "storm"],
  ];
  function wxPaint(j) {
    var cu = (j && j.current) || {},
      code = +cu.weather_code,
      day = +cu.is_day === 1,
      w = WX.filter(function (x) {
        return x[0].indexOf(code) >= 0;
      })[0] || [[], "Il cielo di Tokyo", "cloud", "cloud"];
    qa(".ct-wx-t").forEach(function (x) {
      x.textContent = isFinite(cu.temperature_2m) ? Math.round(cu.temperature_2m) + "°" : "--°";
    });
    qa(".ct-wx-d").forEach(function (x) {
      x.textContent = w[1];
    });
    qa(".ct-wx-w").forEach(function (x) {
      x.textContent = isFinite(cu.wind_speed_10m) ? Math.round(cu.wind_speed_10m) + " km/h" : "–";
    });
    qa(".ct-wx-i").forEach(function (x) {
      x.innerHTML = ico(day ? w[2] : w[3]);
    });
  }
  function weather() {
    if (!q("[data-ct-wx]") || weather.on) return;
    weather.on = 1;
    var key = "ct-wx",
      old = null;
    try {
      old = JSON.parse(sessionStorage.getItem(key) || "null");
    } catch (e) {}
    if (old && Date.now() - old.at < 20 * 60000) {
      wxPaint(old.j);
      return;
    }
    fetch("https://api.open-meteo.com/v1/forecast?latitude=35.68&longitude=139.69&current=temperature_2m,weather_code,wind_speed_10m,is_day&timezone=Asia%2FTokyo")
      .then(function (r) {
        return r.json();
      })
      .then(function (j) {
        wxPaint(j);
        try {
          sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), j: j }));
        } catch (e) {}
      })
      .catch(function () {
        qa(".ct-wx-d").forEach(function (x) {
          x.textContent = "La Cupola non risponde";
        });
      });
  }

  /* ---------- la luce del Cristallo, i Riflessi e l'Incrinatura: li regola lo staff nel riquadro homepage ---------- */
  var LUCE = [
    ["", ""],
    ["Fioca", "La Cupola trema a ogni tramonto. Restate in casa."],
    ["Incerta", "Si spegne e si riaccende. I fiori sbocciano fuori stagione."],
    ["Stabile", "La Cupola tiene. Per stanotte."],
    ["Viva", "Il Cristallo canta: le Schegge rispondono."],
    ["Piena", "Per una notte, tutto come prima."],
  ];
  var RIFLESSI = [
    ["", ""],
    ["Quiete", "Gli specchi riflettono e basta. Quasi."],
    ["Sussurri", "Qualcuno giura che il suo riflesso ha sbattuto le palpebre in ritardo."],
    ["Avvistamenti", "Volti perfetti nelle vetrine di Shinjuku."],
    ["Caccia", "I Riflessi escono dagli specchi. Non andate in giro da soli."],
    ["Marea", "Tutte le Stelle Minori alla Reggenza. Subito."],
  ];
  var FASI_R = [
    ["La Notte dell’Incrinatura", "21 dicembre 3026: durante la Festa del Millennio il Cristallo d’Argento si incrina"],
    ["Il Palazzo Sigillato", "Il Palazzo si chiude in un guscio di cristallo: la Regina e le prime Guardiane spariscono"],
    ["La Pioggia di Schegge", "Migliaia di frammenti cadono sulla città e risvegliano le Stelle Minori"],
    ["I Riflessi", "Negli specchi qualcosa comincia a guardare indietro"],
    ["La Seconda Alba", "Qualcuno dovrà ricomporre il Cristallo, e decidere chi lo custodirà"],
  ];
  function seg5(n) {
    var s = "";
    for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= n ? "on" : "") + '" style="--i:' + i + '"></i>';
    return s;
  }
  function levels() {
    qa("[data-ct-light]").forEach(function (b) {
      if (b.getAttribute("data-on")) return;
      b.setAttribute("data-on", "1");
      var n = Math.max(1, Math.min(5, parseInt(attr(b, "data-ct-light"), 10) || 3));
      b.style.setProperty("--lv", n);
      b.classList.add("lv-" + n, "is-light");
      b.innerHTML = '<span class="ct-al-k">Luce del Cristallo</span><span class="ct-al-seg" aria-hidden="true">' + seg5(n) + '</span><span class="ct-al-v"><b>' + LUCE[n][0] + "</b><small>" + LUCE[n][1] + "</small></span>";
    });
    qa("[data-ct-mirror]").forEach(function (b) {
      if (b.getAttribute("data-on")) return;
      b.setAttribute("data-on", "1");
      var n = Math.max(1, Math.min(5, parseInt(attr(b, "data-ct-mirror"), 10) || 3));
      b.style.setProperty("--lv", n);
      b.classList.add("lv-" + n, "is-mirror");
      b.innerHTML = '<span class="ct-al-k">Riflessi</span><span class="ct-al-seg" aria-hidden="true">' + seg5(n) + '</span><span class="ct-al-v"><b>' + RIFLESSI[n][0] + "</b><small>" + RIFLESSI[n][1] + "</small></span>";
    });
    qa("[data-ct-phase]").forEach(function (b) {
      if (b.getAttribute("data-on")) return;
      b.setAttribute("data-on", "1");
      var n = Math.max(1, Math.min(5, parseInt(attr(b, "data-ct-phase"), 10) || 3)),
        keys = ["europa", "ganimede", "cometa", "algol", "polaris"];
      b.style.setProperty("--ph", n);
      b.innerHTML =
        '<ol class="ct-ph-l">' +
        FASI_R.map(function (x, i) {
          return (
            '<li class="' + (i + 1 < n ? "is-past" : i + 1 === n ? "is-now" : "is-next") + '" style="--i:' + i + '"><span class="ct-ph-r">' + R(keys[i]) + "</span><b><em>0" + (i + 1) + "</em>" + esc(x[0]) + "</b><small>" + esc(x[1]) + "</small></li>"
          );
        }).join("") +
        '</ol><span class="ct-ph-bar" aria-hidden="true"><i style="width:' + ((n - 1) / 4) * 100 + '%"></i></span>';
    });
  }

  /* ---------- il terminale della Reggenza: una pillola in basso a sinistra, su ogni pagina ---------- */
  function ctState() {
    var st = {};
    try {
      st = JSON.parse(localStorage.getItem("ct-state") || "{}") || {};
    } catch (e) {}
    var el = q(".v2-state");
    if (el) {
      ["light", "mirror", "phase", "dome", "gelo"].forEach(function (k) {
        var v = attr(el, "data-" + k);
        if (v != null && v !== "") st[k] = v;
      });
      try {
        localStorage.setItem("ct-state", JSON.stringify(st));
      } catch (e) {}
    }
    return st;
  }
  window.CT_STATE = ctState;
  function terminal() {
    if (q("#ct-sys") || !B) return;
    var st = ctState(),
      w = d.createElement("div");
    w.id = "ct-sys";
    w.className = "ct-sys";
    w.setAttribute("data-ct-clock", "1");
    w.setAttribute("data-ct-sun", "1");
    w.setAttribute("data-ct-moon", "1");
    w.setAttribute("data-ct-wx", "1");
    w.innerHTML =
      '<button type="button" class="ct-sys-pill" aria-expanded="false" aria-controls="ct-sys-panel" title="Il terminale della Reggenza">' +
      '<i class="ct-sys-dot" aria-hidden="true"></i><span class="ct-sys-air">IN ONDA</span><span class="ct-sys-sep" aria-hidden="true">/</span>' +
      '<span>TYO <b data-c="hm">--:--</b></span><span class="ct-sys-sep" aria-hidden="true">/</span>' +
      '<span class="ct-sys-moon"><i class="ct-moon-i" data-moon="i"></i><b data-moon="n">&hellip;</b></span><span class="ct-sys-sep ct-sys-x" aria-hidden="true">/</span>' +
      '<span class="ct-sys-x"><i class="ct-wx-i"></i><b class="ct-wx-t">--&deg;</b></span></button>' +
      '<div class="ct-sys-panel ct-alm" id="ct-sys-panel" hidden>' +
      '<header class="ct-alm-h"><span class="ct-alm-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="ct-alm-k">Reggenza&middot;net</span><b>anno <span data-c="y">3027</span> &middot; <span data-c="season">&nbsp;</span></b></header>' +
      '<div class="ct-alm-lcd"><b data-c="hm">--:--</b><em data-c="s">--</em><span><i data-c="wd">&nbsp;</i> <i data-c="date">&nbsp;</i><small>ora di Tokyo &middot; <u data-c="part">&nbsp;</u></small></span></div>' +
      '<ul class="ct-alm-l">' +
      '<li><i class="ct-i" data-ico="sunrise"></i><span>Alba</span><b data-sun="rise">--:--</b></li>' +
      '<li><i class="ct-i" data-ico="sunset"></i><span>Tramonto</span><b data-sun="set">--:--</b></li>' +
      '<li><i class="ct-moon-i" data-moon="i"></i><span>Luna</span><b><span data-moon="n">&hellip;</span><small data-moon="p"></small></b></li>' +
      '<li><i class="ct-wx-i"></i><span>Cielo</span><b><span class="ct-wx-t">--&deg;</span> <small class="ct-wx-d">la Cupola guarda il cielo&hellip;</small></b></li>' +
      '<li><i class="ct-i" data-ico="shield"></i><span>Cupola</span><b class="ct-dome">' + esc(st.dome || "Tiene, per ora") + "</b></li></ul>" +
      '<div class="ct-level" data-ct-light="' + esc(st.light || 3) + '"></div><div class="ct-level" data-ct-mirror="' + esc(st.mirror || 3) + '"></div></div>';
    B.appendChild(w);
    icons(w);
    var pill = q(".ct-sys-pill", w),
      panel = q(".ct-sys-panel", w);
    pill.addEventListener("click", function () {
      var on = panel.hidden;
      panel.hidden = !on;
      pill.setAttribute("aria-expanded", String(on));
      w.classList.toggle("is-open", on);
    });
    d.addEventListener("click", function (e) {
      if (!panel.hidden && !e.target.closest("#ct-sys")) {
        panel.hidden = true;
        pill.setAttribute("aria-expanded", "false");
        w.classList.remove("is-open");
      }
    });
  }

  /* ---------- chi c'e' adesso ---------- */
  function online() {
    var box = q("[data-ct-online]");
    if (!box || box.getAttribute("data-on")) return;
    var us = qa(".stats ol.users > li > a, .stats .users a[href*='MID=']");
    var seen = {},
      list = [];
    us.forEach(function (a) {
      var n = (a.textContent || "").trim();
      if (!n || seen[n] || /snapshot|bot\b/i.test(n)) return;
      seen[n] = 1;
      list.push('<li><a href="' + esc(a.getAttribute("href")) + '"><i aria-hidden="true"></i><span>' + esc(n) + "</span></a></li>");
    });
    var g = q(".stats .online_guests"),
      gn = g ? +((g.textContent || "").match(/\d+/) || [0])[0] : 0;
    if (gn) list.push('<li class="is-none">e ' + gn + (gn === 1 ? " ospite" : " ospiti") + " fuori dalla Cupola: non vedono niente</li>");
    if (!list.length && !q(".stats")) return;
    box.setAttribute("data-on", "1");
    box.innerHTML = list.length ? list.join("") : '<li class="is-none">Nessuna stella accesa, per ora.</li>';
    qa("[data-ct-online-n]").forEach(function (n) {
      n.textContent = Object.keys(seen).length;
    });
  }

  /* ---------- in fondo a ogni pagina: una frase diversa a ogni visita ---------- */
  var FRASI = [
    "Il Cristallo si è incrinato una volta. Nessuno ha promesso che non succederà di nuovo.",
    "Non fidarti del tuo riflesso: lui ti conosce meglio di te.",
    "Ogni Crepa è un pezzo di luce che qualcuno ha pagato.",
    "A Crystal Tokyo non si invecchiava. Adesso sì, un poco alla volta.",
    "Una Scheggia, un nome stellare, una promessa: il resto si impara.",
    "La Luna ha una cicatrice. Anche tu, prima o poi.",
    "Le Stelle Minori brillano meno. Ma sono tante.",
    "Il Palazzo dorme. La città, per fortuna, no.",
  ];
  function foot() {
    var q0 = q(".ct-foot q");
    if (!q0 || q0.getAttribute("data-on")) return;
    q0.setAttribute("data-on", "1");
    q0.textContent = FRASI[Math.floor(Math.random() * FRASI.length)];
    var y = q(".ct-foot [data-c=y]");
    if (y) y.textContent = gameYear();
  }
  /* nelle discussioni di gioco il testo diventa racconto */
  function gameTopic() {
    if (B.id !== "topic" && B.id !== "forum") return;
    var m = String(B.className).match(/(^|\s)f(\d+)(\s|$)/),
      ids = C.turnSections || [];
    if (m && ids.indexOf(m[2]) >= 0) H.classList.add(B.id === "topic" ? "ex-game-topic" : "ct-game-sec");
  }
  /* la carta olografica della scheda si inclina sotto il cursore */
  function tilt() {
    qa("[data-ct-tilt]").forEach(function (c) {
      if (c.getAttribute("data-on") || RM) return;
      c.setAttribute("data-on", "1");
      c.addEventListener(
        "pointermove",
        function (e) {
          if (e.pointerType === "touch") return;
          var r = c.getBoundingClientRect(),
            px = (e.clientX - r.left) / r.width,
            py = (e.clientY - r.top) / r.height;
          c.style.setProperty("--rx", ((0.5 - py) * 10).toFixed(2) + "deg");
          c.style.setProperty("--ry", ((px - 0.5) * 12).toFixed(2) + "deg");
          c.style.setProperty("--hx", (px * 100).toFixed(1) + "%");
          c.style.setProperty("--hy", (py * 100).toFixed(1) + "%");
          c.classList.add("is-tilt");
        },
        { passive: true },
      );
      c.addEventListener("pointerleave", function () {
        c.classList.remove("is-tilt");
        c.style.setProperty("--rx", "0deg");
        c.style.setProperty("--ry", "0deg");
      });
    });
  }
  function decorate() {
    gameTopic();
    tilt();
    themeNames();
    foot();
    band();
    compact();
    fireBtn();
    seals();
    icons();
  }

  /* =====================================================================
     HOMEPAGE
     ===================================================================== */
  var castP = null;
  function cast() {
    if (castP) return castP;
    if (window.OLF_PG) {
      castP = window.OLF_PG.all()
        .then(function (l) {
          return (l || []).filter(function (c) {
            return c && c.nome;
          });
        })
        .catch(function () {
          return [];
        });
      return castP;
    }
    return Promise.resolve([]);
  }
  function vOf(c) {
    return (window.NR && window.NR.villageOf && window.NR.villageOf(c)) || (window.NR && window.NR.NONE) || {};
  }
  function raceOf(c) {
    var r = window.ctRace ? window.ctRace(c) : null;
    if (r) return r.k;
    var v = vOf(c);
    return v.sp || "altro";
  }
  /* ---------- il censimento: quanti personaggi per popolo (vive nel Registro delle Stelle) ---------- */
  window.CT_CENSUS = function () {
    census();
  };
  function census() {
    var box = q("[data-ct-census]");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    var P = window.CT_POPOLI || [],
      G = window.OLF_GODS || [],
      GL = window.OLF_GLYPH || function () {
        return "";
      };
    function glyphFor(p) {
      if (p[4]) return '<svg class="olf-sym" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p[4] + "</svg>";
      var g = G.filter(function (x) {
        return x.sp === p[0];
      })[0];
      return g ? GL(g) : "";
    }
    box.innerHTML = P.map(function (p) {
      return '<div class="ct-cn" data-k="' + p[0] + '" style="--vc:' + p[3] + '"><span class="ct-cn-b">' + glyphFor(p) + "</span><b>" + esc(p[1]) + '</b><em data-n="0">0</em><small>' + esc(p[2]) + '</small><i class="ct-cn-bar"><u></u></i></div>';
    }).join("");
    cast().then(function (list) {
      var n = {},
        tot = 0;
      list.forEach(function (c) {
        if (!(c.sheet && c.sheet.ok)) return;
        var k = raceOf(c);
        n[k] = (n[k] || 0) + 1;
        tot++;
      });
      qa(".ct-cn", box).forEach(function (el) {
        var k = attr(el, "data-k"),
          e = q("em", el),
          x = n[k] || 0;
        e.textContent = x;
        e.setAttribute("data-n", x);
        el.classList.toggle("is-zero", !x);
        el.style.setProperty("--p", tot ? Math.round((x / tot) * 100) + "%" : "0%");
      });
      qa("[data-ct-total]").forEach(function (t) {
        t.textContent = tot;
      });
    });
  }
  /* ---------- ultimi arrivi ---------- */
  function arrivals() {
    var box = q("[data-ct-new]");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    cast().then(function (list) {
      var last = list
        .slice()
        .sort(function (a, b) {
          return +((b.sheet && b.sheet.t) || 0) - +((a.sheet && a.sheet.t) || 0);
        })
        .slice(0, 5);
      if (!last.length) return;
      box.innerHTML = last
        .map(function (c) {
          var v = vOf(c),
            r = window.ctRace ? window.ctRace(c) : null;
          return (
            '<li><a href="' + esc((c.sheet && c.sheet.href) || "/?act=Profile&MID=" + c.mid) + '" style="--vc:' + esc(v.c || "#E58FB8") + '">' +
            '<span class="ct-na-pic">' + (/^https?:/.test(c.ritratto || "") ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(c.nome.charAt(0)) + "</i>") + "</span>" +
            '<span class="ct-na-t"><b>' + esc(c.nome) + "</b><small>" + esc([r ? r.n : "", c.casata].filter(Boolean).join(" · ") || v.name || "") + "</small></span>" +
            (c.sheet && !c.sheet.ok ? '<em class="is-rev">in revisione</em>' : "<em>" + esc(v.name || "registrato") + "</em>") +
            "</a></li>"
          );
        })
        .join("");
    });
  }

  /* ---------- la Rosa di Cristallo: la citta' disegnata intorno al Palazzo ---------- */
  var DIST = [
    { f: "65102412", id: "palazzo", n: "I Giardini del Palazzo", k: "Il centro di tutto · sotto il guscio", c: "#F3ECFF", hq: 1, r0: 0, r1: 92,
      d: "Al centro della città il Palazzo di Cristallo è chiuso in un guscio opaco da un anno. Intorno restano i giardini pensili, la Sala della Reggenza e l’Ufficio delle Stelle Minori, dove ogni nuova Senshi dovrebbe presentarsi. Dovrebbe.",
      p: ["Il guscio del Palazzo", "La Sala della Reggenza", "L’Ufficio delle Stelle Minori"], ctl: "Il Consiglio di Reggenza", r: 2 },
    { f: "65123613", id: "juban", n: "Azabu-Juban", k: "Il quartiere più antico", c: "#FFB3C7", a0: -50, a1: 40, r0: 112, r1: 330,
      d: "Case basse, vicoli in salita, il santuario sulla collina, caffè dove il tempo sembra fermo e sale giochi con i cabinati di mille anni fa. Le prime Guardiane erano ragazze di qui: i vecchi lo raccontano ancora, e nessuno li prende sul serio.",
      p: ["Il santuario sulla collina", "La sala giochi Kirakira", "Il caffè dei gatti"], ctl: "I vecchi del quartiere", r: 1 },
    { f: "65123616", id: "specchi", n: "Il Quartiere degli Specchi", k: "Shinjuku · dopo il tramonto", c: "#9FE6E0", a0: 40, a1: 130, r0: 112, r1: 330,
      d: "Grattacieli di vetro, vetrine infinite e la Maison Mirage, la casa di bellezza che promette un volto perfetto per sempre. Da quando c’è l’Incrinatura, qui i riflessi si muovono con un passo di ritardo.",
      p: ["La Maison Mirage", "Il viale delle vetrine", "L’hotel senza specchi"], ctl: "La Maison Mirage", r: 5 },
    { f: "65123615", id: "baia", n: "La Baia di Cristallo", k: "Odaiba e il porto stellare", c: "#8EC9F5", a0: 130, a1: 220, r0: 112, r1: 330, sea: 1,
      d: "Il ponte arcobaleno, lo spazioporto delle navette per la Luna, i magazzini del Sindacato della Baia e, di notte, il mercato delle Schegge sul molo 9: si compra luce a peso, e non si fanno domande.",
      p: ["Il molo 9", "Lo spazioporto di Odaiba", "I magazzini del Sindacato"], ctl: "Il Sindacato della Baia", r: 4 },
    { f: "65123614", id: "shibuya", n: "Shibuya Prisma", k: "Il cuore pop", c: "#E9A6F2", a0: 220, a1: 310, r0: 112, r1: 330,
      d: "L’incrocio più famoso del mondo, sotto mille megaschermi. Idol, moda, cabine per le foto e negozi aperti tutta la notte. Le Stelle Libere ci girano i loro video, e la Reggenza fa finta di non vederli.",
      p: ["L’incrocio dei mille schermi", "La torre Prisma 109", "Il palco sul tetto"], ctl: "Le Stelle Libere", r: 3 },
    { f: "65123617", id: "cupola", n: "Oltre la Cupola", k: "Il Gelo", c: "#CFE3F7", ring: 1, r0: 366, r1: 470,
      d: "Fuori dalla Cupola la luce del Cristallo non arriva: c’è il Gelo, la vecchia Tokyo addormentata sotto il ghiaccio, e qualcuno che ci vive lo stesso. Da quando la Cupola trema, il ghiaccio avanza di qualche metro ogni notte.",
      p: ["La Tokyo sommersa", "Il varco nord", "L’accampamento dei Senza Luce"], ctl: "Nessuno", r: 4 },
  ];
  function rp(r, a) {
    var t = (a * Math.PI) / 180;
    return [+(500 + r * Math.sin(t)).toFixed(1), +(500 - r * Math.cos(t)).toFixed(1)];
  }
  function sector(r0, r1, a0, a1) {
    a0 += 1.2;
    a1 -= 1.2;
    var lg = a1 - a0 > 180 ? 1 : 0,
      A = rp(r1, a0),
      Bq = rp(r1, a1),
      Cq = rp(r0, a1),
      Dq = rp(r0, a0);
    return "M" + A + "A" + r1 + " " + r1 + " 0 " + lg + " 1 " + Bq + "L" + Cq + "A" + r0 + " " + r0 + " 0 " + lg + " 0 " + Dq + "Z";
  }
  function ring(r0, r1) {
    return "M500 " + (500 - r1) + "a" + r1 + " " + r1 + " 0 1 1 0 " + 2 * r1 + "a" + r1 + " " + r1 + " 0 1 1 0 -" + 2 * r1 + "ZM500 " + (500 - r0) + "a" + r0 + " " + r0 + " 0 1 0 0 " + 2 * r0 + "a" + r0 + " " + r0 + " 0 1 0 0 -" + 2 * r0 + "Z";
  }
  function arcLbl(r, a0, a1, id) {
    var mid = (a0 + a1) / 2,
      flip = ((mid % 360) + 360) % 360 > 90 && ((mid % 360) + 360) % 360 < 270,
      s = rp(r, flip ? a1 - 4 : a0 + 4),
      e = rp(r, flip ? a0 + 4 : a1 - 4);
    return '<path id="' + id + '" d="M' + s + "A" + r + " " + r + " 0 0 " + (flip ? 0 : 1) + " " + e + '" fill="none"/>';
  }
  function centerOf(D) {
    if (D.hq) return [500, 500];
    if (D.ring) return rp(418, 160);
    return rp((D.r0 + D.r1) / 2 + 12, (D.a0 + D.a1) / 2);
  }
  function mapArt() {
    var defs = "",
      shapes = "",
      lbls = "";
    DIST.forEach(function (D) {
      var path = D.hq ? "" : D.ring ? ring(D.r0, D.r1) : sector(D.r0, D.r1, D.a0, D.a1),
        mid = D.hq || D.ring ? 0 : (D.a0 + D.a1) / 2,
        off = rp(16, mid);
      if (path)
        shapes += '<path class="m-d' + (D.ring ? " is-ring" : "") + (D.sea ? " is-sea" : "") + '" data-f="' + D.f + '" d="' + path + '" fill-rule="evenodd" style="--dc:' + D.c + ";--dx:" + (off[0] - 500) + "px;--dy:" + (off[1] - 500) + 'px"><title>' + esc(D.n) + "</title></path>";
      if (!D.hq && !D.ring) {
        defs += arcLbl(D.r1 - 30, D.a0, D.a1, "ct-al-" + D.id);
        lbls += '<text class="m-lbl"><textPath href="#ct-al-' + D.id + '" startOffset="50%" text-anchor="middle">' + esc(D.n.toUpperCase()) + "</textPath></text>";
      }
    });
    defs += arcLbl(452, 200, 320, "ct-al-cupola");
    lbls += '<text class="m-lbl is-out"><textPath href="#ct-al-cupola" startOffset="50%" text-anchor="middle">OLTRE LA CUPOLA &middot; IL GELO</textPath></text>';
    var spokes = "",
      dots = "";
    for (var i = 0; i < 48; i++) {
      var a = i * 7.5,
        p1 = rp(i % 2 ? 140 : 118, a),
        p2 = rp(i % 3 ? 300 : 326, a);
      spokes += "M" + p1 + "L" + p2;
    }
    for (var j = 0; j < 70; j++) {
      var rr = 372 + ((j * 37) % 96),
        aa = (j * 47) % 360,
        pp = rp(rr, aa);
      dots += '<circle cx="' + pp[0] + '" cy="' + pp[1] + '" r="' + (0.8 + (j % 4) * 0.5) + '"/>';
    }
    return (
      '<svg class="ct-map-art" viewBox="0 0 1000 1000" role="group" aria-label="Crystal Tokyo: i quartieri del gioco">' +
      '<defs><radialGradient id="ct-pal" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".45" stop-color="#E9DDFF" stop-opacity=".55"/><stop offset="1" stop-color="#B9A6FF" stop-opacity="0"/></radialGradient>' +
      '<pattern id="ct-wv" width="22" height="10" patternUnits="userSpaceOnUse"><path d="M0 5c3-3 8-3 11 0s8 3 11 0" class="m-wave"/></pattern>' +
      '<linearGradient id="ct-iri" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB3D9"/><stop offset=".35" stop-color="#B8C8FF"/><stop offset=".65" stop-color="#A6F0E4"/><stop offset="1" stop-color="#FFE1B8"/></linearGradient>' +
      defs +
      "</defs>" +
      '<circle class="m-sky" cx="500" cy="500" r="498" data-sea="1"/>' +
      '<g class="m-frost" pointer-events="none">' + dots + "</g>" +
      shapes +
      '<path class="m-wv" d="' + sector(112, 330, 130, 220) + '" fill="url(#ct-wv)" pointer-events="none"/>' +
      '<g class="m-deco" pointer-events="none"><path class="m-spoke" d="' + spokes + '"/>' +
      '<circle class="m-orbit" cx="500" cy="500" r="104"/><circle class="m-orbit" cx="500" cy="500" r="222"/><circle class="m-dome" cx="500" cy="500" r="348"/><circle class="m-orbit is-thin" cx="500" cy="500" r="476"/></g>' +
      '<g class="m-pal" data-f="65102412" role="button" aria-label="I Giardini del Palazzo"><circle cx="500" cy="500" r="92" fill="url(#ct-pal)" class="m-pal-glow"/><circle cx="500" cy="500" r="64" class="m-pal-ring"/>' +
      '<path class="m-pal-c" d="M500 442l30 34-30 82-30-82zM470 476h60M485 476l15 82 15-82M500 442l-15 34M500 442l15 34"/></g>' +
      '<path class="m-crack" d="M532 470 574 438 590 446 642 386 664 392 712 330 742 336 808 262 830 266 890 196" pointer-events="none"/>' +
      '<g class="m-lbls" pointer-events="none">' + lbls + "</g>" +
      "</svg>"
    );
  }
  function secCard(f) {
    var li = q('.board li[id="f' + f + '"]') || q(".board .f" + f),
      o = { n: 0, last: null, isNew: false };
    if (!li) return o;
    var cnt = q(".wg-count", li),
      m = cnt ? String(cnt.textContent).match(/\d+/) : null;
    o.n = m ? +m[0] : 0;
    o.isNew = /(^|\s)on(\s|$)/.test(li.className);
    return o;
  }
  var LIVE = {};
  function liveTopics(f) {
    if (LIVE[f]) return LIVE[f];
    LIVE[f] = fetch("/?f=" + f, { credentials: "same-origin" })
      .then(function (r) {
        return r.arrayBuffer();
      })
      .then(function (buf) {
        try {
          return new TextDecoder(d.characterSet || "utf-8").decode(buf);
        } catch (e) {
          return new TextDecoder().decode(buf);
        }
      })
      .then(function (h) {
        var doc = new DOMParser().parseFromString(h, "text/html");
        return qa("ol.big_list > li", doc)
          .filter(function (li) {
            return q(".bb h3 a", li);
          })
          .slice(0, 4)
          .map(function (li) {
            var a = q(".bb h3 a", li),
              r = q(".yy .replies em", li);
            return {
              t: a.textContent.trim(),
              h: a.getAttribute("href"),
              d: ((q(".bb .desc", li) || {}).textContent || "").trim(),
              w: ((q(".zz .when", li) || {}).textContent || "").trim(),
              who: ((q(".zz .who a", li) || {}).textContent || "").trim(),
              r: r ? +r.textContent || 0 : 0,
              on: !/(^|\s)off(\s|$)/.test(li.className),
            };
          });
      })
      .catch(function () {
        return [];
      });
    return LIVE[f];
  }
  function risk(n) {
    var s = "";
    for (var i = 1; i <= 5; i++) s += "<i" + (i <= n ? ' class="on"' : "") + "></i>";
    return '<span class="ct-risk" style="--r:' + n + '">' + s + "</span>";
  }
  function map() {
    var box = q("[data-ct-map]");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    var S = C.sections || {};
    var info = {};
    DIST.forEach(function (D) {
      info[D.f] = secCard(D.f);
    });
    box.innerHTML =
      '<div class="ct-map"><div class="ct-map-world">' + mapArt() +
      DIST.map(function (D) {
        var I = info[D.f],
          p = centerOf(D);
        return (
          '<button type="button" class="ct-pin' + (D.hq ? " is-hq" : "") + (I.isNew ? " is-new" : "") + '" data-f="' + D.f + '" style="left:' + p[0] / 10 + "%;top:" + p[1] / 10 + "%;--dc:" + D.c + '" aria-label="' + esc(D.n) + '"><i></i>' +
          (I.n ? '<em class="ct-pin-n" title="Giocate aperte">' + I.n + "</em>" : "") + "</button>"
        );
      }).join("") +
      "</div>" +
      '<p class="ct-map-k">passa su un quartiere &middot; clic per aprirne la voce</p>' +
      "</div>" +
      '<aside class="ct-dist" aria-live="polite"><div class="ct-dist-in"><div class="ct-dchips" role="toolbar" aria-label="Quartieri">' +
      DIST.map(function (D) {
        return '<button type="button" data-f="' + D.f + '" style="--dc:' + D.c + '"><i></i>' + esc(D.n) + "</button>";
      }).join("") +
      '</div><div class="ct-dcard"></div></div></aside>';
    var stage = q(".ct-map", box),
      card = q(".ct-dcard", box),
      cur = "";
    function intro() {
      var tot = 0,
        hot = null;
      DIST.forEach(function (D) {
        var I = info[D.f];
        tot += I.n;
        if (I.n && (!hot || I.n > info[hot.f].n)) hot = D;
      });
      card.style.removeProperty("--dc");
      card.className = "ct-dcard is-intro";
      card.innerHTML =
        '<div class="ct-dc-in"><p class="ct-dc-k">La Reggenza &middot; la Rosa di Cristallo</p><h3>Crystal Tokyo</h3>' +
        '<p class="ct-dc-q">Una città costruita a cerchi intorno a un Palazzo che dorme.</p>' +
        '<p class="ct-dc-d">Al centro il Palazzo sigillato, intorno i quattro quartieri, poi la Cupola di luce che tiene lontano il Gelo. Scegli un quartiere per aprirne la voce: chi lo controlla, quanti Riflessi ci girano e quali giocate sono aperte adesso.</p>' +
        '<dl class="ct-dc-meta"><div><dt>Luoghi</dt><dd>' + DIST.length + "</dd></div><div><dt>Giocate aperte</dt><dd>" + tot + "</dd></div><div><dt>Zona calda</dt><dd>" + (hot ? esc(hot.n) : "tutto tace") + "</dd></div></dl>" +
        '<p class="ct-dc-tip">Oltre l&rsquo;atmosfera: <a href="/?f=65123618">la Luna</a> &middot; <a href="/?f=65123619">le lune e i pianeti nani</a> &middot; <a href="/?f=65123620">le stelle lontane</a> &middot; <a href="/?f=65123621">il Mare dei Sogni</a></p></div>';
    }
    function show(D) {
      var I = info[D.f],
        s = S["f" + D.f] || {};
      card.className = "ct-dcard";
      card.style.setProperty("--dc", D.c);
      card.innerHTML =
        '<div class="ct-dc-img"' + (s.img ? ' style="background-image:url(' + esc(s.img.replace(/w=\d+/, "w=700")) + ')"' : "") + '><span class="ct-dc-k">' + esc(D.k) + "</span><h3>" + esc(D.n) + "</h3>" +
        '<button type="button" class="ct-dc-x" data-x="1" aria-label="Torna a tutta la citt&agrave;">&times;</button></div>' +
        '<div class="ct-dc-in">' +
        (s.quote ? '<p class="ct-dc-q">' + esc(s.quote) + "</p>" : "") +
        '<p class="ct-dc-d">' + esc(D.d) + "</p>" +
        '<dl class="ct-dc-meta"><div><dt>Controllo</dt><dd>' + esc(D.ctl) + "</dd></div><div><dt>Riflessi</dt><dd>" + risk(D.r) + "</dd></div><div><dt>Giocate</dt><dd>" + (I.n ? I.n + (I.n === 1 ? " aperta" : " aperte") : "nessuna") + "</dd></div></dl>" +
        '<p class="ct-dc-l"><span>Luoghi</span>' + D.p.map(function (x) {
          return "<i>" + esc(x) + "</i>";
        }).join("") + "</p>" +
        '<p class="ct-dc-h">Ultime giocate</p><ul class="ct-dc-live"><li class="is-wait"><i></i><i></i><i></i></li></ul>' +
        '<p class="ct-dc-acts"><a class="ct-btn is-main" href="/?f=' + D.f + '">Entra &rarr;</a><a class="ct-btn" href="/?act=Post&amp;CODE=00&amp;f=' + D.f + '">+ Apri una giocata</a></p>' +
        "</div>";
      liveTopics(D.f).then(function (list) {
        if (cur !== D.f) return;
        var ul = q(".ct-dc-live", card);
        if (!ul) return;
        ul.innerHTML = list.length
          ? list
              .map(function (t) {
                return (
                  '<li><a href="' + esc(t.h) + '"' + (t.on ? ' class="is-new"' : "") + "><b>" + esc(t.t) + "</b>" + (t.d ? "<small>" + esc(t.d) + "</small>" : "") +
                  "<em>" + esc([t.w, t.who ? "di " + t.who : "", t.r ? t.r + (t.r === 1 ? " risposta" : " risposte") : "appena aperta"].filter(Boolean).join(" · ")) + "</em></a></li>"
                );
              })
              .join("")
          : '<li class="is-none">Qui tutto tace, per ora. Apri tu la prima giocata.</li>';
      });
    }
    function select(f) {
      var D = DIST.filter(function (x) {
        return x.f === f;
      })[0];
      cur = D ? D.f : "";
      qa(".m-d, .m-pal, .ct-pin, .ct-dchips button", box).forEach(function (el) {
        var on = attr(el, "data-f") === cur;
        el.classList.toggle("is-on", on);
        if (el.tagName === "BUTTON" && el.closest(".ct-dchips")) el.setAttribute("aria-pressed", String(on));
      });
      stage.classList.toggle("has-sel", !!D);
      if (D) show(D);
      else intro();
    }
    function hover(f, on) {
      qa('.m-d[data-f="' + f + '"], .m-pal[data-f="' + f + '"], .ct-pin[data-f="' + f + '"]', box).forEach(function (el) {
        el.classList.toggle("is-hover", on);
      });
      stage.classList.toggle("is-hovering", on);
    }
    /* la rosa segue appena il cursore, come un cristallo che si inclina alla luce */
    stage.addEventListener(
      "pointermove",
      function (e) {
        if (RM || e.pointerType === "touch") return;
        var r = stage.getBoundingClientRect();
        stage.style.setProperty("--tx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        stage.style.setProperty("--ty", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      },
      { passive: true },
    );
    stage.addEventListener("pointerleave", function () {
      stage.style.setProperty("--tx", 0);
      stage.style.setProperty("--ty", 0);
    });
    box.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest("[data-x]")) return select("");
      var hit = t.closest(".ct-pin, .ct-dchips button") || (t.closest && t.closest(".m-d, .m-pal"));
      if (hit) return select(attr(hit, "data-f") === cur ? "" : attr(hit, "data-f"));
      if (t.closest && t.closest("[data-sea]")) select("");
    });
    qa(".m-d, .m-pal, .ct-pin", box).forEach(function (el) {
      el.addEventListener("mouseenter", function () {
        hover(attr(el, "data-f"), true);
      });
      el.addEventListener("mouseleave", function () {
        hover(attr(el, "data-f"), false);
      });
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && cur) select("");
    });
    intro();
  }

  /* ---------- la testata: Crystal Tokyo di notte, la Luna incrinata, le Schegge che cadono
     e un prisma che segue il cursore ---------- */
  function hero() {
    var h = q("[data-ct-hero]");
    if (!h || h.getAttribute("data-on")) return;
    h.setAttribute("data-on", "1");
    var tx = 0.62,
      ty = 0.3,
      x = tx,
      y = ty,
      user = 0,
      t0 = performance.now();
    function set() {
      h.style.setProperty("--lx", (x * 100).toFixed(2) + "%");
      h.style.setProperty("--ly", (y * 100).toFixed(2) + "%");
      h.style.setProperty("--px", ((x - 0.5) * 2).toFixed(3));
      h.style.setProperty("--py", ((y - 0.5) * 2).toFixed(3));
    }
    set();
    h.addEventListener(
      "pointermove",
      function (e) {
        if (e.pointerType === "touch") return;
        var r = h.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width;
        ty = (e.clientY - r.top) / r.height;
        user = performance.now();
      },
      { passive: true },
    );
    /* la Luna: un clic e la cicatrice si accende */
    var mn = q("[data-ct-moonbtn]", h);
    if (mn)
      mn.addEventListener("click", function () {
        var on = !h.classList.contains("is-scar");
        h.classList.toggle("is-scar", on);
        mn.setAttribute("aria-pressed", String(on));
        var sp = q("span", mn);
        if (sp) sp.textContent = on ? "Nascondi la cicatrice" : "Guarda la Luna";
      });
    /* le Schegge: frammenti di luce che cadono lenti e brillano */
    var cv = q(".ct-shards", h),
      ctx = cv ? cv.getContext("2d") : null,
      W = 0,
      Hh = 0,
      dpr = Math.min(2, window.devicePixelRatio || 1),
      P = [];
    var HUES = ["255,179,217", "184,200,255", "166,240,228", "255,225,184", "255,255,255"];
    function size() {
      if (!cv) return;
      var r = h.getBoundingClientRect();
      W = r.width;
      Hh = r.height;
      cv.width = W * dpr;
      cv.height = Hh * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    if (ctx) {
      size();
      window.addEventListener("resize", size, { passive: true });
      for (var i = 0; i < 64; i++) P.push({ x: Math.random(), y: Math.random(), v: 0.0003 + Math.random() * 0.0009, s: 0.8 + Math.random() * 2.4, w: Math.random() * 6.28, r: Math.random() * 6.28, c: HUES[i % HUES.length], k: Math.random() < 0.35 });
    }
    function loop(now) {
      if (!RM) {
        if (now - user > 2600) {
          var k = (now - t0) / 1000;
          tx = 0.62 + Math.sin(k * 0.17) * 0.22;
          ty = 0.32 + Math.sin(k * 0.29 + 1) * 0.12;
        }
        x += (tx - x) * 0.06;
        y += (ty - y) * 0.06;
        set();
      }
      if (ctx && !RM && h.getBoundingClientRect().bottom > 0) {
        ctx.clearRect(0, 0, W, Hh);
        P.forEach(function (p) {
          p.w += 0.02;
          p.r += 0.006;
          p.y += p.v;
          if (p.y > 1.05) {
            p.y = -0.05;
            p.x = Math.random();
          }
          var px = (p.x + Math.sin(p.w * 0.5) * 0.012) * W,
            py = p.y * Hh,
            tw = 0.35 + 0.65 * Math.abs(Math.sin(p.w));
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(p.r);
          ctx.fillStyle = "rgba(" + p.c + "," + (0.18 + 0.5 * tw) + ")";
          if (p.k) {
            /* una scintilla a quattro punte */
            var z = p.s * 2.2 * tw;
            ctx.beginPath();
            ctx.moveTo(0, -z);
            ctx.quadraticCurveTo(0, 0, z, 0);
            ctx.quadraticCurveTo(0, 0, 0, z);
            ctx.quadraticCurveTo(0, 0, -z, 0);
            ctx.quadraticCurveTo(0, 0, 0, -z);
            ctx.fill();
          } else {
            /* una scheggia: un rombo sottile */
            ctx.beginPath();
            ctx.moveTo(0, -p.s * 2);
            ctx.lineTo(p.s * 0.7, 0);
            ctx.lineTo(0, p.s * 2);
            ctx.lineTo(-p.s * 0.7, 0);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        });
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
  /* le scorciatoie sotto la testata (il calendario si apre dalla clessidra della barra) */
  function quick() {
    qa("[data-ct-cal]").forEach(function (a) {
      if (a.getAttribute("data-on")) return;
      a.setAttribute("data-on", "1");
      a.addEventListener("click", function (e) {
        var b = q(".wg-topbar .al-tt-btn");
        if (!b) return;
        e.preventDefault();
        b.click();
      });
    });
  }

  /* =====================================================================
     IL CODICE D'ARGENTO: le discussioni della sezione Il Codice si scrivono in BBCode semplice
     e la skin le impagina. Regole di scrittura:
     - una riga tutta in grassetto = un capitolo (finisce nell'indice);
     - una riga tutta in corsivo e breve = un sottotitolo;
     - righe che iniziano con "- " = elenco; con "Nome: testo" diventano voci;
     - "Nota:", "Attenzione:", "Esempio:", "Consiglio:", "Importante:", "In breve:" a inizio riga = riquadri;
     - [tabella: dadi], [tabella: azioni], [tabella: vocazioni], [tabella: talenti], [tabella: astri],
       [tabella: retaggi] = tabelle automatiche;
     - un blocco [code] diventa un modello con il tasto Copia.
     ===================================================================== */
  var MANUAL = [
    ["81309955", "Ambientazione", "Crystal Tokyo, 3027: l’Incrinatura"],
    ["81309958", "Regolamento", "Come si gioca insieme"],
    ["81309959", "Stelle nel Buio", "Dadi, azioni, vocazioni, talenti, Astri"],
    ["81309962", "La scheda", "Come si scrive, con il modello"],
  ];
  var VOC_ACT = { paladino: ["Combattere", "Spezzare"], oracolo: ["Risuonare", "Osservare"], tecnomante: ["Programmare", "Studiare"], idol: ["Ispirare", "Incantare"], custode: ["Legare", "Risuonare"], fantasma: ["Mascherare", "Danzare"], mentore: ["Studiare", "Ispirare"], cacciatore: ["Osservare", "Mirare"] };
  var TU_M = { sempre: "Sempre attivo", giocata: "1 volta per giocata", scena: "1 volta per scena", resistere: "Per resistere", "tra le giocate": "Tra le giocate" };
  var RETAGGI = [
    ["senshi", "Senshi", "Eco", "Usi un Colpo stellare o chiedi all’Astro più di quanto sai: un dado in più o un effetto maggiore. A 4 la vita precedente prende la parola per una scena."],
    ["cristallino", "Cristallini", "Tempo", "Dai fondo alle forze che la luce del Cristallo ti ha regalato. A 4 il corpo presenta il conto: niente sforzi fino al riposo."],
    ["lunariano", "Lunariani", "Nostalgia", "Chiami un’arte lunare o un ricordo del Millennio d’Argento. A 4 il passato ti chiama e non senti altro."],
    ["mau", "Mau", "Giuramento", "Usi un dono di Mau (la forma di gatto, il segno sulla fronte, la memoria della tua stirpe). A 4 il giuramento ti obbliga a obbedire."],
    ["esule", "Esuli", "Deriva", "Chiami la luce della tua stella lontana. A 4 la stella ti richiama e perdi l’orientamento."],
    ["incrinato", "Incrinati", "Specchio", "Usi quello che lo specchio ti ha lasciato: vedere i Riflessi, attraversare un vetro. A 4 il tuo riflesso agisce al posto tuo."],
  ];
  function mWidget(k) {
    var GODS = window.OLF_GODS || [],
      GLY = window.OLF_GLYPH || function () {
        return "";
      };
    if (k === "azioni")
      return (
        '<div class="ct-mw ct-mw-act">' +
        (window.CT_ATTR || [])
          .map(function (A, i) {
            return (
              '<section style="--i:' + i + '"><header><b>' + esc(A[1]) + "</b><small>" + esc(A[2]) + "</small></header><ul>" +
              A[3]
                .map(function (x) {
                  return "<li><b>" + esc(x[2]) + "</b><span>" + esc(x[3]) + "</span></li>";
                })
                .join("") +
              "</ul></section>"
            );
          })
          .join("") +
        "</div>"
      );
    if (k === "vocazioni" || k === "archetipi")
      return (
        '<div class="ct-mw ct-mw-voc">' +
        GODS.map(function (g) {
          var a = VOC_ACT[g.k] || [];
          return (
            '<article style="--tc:' + g.c + '"><span class="fc-tal-g">' + GLY(g) + "</span><div><h4>" + esc(g.name) + "</h4><p>" + esc(g.land.split(":").slice(1).join(":").trim() || g.land) + "</p>" +
            (a.length ? '<p class="ct-mw-pts"><i>' + esc(a[0]) + " 2</i><i>" + esc(a[1]) + " 1</i></p>" : "") + "</div></article>"
          );
        }).join("") +
        "</div>"
      );
    if (k === "talenti") {
      var T = window.CT_TALENTI || {};
      return (
        '<div class="ct-mw ct-mw-tal"><div class="ct-mw-tabs" role="tablist">' +
        GODS.map(function (g, i) {
          return '<button type="button" role="tab" data-t="' + g.k + '" style="--tc:' + g.c + '" aria-selected="' + (i === 0) + '"><span class="fc-tal-g">' + GLY(g) + "</span>" + esc(g.name) + "</button>";
        }).join("") +
        "</div>" +
        GODS.map(function (g, i) {
          return (
            '<div class="fc-tals" data-p="' + g.k + '"' + (i ? " hidden" : "") + ">" +
            (T[g.k] || [])
              .map(function (t, j) {
                return '<article class="fc-tal" style="--tc:' + g.c + ";--i:" + j + '"><span class="fc-tal-g">' + GLY(g) + '</span><div><p class="fc-tal-k">' + esc(g.name + " · " + (TU_M[t[1]] || t[1])) + "</p><h4>" + esc(t[0]) + "</h4><p>" + esc(t[2]) + "</p></div></article>";
              })
              .join("") +
            "</div>"
          );
        }).join("") +
        "</div>"
      );
    }
    if (k === "rune" || k === "astri") {
      var RU = window.CT_ASTRI || {},
        TI = window.CT_TIERS || {},
        GR = [
          ["minore", "Stelle Minori", "Senza limiti: più Senshi possono avere lo stesso Astro, e l’elenco è aperto."],
          ["maggiore", "Stelle Maggiori", "Un posto ciascuna. Si chiedono alla Reggenza in Richieste e legami."],
          ["errante", "Stelle Erranti", "Tre posti, le luci di una stella spenta. Si chiedono alla Reggenza."],
        ];
      return GR.map(function (g) {
        var ks = Object.keys(RU).filter(function (x) {
          return (TI[x] || "minore") === g[0];
        });
        return (
          '<p class="ct-mw-tier is-' + g[0] + '"><b>' + esc(g[1]) + "</b><span>" + esc(g[2]) + "</span></p>" +
          '<div class="ct-mw ct-mw-rune is-' + g[0] + '">' +
          ks
            .map(function (x, i) {
              return '<figure class="ct-glyph" style="--i:' + i + '">' + R(x) + "<figcaption><b>" + esc(RU[x][0]) + "</b><small>" + esc(RU[x][1]) + "</small></figcaption></figure>";
            })
            .join("") +
          "</div>"
        );
      }).join("");
    }
    if (k === "retaggi")
      return (
        '<div class="ct-mw ct-mw-ret">' +
        RETAGGI.map(function (x) {
          var p = (window.CT_POPOLI || []).filter(function (y) {
            return y[0] === x[0];
          })[0];
          return '<article style="--tc:' + (p ? p[3] : "#E58FB8") + '"><p class="fc-tal-k">' + esc(x[1]) + "</p><h4>" + esc(x[2]) + '</h4><span class="ct-mw-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span><p>' + esc(x[3]) + "</p></article>";
        }).join("") +
        "</div>"
      );
    if (k === "dadi")
      return (
        '<div class="ct-mw ct-mw-dice">' +
        [
          ["6 6", "is-crit", "Supernova", "Due 6: riesci, con un vantaggio in più."],
          ["6", "is-ok", "Luce piena", "Riesci, senza conseguenze."],
          ["4 5", "is-mix", "Con un prezzo", "Riesci, ma qualcosa costa: una ferita, un rumore, un sospetto, una Crepa."],
          ["1 2 3", "is-ko", "Lo specchio vince", "Non riesci e la situazione peggiora."],
        ]
          .map(function (x) {
            return (
              '<article class="' + x[1] + '"><span class="ct-dice">' +
              x[0]
                .split(" ")
                .map(function (n) {
                  return '<i data-n="' + n + '">' + n + "</i>";
                })
                .join("") +
              "</span><h4>" + x[2] + "</h4><p>" + x[3] + "</p></article>"
            );
          })
          .join("") +
        "</div>"
      );
    return "";
  }
  function manual() {
    if (B.id !== "topic" || !/(^|\s)f65102406(\s|$)/.test(B.className) || q(".ct-man")) return;
    var post = q("#topic .post");
    if (!post) return;
    var host = qa("table.color td", post).sort(function (a, b) {
      return b.textContent.length - a.textContent.length;
    })[0];
    if (!host || host.textContent.trim().length < 40) return;
    var tid = (location.search.match(/[?&]t=(\d+)/) || [])[1] || "",
      idx = -1;
    MANUAL.forEach(function (m, i) {
      if (m[0] === tid) idx = i;
    });
    var title = ((q(".av-thead .mtitle h1") || q(".av-thead .mtitle") || {}).textContent || d.title.split(" - ")[0] || "Il Codice d’Argento").trim();
    var lines = [],
      cur = [];
    function flush() {
      lines.push({ nodes: cur });
      cur = [];
    }
    Array.prototype.slice.call(host.childNodes).forEach(function (n) {
      if (n.nodeName === "BR") return flush();
      if (n.nodeType === 1 && /^(P|DIV|TABLE|UL|OL|BLOCKQUOTE|H[1-6]|CENTER|HR)$/.test(n.nodeName)) {
        flush();
        lines.push({ block: n });
        return;
      }
      cur.push(n);
    });
    flush();
    function html(nodes) {
      var w = d.createElement("div");
      nodes.forEach(function (n) {
        w.appendChild(n.cloneNode(true));
      });
      return w.innerHTML.trim();
    }
    function only(nodes, tag) {
      var el = nodes.filter(function (n) {
        return !(n.nodeType === 3 && !n.nodeValue.trim());
      });
      return el.length === 1 && el[0].nodeName === tag ? el[0] : null;
    }
    var intro = [],
      secs = [],
      sec = null,
      list = null;
    function put(h) {
      (sec ? sec.body : intro).push(h);
    }
    function endList() {
      if (!list) return;
      var terms = list.every(function (x) {
        return x.t;
      });
      put(
        terms
          ? '<dl class="ct-mdl">' +
              list
                .map(function (x) {
                  return "<div><dt>" + x.t + "</dt><dd>" + x.d + "</dd></div>";
                })
                .join("") +
              "</dl>"
          : '<ul class="ct-mul">' +
              list
                .map(function (x) {
                  return "<li>" + (x.t ? "<b>" + x.t + "</b> " : "") + x.d + "</li>";
                })
                .join("") +
              "</ul>",
      );
      list = null;
    }
    lines.forEach(function (L) {
      if (L.block) {
        endList();
        var bl = L.block;
        if (bl.nodeName === "P" && !sec && bl.textContent.trim()) {
          var ii = q("i", bl);
          if (ii) intro.push('<p class="ct-mlead">' + ii.innerHTML + "</p>");
          return;
        }
        put('<div class="ct-mblock">' + bl.outerHTML + "</div>");
        return;
      }
      var nodes = L.nodes,
        text = nodes
          .map(function (n) {
            return n.textContent;
          })
          .join("")
          .trim();
      if (!text && !nodes.some(function (n) { return n.nodeName === "IMG"; })) return endList();
      var b = only(nodes, "B"),
        it = only(nodes, "I");
      var tb = text.match(/^\[\s*tabella\s*:\s*(azioni|vocazioni|archetipi|talenti|dadi|rune|astri|retaggi)\s*\]$/i);
      if (tb) {
        endList();
        put(mWidget(tb[1].toLowerCase()));
        return;
      }
      if (b && text.length < 90) {
        endList();
        sec = { t: b.innerHTML, body: [] };
        secs.push(sec);
        return;
      }
      if (it && text.length < 70) {
        endList();
        put('<h3 class="ct-mh3">' + it.innerHTML + "</h3>");
        return;
      }
      var h = html(nodes);
      if (/^-\s/.test(text)) {
        h = h.replace(/^(\s|&nbsp;)*-\s*/, "");
        var t = "",
          dd = h,
          mb = h.match(/^<b>([\s\S]*?)<\/b>\s*:?\s*/);
        if (mb) {
          t = mb[1];
          dd = h.slice(mb[0].length);
        } else {
          var k = h.indexOf(": ");
          if (k > 0 && k < 60 && h.slice(0, k).indexOf("<") < 0) {
            t = h.slice(0, k);
            dd = h.slice(k + 2);
          }
        }
        (list = list || []).push({ t: t, d: dd });
        return;
      }
      endList();
      var co = text.match(/^(Nota|Attenzione|Esempio|Consiglio|Importante|In breve)\s*:/i);
      if (co) {
        var kind = co[1].toLowerCase().replace(/\s+/g, "-");
        put('<aside class="ct-mco is-' + kind + '"><b>' + esc(co[1]) + "</b><p>" + h.replace(new RegExp("^(<[^>]+>)*\\s*" + co[1] + "\\s*:\\s*(</[^>]+>)?", "i"), "") + "</p></aside>");
        return;
      }
      if (!sec && !intro.length && it) {
        intro.push('<p class="ct-mlead">' + it.innerHTML + "</p>");
        return;
      }
      put(sec ? "<p>" + h + "</p>" : '<p class="ct-mlead">' + h + "</p>");
    });
    endList();
    if (!secs.length) return;
    var words = host.textContent.split(/\s+/).length,
      mins = Math.max(1, Math.round(words / 200));
    var ROM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];
    function rom(i) {
      return ROM[i] || String(i + 1);
    }
    var art = d.createElement("article");
    art.className = "ct-man";
    art.innerHTML =
      '<header class="ct-man-cover"><span class="ct-man-rune" aria-hidden="true">' + R(["titania", "polaris", "sirio", "vega"][idx] || "titania") + "</span>" +
      '<p class="ct-man-k"><b>Il Codice d&rsquo;Argento</b>' + (idx >= 0 ? "<span>libro " + rom(idx) + " di " + rom(MANUAL.length - 1) + "</span>" : "") + "<span>" + mins + " min di lettura</span><span>" + secs.length + " capitoli</span></p>" +
      "<h1>" + esc(title) + "</h1>" + intro.join("") +
      '<nav class="ct-man-ch" aria-label="I libri del Codice">' +
      MANUAL.map(function (m, i) {
        return '<a href="/?t=' + m[0] + '"' + (i === idx ? ' aria-current="page" class="on"' : "") + "><b>" + rom(i) + "</b><span>" + esc(m[1]) + "<small>" + esc(m[2]) + "</small></span></a>";
      }).join("") +
      "</nav></header>" +
      '<div class="ct-man-body"><nav class="ct-man-toc" aria-label="In questo libro"><p>In questo libro</p><ol>' +
      secs.map(function (x, i) {
        return '<li><a href="#ct-m' + (i + 1) + '"><b>' + rom(i) + "</b>" + x.t + "</a></li>";
      }).join("") +
      '</ol><span class="ct-man-prog" aria-hidden="true"><i></i></span></nav><div class="ct-man-main">' +
      secs.map(function (x, i) {
        return '<section class="ct-man-sec" id="ct-m' + (i + 1) + '"><h2><span>' + rom(i) + "</span>" + x.t + "</h2>" + x.body.join("") + "</section>";
      }).join("") +
      "</div></div>" +
      (idx >= 0
        ? '<footer class="ct-man-nav">' +
          (idx > 0 ? '<a class="is-prev" href="/?t=' + MANUAL[idx - 1][0] + '"><small>&larr; libro precedente</small><b>' + esc(MANUAL[idx - 1][1]) + "</b></a>" : "<span></span>") +
          (idx < MANUAL.length - 1 ? '<a class="is-next" href="/?t=' + MANUAL[idx + 1][0] + '"><small>libro successivo &rarr;</small><b>' + esc(MANUAL[idx + 1][1]) + "</b></a>" : '<a class="is-next" href="/?f=65102409"><small>pronta? &rarr;</small><b>Scrivi la tua scheda</b></a>') +
          "</footer>"
        : "");
    host.innerHTML = "";
    host.appendChild(art);
    H.classList.add("ct-manual");
    var td = host.closest("table.color");
    td = td ? td.closest("td") : null;
    if (td) td.classList.add("ct-man-td");
    qa(".ct-mblock .code_top", art).forEach(function (top) {
      var code = top.parentNode.querySelector(".code");
      if (!code) return;
      var bt = d.createElement("button");
      bt.type = "button";
      bt.className = "ct-mcopy";
      bt.textContent = "Copia";
      bt.addEventListener("click", function () {
        var txt = code.innerText;
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject())
          .then(function () {
            bt.textContent = "Copiato";
            bt.classList.add("is-ok");
            setTimeout(function () {
              bt.textContent = "Copia";
              bt.classList.remove("is-ok");
            }, 1800);
          })
          .catch(function () {
            var r = d.createRange();
            r.selectNodeContents(code);
            var sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(r);
          });
      });
      top.appendChild(bt);
    });
    art.addEventListener("click", function (e) {
      var b = e.target.closest(".ct-mw-tabs button");
      if (!b) return;
      var w = b.closest(".ct-mw-tal"),
        k = attr(b, "data-t");
      qa(".ct-mw-tabs button", w).forEach(function (x) {
        x.setAttribute("aria-selected", String(x === b));
      });
      qa(".fc-tals", w).forEach(function (p) {
        p.hidden = attr(p, "data-p") !== k;
      });
    });
    /* l'indice segue la lettura, e la barra sotto l'indice dice quanto manca */
    var links = qa(".ct-man-toc a", art),
      prog = q(".ct-man-prog i", art);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (en) {
          en.forEach(function (x) {
            if (!x.isIntersecting) return;
            links.forEach(function (l) {
              l.classList.toggle("on", l.getAttribute("href") === "#" + x.target.id);
            });
          });
        },
        { rootMargin: "-20% 0px -70% 0px" },
      );
      qa(".ct-man-sec", art).forEach(function (x) {
        io.observe(x);
      });
    }
    var main = q(".ct-man-main", art);
    window.addEventListener(
      "scroll",
      function () {
        if (!prog || !main) return;
        var r = main.getBoundingClientRect(),
          p = Math.max(0, Math.min(1, (innerHeight * 0.3 - r.top) / Math.max(1, r.height - innerHeight * 0.4)));
        prog.style.width = Math.round(p * 100) + "%";
      },
      { passive: true },
    );
    /* i link interni scorrono dolcemente */
    art.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#ct-m"]');
      if (!a) return;
      var t = q(a.getAttribute("href"));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", a.getAttribute("href"));
    });
  }

  /* ---------- Prestavolti: la galleria si compone da sola dalle schede ---------- */
  function prestavolti() {
    if (B.id !== "forum" || !/[?&]f=65102410(&|$)/.test(location.search) || q(".ex-pv")) return;
    var host = q(".forum") || q(".mainbg");
    if (!host || !window.OLF_PG) return;
    var box = d.createElement("section");
    box.className = "ex-pv";
    box.innerHTML =
      '<header class="ex-pv-h"><span class="ex-pv-k">Il Registro delle Stelle &middot; i volti</span><h2>Volti gi&agrave; registrati</h2><p>Si aggiorna da sola con le schede: il volto di ogni personaggio approvato o in revisione. Prima di prenotare, controlla che il tuo non sia gi&agrave; preso.</p></header><div class="ex-pv-grid"><p class="ex-pv-wait">La Reggenza sfoglia il Registro&hellip;</p></div>';
    host.parentNode.insertBefore(box, host);
    window.OLF_PG.index()
      .then(function (ix) {
        return Promise.all(ix.list.map(window.OLF_PG.sheet));
      })
      .then(function (list) {
        var g = q(".ex-pv-grid", box);
        list = list.filter(function (c) {
          return c && c.nome;
        });
        list.sort(function (a, b) {
          return String(a.pv || a.nome).localeCompare(String(b.pv || b.nome));
        });
        if (!list.length) {
          g.innerHTML = '<p class="ex-pv-wait">Nessun volto registrato, per ora: il primo &egrave; tuo.</p>';
          return;
        }
        g.innerHTML = list
          .map(function (c) {
            var v = vOf(c);
            return (
              '<a class="ex-pv-i' + (c.sheet && c.sheet.ok ? "" : " is-pend") + '" href="/?t=' + esc(c.t) + '" style="--vc:' + esc(v.c || "#E58FB8") + '"><span class="ex-pv-pic">' +
              (/^https?:/.test(c.ritratto || "") ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(c.nome.charAt(0)) + "</i>") +
              "</span>" + (c.pv ? "<b>" + esc(c.pv) + "</b><small>" + esc(c.nome) : "<b>" + esc(c.nome) + "</b><small>volto da indicare") + (c.nick ? " &middot; " + esc(c.nick) : "") + "</small>" +
              (c.sheet && c.sheet.ok ? "" : "<em>in revisione</em>") + "</a>"
            );
          })
          .join("");
      })
      .catch(function () {});
  }
  function home() {
    if (FRAMED) return;
    manual();
    prestavolti();
    terminal();
    clock();
    sunTimes();
    moon();
    weather();
    levels();
    if (B.id !== "board") return;
    icons();
    hero();
    quick();
    online();
    census();
    arrivals();
    map();
  }

  /* ---------- avvio: subito, poi quando il motore ha costruito la pagina ---------- */
  function all() {
    try {
      decorate();
    } catch (e) {}
    try {
      home();
    } catch (e) {}
  }
  all();
  function run(W) {
    W.after = W.after || [];
    W.after.push(all);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
  var tm = 0,
    until = Date.now() + 20000;
  if ("MutationObserver" in window)
    new MutationObserver(function () {
      if (Date.now() > until) return;
      clearTimeout(tm);
      tm = setTimeout(decorate, 180);
    }).observe(B, { childList: true, subtree: true });
  setTimeout(all, 1200);
  setTimeout(all, 3500);
})();


/* =====================================================================
   CRYSTAL TOKYO - il Comunicatore (dal motore di Oltre la Foschia)
   Una finestra arcobaleno che si apre da ogni pagina (la moneta dell'Iride nella
   barra, o Alt+I): "La frequenza", la tagboard come una chat. Solo quella: i messaggi
   privati restano nel Messenger di ForumFree (l'icona della busta nella barra).
   Dentro la finestra la pagina si mostra in versione compatta (html.olf-framed).
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement,
    CID = "1087233",
    HOME = "https://tentativiwot.forumfree.it",
    MSG = "https://msg.forumfree.it/?act=Msg&CODE=01&c=" + CID,
    NEW = "https://msg.forumfree.it/?act=Msg&CODE=04&c=" + CID,
    framed = false;
  try {
    framed = window.self !== window.top;
  } catch (e) {
    framed = true;
  }
  var onMsg = /(^|\.)msg\.forumfree\.it$/i.test(location.hostname);
  if (onMsg) H.classList.add("olf-on-msg");

  /* ---------- dentro la finestra ---------- */
  if (framed) {
    H.classList.add("olf-framed");
    if (onMsg) H.classList.add("olf-fr-msg");
    var falo = /[?&]olf=falo(&|$)/.test(location.search);
    if (falo) H.classList.add("olf-fr-falo");
    /* i collegamenti che escono dal Messenger o dal falo' si aprono nella pagina vera */
    d.addEventListener(
      "click",
      function (e) {
        var a = e.target.closest ? e.target.closest("a[href]") : null;
        if (!a) return;
        var raw = a.getAttribute("href") || "";
        if (!raw || raw.charAt(0) === "#" || /^javascript:/i.test(raw) || a.target === "_blank") return;
        var u = a.href;
        if (onMsg && /msg\.forumfree\.it/i.test(u) && /act=Msg/i.test(u)) return;
        a.target = "_top";
      },
      true,
    );
    if (falo) {
      var tries = 0;
      var lift = function () {
        var hub = d.querySelector(".mx-iris") || d.querySelector(".wg-hub");
        if (!hub || !d.body) {
          if (tries++ < 40) setTimeout(lift, 150);
          return;
        }
        if (d.querySelector(".olf-falo-root")) return;
        var root = d.createElement("div");
        root.className = "olf-falo-root";
        d.body.insertBefore(root, d.body.firstChild);
        root.appendChild(hub);
      };
      if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", lift);
      else lift();
    }
    return;
  }

  /* ---------- la finestra, su ogni pagina del forum ---------- */
  var box = null;
  function store(k, v) {
    try {
      if (arguments.length < 2) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }
  function build() {
    if (box) return box;
    box = d.createElement("div");
    box.id = "olf-iris";
    box.className = "olf-iris";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Il Comunicatore");
    box.hidden = true;
    box.innerHTML =
      '<div class="olf-iris-in">' +
      '<div class="olf-iris-bar"><span class="ct-comm-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l2.2 5.3 5.8.5-4.4 3.8 1.4 5.6L12 15.3 7 18.2l1.4-5.6L4 8.8l5.8-.5z"/></svg></span>' +
      '<span class="olf-iris-tt"><b>Il Comunicatore</b><em>la frequenza di Crystal Tokyo</em></span>' +
      '<span class="olf-iris-btns"><button type="button" class="olf-iris-min" aria-label="Riduci il Comunicatore" title="Riduci">&#8212;</button><button type="button" class="olf-iris-x" aria-label="Chiudi il Comunicatore" title="Chiudi">&#10005;</button></span>' +
      '</div>' +
      '<div class="olf-iris-status"><i aria-hidden="true"></i><b>In onda</b><span>Tutta la città ascolta. Scrivi piano.</span></div>' +
      '<div class="olf-iris-body"><div class="olf-iris-wait"><span class="olf-iris-rb"></span><p>Sintonizzazione&hellip;</p></div>' +
      '<iframe data-p="falo" title="La frequenza: la tagboard di Crystal Tokyo" hidden></iframe></div>' +
      '<div class="olf-iris-foot" data-for="falo"><span>La frequenza la ascoltano tutti: niente segreti.</span></div>' +
      "</div>";
    d.body.appendChild(box);
    box.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest(".olf-iris-x, .olf-iris-min")) close();
    });
    box.querySelectorAll("iframe").forEach(function (f) {
      f.addEventListener("load", function () {
        if (!f.hidden) box.classList.add("is-ready");
      });
    });
    return box;
  }
  function load(p, url, force) {
    var f = box.querySelector('iframe[data-p="' + p + '"]');
    if (!f.getAttribute("src") || force) {
      box.classList.remove("is-ready");
      f.setAttribute("src", url);
    }
  }
  function show(p) {
    build();
    store("olf-iris-p", p);
    box.querySelectorAll(".olf-iris-tabs button").forEach(function (b) {
      var on = b.getAttribute("data-p") === p;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", String(on));
    });
    box.querySelectorAll("iframe").forEach(function (f) {
      f.hidden = f.getAttribute("data-p") !== p;
    });
    box.querySelectorAll(".olf-iris-foot").forEach(function (x) {
      x.hidden = x.getAttribute("data-for") !== p;
    });
    var f = box.querySelector('iframe[data-p="' + p + '"]');
    if (f.getAttribute("src")) box.classList.add("is-ready");
    else load(p, HOME + "/?f=65123623&olf=falo");
  }
  function open(p) {
    build();
    box.hidden = false;
    d.body.classList.add("olf-iris-open");
    show("falo");
  }
  function close() {
    if (!box) return;
    box.hidden = true;
    d.body.classList.remove("olf-iris-open");
  }
  function toggle(p) {
    if (box && !box.hidden) close();
    else open(p);
  }
  window.OLF_IRIS = { open: open, close: close, toggle: toggle };
  if (onMsg) return;
  /* il pulsante del Comunicatore apre la finestra; la busta dei messaggi privati resta quella di ForumFree */
  d.addEventListener(
    "click",
    function (e) {
      var a = e.target.closest ? e.target.closest("[data-olf='iris']") : null;
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      toggle(a.getAttribute("data-iris") || "");
    },
    true,
  );
  d.addEventListener("keydown", function (e) {
    if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "i" || e.key === "I" || e.code === "KeyI")) {
      e.preventDefault();
      toggle();
    } else if (e.key === "Escape" && box && !box.hidden) close();
  });
})();


/* =====================================================================
   CRYSTAL TOKYO - seconda versione: maestosa da lontano, carina da vicino.
   Niente barra in alto (la spilla apre il Compact, la tessera e' il personaggio),
   il terminale in basso, lo Specchio, la Cupola che trema al tramonto vero di Tokyo,
   il Gelo, l'ingresso della trasformazione, Ondine che gira per il forum, le scintille;
   in homepage la citta' come menu, l'Ufficio, la trama, le segnalazioni, il Planetario
   e Fuori orbita; nei quartieri la strada vista dall'alto con i cartelli dei luoghi.
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement,
    B = d.body;
  if (!B || H.classList.contains("v2-on")) return;
  var FRAMED = true;
  try {
    FRAMED = window.self !== window.top;
  } catch (e) {}
  if (FRAMED) return;
  H.classList.add("v2-on", "ct-v2");
  /* una discussione aperta (anche subito dopo averla modificata) butta la sua copia in memoria:
     se e' una scheda, la tessera in alto e gli elenchi dei personaggi la rileggono fresca */
  (function () {
    var t = (location.search.match(/[?&]t=(\d+)/) || [])[1];
    if (t)
      try {
        localStorage.removeItem("olf-pgs2:" + t);
        localStorage.removeItem("ct:olf-pgs2:" + t);
      } catch (e) {}
  })();
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var C = window.WG_CONFIG || {},
    SEC = C.sections || {};
  function $(s, r) {
    return (r || d).querySelector(s);
  }
  function $$(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function U(id, w, h) {
    return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 1600) + (h ? "&h=" + h : "") + "&q=70&auto=format&fit=crop";
  }
  function ss(k, v) {
    try {
      if (v === undefined) return sessionStorage.getItem(k);
      sessionStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }
  function tk() {
    var p = {};
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" })
        .formatToParts(new Date())
        .forEach(function (x) {
          p[x.type] = x.value;
        });
    } catch (e) {}
    return { m: +p.month || 1, d: +p.day || 1, h: (+p.hour || 0) % 24, mi: +p.minute || 0, hm: ("0" + ((+p.hour || 0) % 24)).slice(-2) + ":" + ("0" + (+p.minute || 0)).slice(-2) };
  }
  var T0 = Date.now();
  var FID = (String(B.className).match(/(^|\s)f(\d+)(\s|$)/) || [])[2] || (location.search.match(/[?&]f=(\d+)/) || [])[1] || "";
  var HOME = B.id === "board";
  var GAME = ["65102412", "65123613", "65123614", "65123615", "65123616", "65123617", "65123618", "65123619", "65123620", "65123621", "65123622"];
  var STATE = (window.CT_STATE && window.CT_STATE()) || {};

  /* ---------- gli Astri ---------- */
  var AST = window.CT_ASTRI || {};
  function glyph(k, cls) {
    return window.CT_ASTRO ? window.CT_ASTRO(k, cls) : "";
  }

  /* ---------- un avviso in alto ---------- */
  var toastT;
  function toast(t) {
    var e = $("#v2-toast");
    if (!e) {
      e = d.createElement("div");
      e.id = "v2-toast";
      e.setAttribute("role", "status");
      B.appendChild(e);
    }
    e.textContent = t;
    e.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(function () {
      e.classList.remove("on");
    }, 4200);
  }
  window.CT_TOAST = toast;

  /* ---------- la barra non c'e' piu': solo cose che galleggiano ---------- */
  function hud() {
    if (hud.on) return;
    var bar = $(".wg-topbar");
    if (!bar) return;
    hud.on = 1;
    var sc = function () {
      H.classList.toggle("ct-scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", sc, { passive: true });
    sc();
    var who = $(".olf-who", bar);
    if (who && !$(".v2-charms", who)) who.insertAdjacentHTML("beforeend", '<span class="v2-charms" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="c3"></i></span>');
    barFix();
    /* il motore costruisce la barra a pezzi: si ripassa finche' non e' tutta montata */
    [250, 900, 2000, 4500].forEach(function (ms) {
      setTimeout(barFix, ms);
    });
    window.addEventListener("load", barFix);
  }
  function barFix() {
    var bar = $(".wg-topbar");
    if (!bar) return;
    /* il marchio come nel prototipo: CRYSTAL in cromo, Tokyo iridescente, l'anno */
    var sm = $(".al-brand-name small", bar);
    if (sm && sm.textContent !== "3027") sm.textContent = "3027";
    console_(bar);
    idcPlace();
    railV2();
    var cp = $(".ct-cp-btn", bar);
    /* la Spilla: il nome e la forma di una spilla di trasformazione (non piu' "Compact") */
    if (cp) {
      cp.setAttribute("title", "Apri la Spilla (Alt+C)");
      cp.setAttribute("aria-label", "Apri la Spilla: tutte le strade del forum (Alt+C)");
      var lt = $(".ct-cp-t", cp);
      if (lt) lt.textContent = "Spilla";
    }
    if (cp && !$(".v2-gem", cp)) {
      cp.insertAdjacentHTML(
        "afterbegin",
        '<span class="v2-gem" aria-hidden="true"><i class="v2-gem-ring"></i><svg viewBox="0 0 64 64"><defs><linearGradient id="v2g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#ffe3f1"/><stop offset="1" stop-color="#cfe9ff"/></linearGradient><linearGradient id="v2g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b8"/><stop offset="1" stop-color="#e9a6c8"/></linearGradient></defs><circle cx="32" cy="32" r="24" fill="none" stroke="url(#v2g2)" stroke-width="3"/><circle cx="32" cy="32" r="19" fill="url(#v2g)" opacity=".18"/><path d="M30.5 14A18 18 0 1 0 46.4 39.4A15 15 0 0 1 30.5 14Z" fill="url(#v2g)" style="fill:url(#v2g)"/><path transform="translate(-3 -9)" d="M44 30l1.6 3.9 4.1.4-3.1 2.7 1 4.1-3.6-2.2-3.6 2.2 1-4.1-3.1-2.7 4.1-.4z" fill="#fff" style="fill:#fff"/><circle cx="32" cy="8" r="2.2" fill="#fff"/><circle cx="32" cy="56" r="2.2" fill="#fff"/><circle cx="8" cy="32" r="2.2" fill="#fff"/><circle cx="56" cy="32" r="2.2" fill="#fff"/></svg></span>'
      );
      cp.insertAdjacentHTML("beforeend", '<span class="v2-charms is-gem" aria-hidden="true"><i class="c1"></i><i class="c2"></i></span>');
    }
  }

  /* ---------- la console: tutte le icone della barra in una sola capsula di vetro ---------- */
  function console_(bar) {
    var mw = $(".menuwrap", bar);
    if (!mw) return;
    var lis = $$(":scope > ul:not(.v2-console):not(.v2-idc-ul) > li", mw);
    function bySub(t) {
      return lis.filter(function (li) {
        var x = $("ul", li);
        return x && x.textContent.indexOf(t) >= 0;
      })[0];
    }
    function byHref(re) {
      return lis.filter(function (li) {
        var a = $(":scope > a", li);
        return a && re.test(a.getAttribute("href") || "");
      })[0];
    }
    var parts = [
      [lis.filter(function (li) { return $("form.search", li); })[0], "search", ""],
      [byHref(/act=Msg/), "msg", "Messaggi"],
      [byHref(/#notific/), "not", "Notifiche"],
      [byHref(/act=UserCP/), "act", "Le tue discussioni"],
      [bySub("Aggiungi ai preferiti"), "fav", "Preferiti"],
      [bySub("Amministrazione"), "adm", "Amministrazione"],
      [$(":scope > ul:not(.v2-console) > li.av-m-account", mw), "acc", ""],
      [$(":scope > ul:not(.v2-console) > li.al-theme", mw), "theme", ""],
    ];
    var ul = $(":scope > ul.v2-console", mw);
    if (!ul) {
      ul = d.createElement("ul");
      ul.className = "v2-console";
      ul.setAttribute("aria-label", "Strumenti");
    }
    var ORD = ["search", "msg", "not", "act", "fav", "adm", "acc", "theme"];
    parts.forEach(function (p) {
      if (!p[0] || p[0].parentNode === ul) return;
      p[0].classList.add("v2-c", "v2-c-" + p[1]);
      var a = $(":scope > a", p[0]);
      if (a && p[2] && !a.getAttribute("aria-label")) {
        a.setAttribute("aria-label", p[2]);
        a.setAttribute("title", p[2]);
      }
      p[0].style.setProperty("order", String(ORD.indexOf(p[1])), "important");
      ul.appendChild(p[0]);
    });
    if (ul.parentNode !== mw) mw.appendChild(ul);
    /* la ricerca e l'account: solo icone. La lente apre la ricerca dello script (Ctrl K) */
    var sl = $(":scope > li.v2-c-search", ul);
    if (sl && !$(".v2-c-sbtn", sl)) {
      sl.insertAdjacentHTML("afterbegin", '<button type="button" class="v2-c-sbtn" aria-label="Cerca nel forum (Ctrl K)" title="Cerca (Ctrl K)"></button>');
      $(".v2-c-sbtn", sl).addEventListener("click", function (e) {
        e.preventDefault();
        if (window.CT_FN) window.CT_FN();
        else d.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }));
      });
    }
    var al = $(":scope > li.v2-c-acc > a", ul);
    if (al && !al.getAttribute("aria-label")) {
      al.setAttribute("aria-label", "Il tuo account");
      al.setAttribute("title", "Il tuo account");
    }
  }
  /* ---------- a destra: il pannello di navigazione (al posto del "torna su") ---------- */
  var JUMP = [
    ["v2-ufficio", "Il notiziario", "01"],
    ["v2-citta", "La citt\u00e0", "02"],
    ["v2-trama", "La trama", "03"],
    ["v2-board", "In onda", "04"],
    ["v2-planetario", "Il Planetario", "05"],
    ["v2-fuori", "Fuori orbita", "06"],
    ["al-registry", "Il Registro", "\u2726"],
  ];
  function railV2() {
    var nav = $("#al-rail");
    if (!nav || nav.getAttribute("data-v2")) return;
    if (HOME && !$(".v2-hero")) return;
    nav.setAttribute("data-v2", "1");
    $$(".al-rail-up, .al-rail-jump", nav).forEach(function (b) {
      b.parentNode.removeChild(b);
    });
    var home = HOME,
      targets = [];
    JUMP.forEach(function (j) {
      var el = d.getElementById(j[0]);
      if (home && !el) return;
      var tag = home ? "button" : "a";
      var b = d.createElement(tag);
      b.className = "al-rail-btn v2-jump";
      b.setAttribute("data-tip", j[1]);
      b.setAttribute("data-n", j[2]);
      b.setAttribute("aria-label", j[1]);
      if (home) {
        b.type = "button";
        b.setAttribute("data-t", j[0]);
        targets.push(el);
      } else b.href = "/#" + j[0];
      b.innerHTML = "<span>" + j[2] + "</span>";
      nav.appendChild(b);
    });
    nav.classList.add("v2-rail");
    var hm = $(".al-rail-home", nav);
    if (hm) {
      hm.setAttribute("data-n", "\u263e");
      hm.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 3.5a8.5 8.5 0 1 0 5 15.3A7 7 0 0 1 15.5 3.5z"/></svg>';
    }
    if (!home) return;
    nav.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".v2-jump") : null;
      if (!b) return;
      var t = d.getElementById(b.getAttribute("data-t"));
      if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
    });
    if ("IntersectionObserver" in window) {
      var btns = $$(".v2-jump", nav);
      var io = new IntersectionObserver(
        function (es) {
          es.forEach(function (en) {
            var i = targets.indexOf(en.target);
            if (i > -1 && en.isIntersecting) {
              btns.forEach(function (x, k) {
                x.classList.toggle("is-on", k === i);
                x.classList.toggle("is-past", k < i);
              });
              nav.style.setProperty("--p", ((i + 1) / btns.length).toFixed(3));
            }
          });
        },
        { rootMargin: "-40% 0px -55% 0px" },
      );
      targets.forEach(function (t) {
        io.observe(t);
      });
    }
    /* arrivando da un'altra pagina con #v2-..., si scende al punto giusto */
    var hs = (location.hash || "").slice(1);
    if (hs && d.getElementById(hs))
      setTimeout(function () {
        var t = d.getElementById(hs);
        window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
      }, 350);
  }

  /* la tessera sta fuori dalla console, ultima a destra */
  function idcPlace() {
    var li = $(".v2-idc-li"),
      mw = $(".wg-topbar .menuwrap");
    if (!li || !mw) return;
    var u = $(":scope > ul.v2-idc-ul", mw);
    if (!u) {
      u = d.createElement("ul");
      u.className = "v2-idc-ul";
      mw.appendChild(u);
    }
    if (li.parentNode !== u) u.appendChild(li);
  }

  /* ---------- in basso a destra: lo Specchio e il Comunicatore ---------- */
  function dock() {
    if ($("#v2-dock")) return;
    var k = d.createElement("div");
    k.id = "v2-dock";
    k.innerHTML =
      '<button type="button" class="v2-dk" data-mirror aria-pressed="false" title="Guarda dal lato dello specchio"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><span>Specchio</span></button>';
    B.appendChild(k);
    var mb = d.createElement("p");
    mb.id = "v2-mbanner";
    mb.textContent = "Lato dello specchio";
    B.appendChild(mb);
    var on = ss("ct-mirror") === "1";
    function set(v, say) {
      H.classList.toggle("ct-mirror", v);
      $("[data-mirror]", k).setAttribute("aria-pressed", String(v));
      ss("ct-mirror", v ? "1" : "0");
      if (say) toast(v ? "Lato dello specchio: le stesse pagine, e quello che nascondono." : "Sei tornata dal lato giusto. Credo.");
    }
    set(on, false);
    $("[data-mirror]", k).addEventListener("click", function () {
      set(!H.classList.contains("ct-mirror"), true);
    });
  }

  function commToDock() {
    var k = $("#v2-dock"),
      comm = $(".wg-topbar .ct-comm-btn");
    if (!k || !comm) return;
    comm.classList.add("v2-dk");
    if (!$("span", comm)) comm.insertAdjacentHTML("beforeend", "<span>Comunicatore</span>");
    k.appendChild(comm);
    var li = $(".wg-topbar .ct-comm-li");
    if (li) li.style.display = "none";
  }

  /* ---------- in onda o fuori onda ---------- */
  function air() {
    var game = HOME || GAME.indexOf(FID) >= 0;
    H.classList.toggle("ct-offair", !game);
    $$(".ct-sys-air").forEach(function (x) {
      x.textContent = game ? "IN ONDA" : "FUORI ONDA";
    });
  }

  /* ---------- l'ingresso: la trasformazione, una volta per sessione ---------- */
  function intro(force) {
    if (!force && (ss("ct-intro") === "1" || RM)) return;
    ss("ct-intro", "1");
    var n = d.createElement("div");
    n.id = "v2-intro";
    n.setAttribute("aria-hidden", "true");
    n.innerHTML = '<span class="rb"></span><span class="rb b"></span><span class="ln"></span><span class="gl">クリスタル東京</span><span class="fl"></span><span class="sk">clicca per saltare</span>';
    B.appendChild(n);
    var end = function () {
      n.classList.add("out");
      setTimeout(function () {
        n.remove();
      }, 380);
    };
    n.addEventListener("click", end);
    setTimeout(end, 1350);
  }

  /* ---------- la Cupola trema al tramonto vero di Tokyo ---------- */
  function tremble(say) {
    var f = $("#v2-flash");
    if (!f) {
      f = d.createElement("div");
      f.id = "v2-flash";
      B.appendChild(f);
    }
    f.classList.remove("go");
    void f.offsetWidth;
    f.classList.add("go");
    var L = $(".v2-lattice");
    if (L)
      [[0, 0.7], [90, 0], [200, 0.55], [300, 0], [520, 0.85], [720, 0]].forEach(function (x) {
        setTimeout(function () {
          L.style.opacity = x[1];
        }, x[0]);
      });
    if (say !== false) toast("La Cupola ha tremato · " + tk().hm + " a Tokyo");
  }
  window.CT_TREMBLE = tremble;
  function sunset() {
    if (sunset.on) return;
    sunset.on = 1;
    setInterval(function () {
      var s = ($("[data-sun='set']") || {}).textContent || "",
        t = tk();
      if (!/^\d\d:\d\d$/.test(s)) return;
      $$("[data-v2-sunset]").forEach(function (x) {
        x.textContent = s;
      });
      var key = "ct-tr-" + t.m + "-" + t.d;
      if (t.hm === s && ss(key) !== "1") {
        ss(key, "1");
        tremble();
      }
    }, 15000);
  }

  /* ---------- il Gelo: quando l'orologio e' quasi pieno, la brina sui bordi ---------- */
  function gelo() {
    var g = String(STATE.gelo || "").split("/"),
      v = +g[0],
      m = +g[1] || 8;
    if (v && v >= m - 1 && !$("#v2-frost")) {
      var f = d.createElement("div");
      f.id = "v2-frost";
      f.setAttribute("aria-hidden", "true");
      B.appendChild(f);
      H.classList.add("ct-gelo");
    }
  }

  /* ---------- scintille sui clic ---------- */
  function sparkles() {
    if (sparkles.on || RM) return;
    sparkles.on = 1;
    d.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest(".ct-btn, .v2-btn, .v2-dk, .ct-cp-btn, .olf-who-btn, .v2-sticker, .v2-folder, .v2-pan, button[type='submit']");
      if (!t || !e.clientX) return;
      for (var i = 0; i < 7; i++) {
        var s = d.createElement("i");
        s.className = "v2-spark";
        var a = (Math.PI * 2 * i) / 7 + Math.random() * 0.5,
          r = 26 + Math.random() * 22;
        s.style.left = e.clientX + "px";
        s.style.top = e.clientY + "px";
        s.style.setProperty("--dx", Math.cos(a) * r + "px");
        s.style.setProperty("--dy", Math.sin(a) * r + "px");
        s.style.setProperty("--h", Math.round(Math.random() * 360));
        B.appendChild(s);
        setTimeout(s.remove.bind(s), 760);
      }
    });
  }

  /* ---------- Ondine: la gatta del karaoke gira per il forum ---------- */
  var CAT =
    '<svg viewBox="0 0 110 64" aria-hidden="true"><path class="tail" d="M86 52c10-2 16-10 14-20-1-6-6-9-10-7"/>' +
    '<path class="head" d="M22 58C18 44 20 30 28 22L26 4l15 11c8-3 20-3 28 0L84 4l-2 18c8 8 10 22 6 36z"/>' +
    '<path class="ear" d="M30 10l2 11 7-5zM80 10l-2 11-7-5z"/>' +
    '<g class="eyes"><ellipse cx="42" cy="38" rx="6" ry="6.4"/><ellipse cx="68" cy="38" rx="6" ry="6.4"/></g>' +
    '<g class="pup"><ellipse cx="42.6" cy="38" rx="1.6" ry="5"/><ellipse cx="68.6" cy="38" rx="1.6" ry="5"/><circle cx="44.4" cy="35.4" r="1.3" fill="#fff"/><circle cx="70.4" cy="35.4" r="1.3" fill="#fff"/></g>' +
    '<path class="nose" d="M52.6 46h4.8l-2.4 2.6z"/><path class="wh" d="M34 47l-14-2M34 50l-13 3M76 47l14-2M76 50l13 3"/>' +
    '<path class="charm" d="M55 56l1.6 3.4 3.6.4-2.7 2.4.8 3.6-3.3-1.8-3.3 1.8.8-3.6-2.7-2.4 3.6-.4z"/>' +
    '<ellipse class="paw" cx="36" cy="60" rx="10" ry="5.5"/><ellipse class="paw" cx="74" cy="60" rx="10" ry="5.5"/></svg>';
  var RUMORS = [
    "Al molo 9 stanotte vendono Schegge che cantano. Non comprarle. O comprane due.",
    "Ho visto il tuo riflesso uscire da una vetrina a Shinjuku. Ti salutava. Tu no.",
    "La Reggenza tiene un registro delle Stelle Libere. È più lungo di quello ufficiale.",
    "Il guscio del Palazzo è caldo. Ci dormo sopra quando nessuno guarda.",
    "Al caffè dei gatti di Juban c'è un tavolo dove nessuno si siede. Chiediti perché.",
    "Nella sala 7 del karaoke qualcuno canta alle tre di notte. Ha una voce da stella.",
    "Oltre il varco nord c'è una luce che lampeggia tre volte. È un messaggio. Per te.",
    "Le Schegge non cadono a caso. Scelgono. Come i gatti.",
    "Mi pagano in tonno. Tu cos'hai?",
  ];
  function ondine() {
    if (ondine.on) return;
    ondine.on = 1;
    var n = +(ss("ct-ondine") || 0);
    ss("ct-ondine", String(n + 1));
    if (n > 0 && Math.random() > 0.45) return;
    setTimeout(function () {
      var cands = $$(HOME ? ".v2-folder, .v2-clock, .v2-dcard, .v2-air, .v2-pager" : ".v2-voice, .v2-npc, .v2-pstat, .wg-card, ol.big_list > li, .ct-man-hero, li.post")
        .filter(function (x) {
          var r = x.getBoundingClientRect();
          return r.width > 220 && r.height > 60;
        });
      if (!cands.length) return;
      var t = cands[Math.floor(Math.random() * Math.min(cands.length, 6))],
        cat = d.createElement("button");
      cat.type = "button";
      cat.className = "v2-ondine";
      cat.setAttribute("aria-label", "Ondine, la gatta del karaoke: clicca per un pettegolezzo");
      cat.innerHTML = CAT + '<span class="v2-bub" hidden></span>';
      B.appendChild(cat);
      function place() {
        var r = t.getBoundingClientRect();
        cat.style.top = r.top + window.scrollY - 52 + "px";
        cat.style.left = Math.min(r.right + window.scrollX - 130, window.innerWidth - 130) + "px";
      }
      place();
      window.addEventListener("resize", place);
      var said = 0;
      cat.addEventListener("click", function () {
        var b = $(".v2-bub", cat),
          L = (window.CT_DISTRICT && window.CT_DISTRICT.v) || [];
        var pool = L.length ? L.map(function (x) {
          return x[1];
        }).concat(RUMORS) : RUMORS;
        said++;
        b.hidden = false;
        b.textContent = said > 2 ? "Basta così. Ci vediamo in un altro vicolo." : pool[Math.floor(Math.random() * pool.length)];
        if (said > 2)
          setTimeout(function () {
            cat.classList.add("bye");
            setTimeout(function () {
              cat.remove();
            }, 700);
          }, 1800);
      });
    }, 1600);
  }

  /* =====================================================================
     HOMEPAGE
     ===================================================================== */
  var DIST = [
    { f: "65102412", id: "palazzo", n: "I Giardini del Palazzo", jp: "宮殿の庭", k: "Il centro di tutto, sotto il guscio", c: "#F3ECFF", hq: 1, ctl: "La Reggenza", t: 1,
      m: "Nello specchio il guscio è trasparente. Dentro c’è qualcuno seduto, e non è la Regina." },
    { f: "65123613", id: "juban", n: "Azabu-Juban", jp: "麻布十番", k: "Il quartiere più antico", c: "#FFB3C7", a0: -50, a1: 40, ctl: "I vecchi del quartiere", t: 1,
      m: "Nello specchio la campana del santuario suona ogni notte alle 3:33. Nel mondo vero, solo una volta." },
    { f: "65123616", id: "specchi", n: "Il Quartiere degli Specchi", jp: "鏡の街", k: "Shinjuku, dopo il tramonto", c: "#9FE6E0", a0: 40, a1: 130, ctl: "La Maison Mirage", t: 5,
      m: "Nello specchio la Maison Mirage ha una porta sul retro. Dà su un’altra Shinjuku, identica, vuota." },
    { f: "65123615", id: "baia", n: "La Baia di Cristallo", jp: "水晶湾", k: "Odaiba e il porto stellare", c: "#8EC9F5", a0: 130, a1: 220, ctl: "Il Sindacato della Baia", t: 4,
      m: "Nello specchio il molo 9 ha un numero in più: il 10. Ci attracca una nave senza luci." },
    { f: "65123614", id: "shibuya", n: "Shibuya Prisma", jp: "渋谷プリズム", k: "Il cuore pop", c: "#E9A6F2", a0: 220, a1: 310, ctl: "Le Stelle Libere", t: 3,
      m: "Nello specchio i megaschermi trasmettono tutti la stessa faccia. Cambia ogni notte." },
    { f: "65123617", id: "cupola", n: "Oltre la Cupola", jp: "ドームの外", k: "Il Gelo", c: "#CFE3F7", ring: 1, ctl: "Nessuno", t: 4,
      m: "Nello specchio il Gelo non c’è. C’è una città verde, e qualcuno che ti saluta da lontano." },
    { f: "65123618", id: "orbita", n: "Oltre l’atmosfera", jp: "大気の向こう", k: "La Luna, le lune, il Mare dei Sogni", c: "#D4C3FF", orb: 1, ctl: "Nessuno lo sa", t: 2, sub: ["65123618", "65123619", "65123620", "65123621", "65123622"],
      m: "Nello specchio la cicatrice della Luna è chiusa. È sulla Terra che c’è una crepa." },
  ];
  function card(f) {
    var li = $('.board li[id="f' + f + '"]') || $(".board .f" + f),
      o = { f: f, n: 0, posts: 0, name: "", desc: "", last: null, when: "", who: "", isNew: false };
    if (!li) return o;
    var cnt = ($(".wg-count", li) || {}).textContent || "",
      m = cnt.match(/(\d+)\D+(\d+)/);
    o.n = m ? +m[1] : +((cnt.match(/\d+/) || [0])[0]);
    o.posts = m ? +m[2] : 0;
    o.name = (($(".wg-card-title a", li) || {}).textContent || "").trim();
    o.desc = (($(".wg-card-desc", li) || {}).textContent || "").trim();
    var a = $(".wg-last-title", li);
    if (a) o.last = { t: a.textContent.trim(), h: a.getAttribute("href") };
    o.when = (($(".wg-last-when", li) || {}).textContent || "").trim();
    o.who = (($(".wg-last-who", li) || {}).textContent || "").trim();
    o.isNew = /(^|\s)on(\s|$)/.test(li.className);
    return o;
  }
  var LIVE = {};
  function liveTopics(f) {
    if (LIVE[f]) return LIVE[f];
    LIVE[f] = fetch("/?f=" + f, { credentials: "same-origin" })
      .then(function (r) {
        return r.arrayBuffer();
      })
      .then(function (buf) {
        try {
          return new TextDecoder(d.characterSet || "utf-8").decode(buf);
        } catch (e) {
          return new TextDecoder().decode(buf);
        }
      })
      .then(function (h) {
        var doc = new DOMParser().parseFromString(h, "text/html");
        return $$("ol.big_list > li", doc)
          .filter(function (li) {
            return $(".bb h3 a", li);
          })
          .slice(0, 3)
          .map(function (li) {
            var a = $(".bb h3 a", li);
            return { t: a.textContent.trim(), h: a.getAttribute("href"), w: (($(".zz .when", li) || {}).textContent || "").trim(), who: (($(".zz .who a", li) || {}).textContent || "").trim() };
          });
      })
      .catch(function () {
        return [];
      });
    return LIVE[f];
  }
  function onlineUsers() {
    var seen = {},
      out = [];
    $$(".stats ol.users > li > a, .stats .users a[href*='MID=']").forEach(function (a) {
      var n = (a.textContent || "").trim();
      if (!n || seen[n] || /snapshot|bot\b/i.test(n)) return;
      seen[n] = 1;
      out.push(n);
    });
    return out;
  }

  /* ---------- la finestra: cielo, luna vera, finestre accese, pavimento a specchio ---------- */
  var SKY = { notte: "1606044466411-207a9a49711f", alba: "1513407030348-c983a97b98d8", giorno: "1758293898459-3fe78534f1f9", tramonto: "1741097574041-d70d3fe6a3ab" };
  function moonPath(full) {
    var syn = 29.530588853,
      age = full ? syn / 2 : (((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % syn + syn) % syn,
      k = Math.cos((2 * Math.PI * age) / syn),
      ill = Math.round(((1 - k) / 2) * 100),
      wax = age < syn / 2,
      r = 94,
      rx = Math.abs(k) * r;
    if (ill >= 99) return "";
    if (ill <= 1) return "M100 6A94 94 0 1 1 100 194A94 94 0 1 1 100 6Z";
    return wax ? "M100 6A94 94 0 0 0 100 194A" + rx + " 94 0 0 " + (k > 0 ? 0 : 1) + " 100 6Z" : "M100 6A94 94 0 0 1 100 194A" + rx + " 94 0 0 " + (k > 0 ? 1 : 0) + " 100 6Z";
  }
  function heroV2() {
    var hero = $(".v2-hero");
    if (!hero || hero.getAttribute("data-on")) return;
    hero.setAttribute("data-on", "1");
    function paintSky() {
      var h = tk().h,
        p = H.classList.contains("wg-light") ? SKY.alba : SKY[h >= 5 && h < 7 ? "alba" : h >= 7 && h < 16 ? "giorno" : h >= 16 && h < 19 ? "tramonto" : "notte"];
      if (hero.getAttribute("data-sky") === p) return;
      hero.setAttribute("data-sky", p);
      $$(".v2-sky, .v2-floor-img", hero).forEach(function (x) {
        x.style.backgroundImage = "url(" + U(p, 1800) + ")";
      });
    }
    paintSky();
    new MutationObserver(paintSky).observe(H, { attributes: true, attributeFilter: ["class"] });
    var sh = $(".v2-mshadow", hero);
    if (sh) sh.setAttribute("d", moonPath(false));
    /* il reticolo della Cupola */
    var lat = $(".v2-lattice g", hero);
    if (lat) {
      var dd = "",
        cx = 800,
        cy = 1150,
        R = 1100;
      for (var i = 0; i <= 14; i++) {
        var a = Math.PI * (1.12 + i * 0.054);
        dd += "M" + cx + " " + cy + "L" + (cx + R * Math.cos(a)).toFixed(0) + " " + (cy + R * Math.sin(a)).toFixed(0);
      }
      for (var j = 1; j <= 6; j++) {
        var rr = (R * j) / 6;
        dd += "M" + (cx - rr) + " " + cy + "A" + rr + " " + rr + " 0 0 1 " + (cx + rr) + " " + cy;
      }
      lat.innerHTML = '<path d="' + dd + '"/>';
    }
    /* il riflesso in ritardo */
    var wh = $(".v2-whisper", hero);
    if (wh && !RM)
      setTimeout(function loop() {
        wh.classList.add("on");
        setTimeout(function () {
          wh.classList.remove("on");
        }, 900);
        setTimeout(loop, 16000 + Math.random() * 14000);
      }, 9000);
    /* l'anniversario dell'Incrinatura */
    var t = tk(),
      an = $(".v2-anniv", hero);
    if (an && t.m === 12 && t.d <= 21) {
      var left = 21 - t.d;
      an.hidden = false;
      an.innerHTML = left ? "<b>" + left + "</b> " + (left === 1 ? "giorno" : "giorni") + " all’anniversario dell’Incrinatura" : "<b>Oggi</b> è un anno dall’Incrinatura";
    }
    shards(hero);
    windows(hero);
  }
  /* le schegge che cadono: piccoli elementi mossi solo con transform (niente tela a tutto schermo
     da ridisegnare e rispedire alla scheda video a ogni fotogramma) */
  function shards(hero) {
    var c = $(".v2-shards", hero);
    if (!c || RM || c.getAttribute("data-on")) return;
    var box = d.createElement("div");
    box.className = "v2-shards";
    box.setAttribute("data-on", "1");
    box.setAttribute("aria-hidden", "true");
    var h = "";
    for (var i = 0; i < 12; i++) {
      var dur = 16 + Math.random() * 20;
      h +=
        '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;--d:" + dur.toFixed(1) + "s;--w:" + (-Math.random() * dur).toFixed(1) + "s;--s:" + (0.55 + Math.random() * 0.8).toFixed(2) +
        ";--h:" + Math.floor(Math.random() * 360) + ";--x:" + ((Math.random() - 0.5) * 80).toFixed(0) + 'px"><b></b></i>';
    }
    box.innerHTML = h;
    c.parentNode.replaceChild(box, c);
  }
  /* ogni stella online accende una finestra della citta' */
  function windows(hero) {
    var box = $(".v2-windows", hero);
    if (!box) return;
    var users = onlineUsers(),
      seed = 7,
      rnd = function () {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
      },
      spots = [];
    for (var i = 0; i < 46; i++) spots.push([4 + rnd() * 92, 58 + rnd() * 38]);
    box.innerHTML = spots
      .map(function (s, i) {
        var u = users[i];
        return u
          ? '<button type="button" class="v2-win on" style="left:' + s[0].toFixed(1) + "%;top:" + s[1].toFixed(1) + "%;--d:" + (rnd() * 6).toFixed(1) + 's" aria-label="' + esc(u) + ' è sveglia"><i></i><span>' + esc(u) + " è sveglia</span></button>"
          : '<i class="v2-win" style="left:' + s[0].toFixed(1) + "%;top:" + s[1].toFixed(1) + '%"></i>';
      })
      .join("");
    var n = $(".v2-wincount", hero);
    if (n) n.textContent = users.length === 1 ? "1 finestra accesa: una stella è online" : users.length + " finestre accese: " + users.length + " stelle online";
  }

  /* ---------- Crystal Channel: le notizie le scrive il forum ---------- */
  function ticker() {
    var tr = $(".v2-ticker");
    if (!tr || tr.getAttribute("data-on")) return;
    tr.setAttribute("data-on", "1");
    var items = [];
    $$(".v2-news li").forEach(function (li) {
      items.push([li.getAttribute("data-k") || "DALLA REGGENZA", li.textContent.trim()]);
    });
    DIST.forEach(function (D) {
      var c = card(D.f);
      if (c.last && c.last.t) items.push(["AVVISTAMENTI", D.n + ": «" + c.last.t + "»" + (c.who ? " · " + c.who : "")]);
    });
    var t = tk();
    if (t.m === 12 && t.d <= 21) items.unshift(["ANNIVERSARIO", t.d === 21 ? "Oggi è un anno dall’Incrinatura. La città accende le candele sulla Cupola." : "Mancano " + (21 - t.d) + " giorni all’anniversario dell’Incrinatura."]);
    function paint() {
      var h = items
        .map(function (x) {
          return "<span><b>" + esc(x[0]) + "</b>" + esc(x[1]) + "</span>";
        })
        .join("");
      tr.innerHTML = h + h;
    }
    paint();
    if (window.OLF_PG)
      window.OLF_PG.all()
        .then(function (l) {
          (l || [])
            .filter(function (c) {
              return c && c.nome;
            })
            .sort(function (a, b) {
              return (+b.t || 0) - (+a.t || 0);
            })
            .slice(0, 3)
            .forEach(function (c) {
              items.splice(1, 0, ["NUOVE STELLE", "Si è accesa una stella: " + c.nome + (c.alias ? ", " + c.alias : "") + (c.casata ? " · " + String(c.casata).split(",")[0] : "")]);
            });
          paint();
        })
        .catch(function () {});
  }

  /* ---------- l'Ufficio delle Stelle Minori: i fascicoli ---------- */
  var UFF = [
    ["65102392", "Bacheca", "Annunci, eventi e assenze", "leggi qui"],
    ["65102393", "Presentazioni", "Dicci chi sei", "ciao!"],
    ["65102406", "Il Codice d’Argento", "Ambientazione, regole, sistema, scheda", "leggimi"],
    ["65102410", "Prestavolti", "Un volto per ogni nome", ""],
    ["65102409", "Schede in revisione", "In attesa del timbro", ""],
    ["65102408", "Schede approvate", "Le stelle registrate", "★"],
    ["65102407", "Il Registro delle Stelle", "Tutti i personaggi", ""],
    ["65102411", "Richieste e legami", "Costellazioni, rivali, amori", "♡"],
  ];
  function ufficio() {
    var box = $(".v2-folders");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    box.innerHTML = UFF.map(function (u, i) {
      var c = card(u[0]),
        s = SEC["f" + u[0]] || {};
      return (
        '<a class="v2-folder foil" href="/?f=' + u[0] + '" style="--i:' + i + '"><span class="v2-tab">' + esc(("0" + (i + 1)).slice(-2)) + "</span>" +
        '<span class="v2-tape" aria-hidden="true"></span>' +
        (u[3] || c.isNew ? '<span class="v2-stk">' + esc(c.isNew ? "nuovo!" : u[3]) + "</span>" : "") +
        (s.img ? '<span class="v2-fph" style="background-image:url(' + esc(s.img.replace(/w=\d+/, "w=500")) + ')"></span>' : "") +
        "<b>" + esc(c.name || u[1]) + "</b><small>" + esc(u[2]) + "</small>" +
        '<span class="v2-flast">' + (c.last ? "<em>" + esc(c.last.t) + "</em><i>" + esc([c.when, c.who].filter(Boolean).join(" · ")) + "</i>" : "<i>Ancora niente qui: comincia tu.</i>") + "</span>" +
        '<span class="v2-fn">' + c.n + (c.n === 1 ? " discussione" : " discussioni") + "</span></a>"
      );
    }).join("");
  }

  /* ---------- la Rosa di Cristallo: la citta' e' il menu ---------- */
  function rp(r, a) {
    var t = (a * Math.PI) / 180;
    return [+(500 + r * Math.sin(t)).toFixed(1), +(500 - r * Math.cos(t)).toFixed(1)];
  }
  function sector(r0, r1, a0, a1) {
    a0 += 1.4;
    a1 -= 1.4;
    var lg = a1 - a0 > 180 ? 1 : 0,
      A = rp(r1, a0),
      Bq = rp(r1, a1),
      Cq = rp(r0, a1),
      E = rp(r0, a0);
    return "M" + A + "A" + r1 + " " + r1 + " 0 " + lg + " 1 " + Bq + "L" + Cq + "A" + r0 + " " + r0 + " 0 " + lg + " 0 " + E + "Z";
  }
  function ring(r0, r1) {
    return "M500 " + (500 - r1) + "a" + r1 + " " + r1 + " 0 1 1 0 " + 2 * r1 + "a" + r1 + " " + r1 + " 0 1 1 0 -" + 2 * r1 + "ZM500 " + (500 - r0) + "a" + r0 + " " + r0 + " 0 1 0 0 " + 2 * r0 + "a" + r0 + " " + r0 + " 0 1 0 0 -" + 2 * r0 + "Z";
  }
  function arc(r, a0, a1) {
    var m = ((((a0 + a1) / 2) % 360) + 360) % 360,
      fl = m > 90 && m < 270,
      s = rp(r, fl ? a1 - 4 : a0 + 4),
      e = rp(r, fl ? a0 + 4 : a1 - 4);
    return "M" + s + "A" + r + " " + r + " 0 0 " + (fl ? 0 : 1) + " " + e;
  }
  function rose() {
    var box = $(".v2-rose");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    var s = '<svg viewBox="-40 -40 1080 1080" role="img" aria-label="Mappa della città: la Rosa di Cristallo"><defs>';
    DIST.forEach(function (D) {
      if (D.a0 != null) s += '<path id="v2lp-' + D.id + '" d="' + arc(240, D.a0, D.a1) + '"/><path id="v2lq-' + D.id + '" d="' + arc(206, D.a0, D.a1) + '"/>';
    });
    s +=
      '<path id="v2lp-cupola" d="' + arc(424, -60, 60) + '"/><path id="v2lq-cupola" d="' + arc(424, 120, 240) + '"/><path id="v2lp-orbita" d="' + arc(508, -40, 40) + '"/>' +
      '<radialGradient id="v2core"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#e9dcff"/><stop offset="1" stop-color="#7a6aa8" stop-opacity="0"/></radialGradient></defs>' +
      '<g class="v2-grid"><circle cx="500" cy="500" r="102"/><circle cx="500" cy="500" r="340"/><circle cx="500" cy="500" r="480"/></g>' +
      '<g class="v2-orb2"><circle cx="500" cy="500" r="500" fill="none" stroke="rgba(212,195,255,.25)" stroke-dasharray="1 9"/></g>';
    DIST.forEach(function (D) {
      var c = card(D.f),
        p,
        lab = "";
      if (D.hq) p = '<circle class="s" cx="500" cy="500" r="92"/>';
      else if (D.ring) p = '<path class="s" d="' + ring(366, 476) + '" fill-rule="evenodd"/>';
      else if (D.orb) p = '<path class="s" d="' + ring(492, 516) + '" fill-rule="evenodd"/>';
      else p = '<path class="s" d="' + sector(112, 330, D.a0, D.a1) + '"/>';
      if (D.a0 != null)
        lab =
          '<text dominant-baseline="middle"><textPath href="#v2lp-' + D.id + '" startOffset="50%" text-anchor="middle">' + esc(D.n.toUpperCase()) + "</textPath></text>" +
          '<text class="s" dominant-baseline="middle"><textPath href="#v2lq-' + D.id + '" startOffset="50%" text-anchor="middle">' + esc(D.jp) + (c.n ? " · " + c.n : "") + "</textPath></text>";
      if (D.ring) lab = '<text dominant-baseline="middle"><textPath href="#v2lp-cupola" startOffset="50%" text-anchor="middle">OLTRE LA CUPOLA · IL GELO</textPath></text><text class="s" dominant-baseline="middle"><textPath href="#v2lq-cupola" startOffset="50%" text-anchor="middle">' + esc(D.jp) + "</textPath></text>";
      if (D.orb) lab = '<text class="s" dominant-baseline="middle"><textPath href="#v2lp-orbita" startOffset="50%" text-anchor="middle">OLTRE L’ATMOSFERA</textPath></text>';
      if (D.hq) lab = '<circle cx="500" cy="500" r="40" fill="url(#v2core)" opacity=".8"/><path d="M470 520a30 30 0 0 1 60 0z" fill="none" stroke="#fff" stroke-width="2"/><path d="M500 478v-12M488 484l-6-8M512 484l6-8" stroke="#fff" stroke-width="2" stroke-linecap="round"/><text x="500" y="546" text-anchor="middle" style="font-size:11px">IL PALAZZO</text>';
      s += '<a href="/?f=' + D.f + '" class="sec' + (c.isNew ? " is-new" : "") + '" data-d="' + D.id + '" style="--c:' + D.c + '" aria-label="' + esc(D.n) + '">' + p + lab + "</a>";
    });
    s += '<g class="v2-orb"><circle cx="500" cy="-4" r="14" fill="#e9e6f5"/><path d="M496 -16 L501 -6 L497 4" stroke="#7a6aa8" stroke-width="1.5" fill="none"/></g></svg>';
    box.innerHTML = s;
    var cardEl = $(".v2-dcard"),
      curD = "",
      hov = 0;
    function show(id) {
      if (id === curD) return;
      curD = id;
      var D = DIST.filter(function (x) {
          return x.id === id;
        })[0],
        c = card(D.f),
        S = SEC["f" + D.f] || {};
      $$(".sec", box).forEach(function (a) {
        a.classList.toggle("on", a.getAttribute("data-d") === id);
      });
      if (!cardEl) return;
      cardEl.innerHTML =
        '<div class="v2-dph" style="background-image:url(' + esc((S.img || "").replace(/w=\d+/, "w=1200")) + ')"></div>' +
        '<div class="v2-dbd"><span class="v2-djp">' + esc(D.jp) + "</span><h3>" + esc(D.n) + '</h3><p class="v2-dk2">' + esc(D.k) + "</p>" +
        '<p class="v2-dq">' + esc(S.quote || c.desc) + '</p><p class="v2-mline">' + esc(D.m) + "</p>" +
        '<div class="v2-stats"><span><b>' + c.n + "</b>giocate</span><span><b>" + c.posts + "</b>risposte</span><span><b>" + D.t + "/6</b>tensione</span><span><b class=\"is-s\">" + esc(D.ctl) + "</b>chi comanda</span></div>" +
        '<div class="v2-chips">' +
        (D.sub || [])
          .map(function (f) {
            var cc = card(f);
            return '<a class="v2-chip" href="/?f=' + f + '">' + esc(cc.name || "") + (cc.n ? " · " + cc.n : "") + "</a>";
          })
          .concat(
            ((QUART[D.f] || {}).l || []).map(function (l) {
              return '<a class="v2-chip" href="/?f=' + D.f + '">' + esc(l[0]) + "</a>";
            }),
          )
          .join("") +
        "</div>" +
        '<div class="v2-go"><a class="ct-btn is-main" href="/?f=' + D.f + '">Scendi in strada</a><a class="ct-btn" href="/?act=Post&amp;CODE=00&amp;f=' + D.f + '">Apri una giocata qui</a></div></div>';
      keep();
    }
    /* la scheda non si accorcia mai: quello che sta sotto la mappa resta fermo */
    function keep() {
      if (!cardEl) return;
      var hh = cardEl.offsetHeight;
      if (hh > (cardEl._mh || 0)) {
        cardEl._mh = hh;
        cardEl.style.minHeight = hh + "px";
      }
    }
    show("shibuya");
    /* un attimo di pausa prima di cambiare quartiere: attraversare la mappa non ricostruisce sei schede */
    box.addEventListener("mouseover", function (e) {
      var a = e.target.closest(".sec");
      if (!a) return;
      clearTimeout(hov);
      hov = setTimeout(function () {
        show(a.getAttribute("data-d"));
      }, 90);
    });
    box.addEventListener("focusin", function (e) {
      var a = e.target.closest(".sec");
      if (a) show(a.getAttribute("data-d"));
    });
    var tilt = 0,
      ev = null;
    box.addEventListener("pointermove", function (e) {
      ev = e;
      if (tilt) return;
      tilt = requestAnimationFrame(function () {
        tilt = 0;
        var b = box.getBoundingClientRect(),
          x = (ev.clientX - b.left) / b.width - 0.5,
          y = (ev.clientY - b.top) / b.height - 0.5;
        box.style.setProperty("--ry", (x * 10).toFixed(1) + "deg");
        box.style.setProperty("--rx", (16 + y * -10).toFixed(1) + "deg");
      });
    });
  }

  /* ---------- gli orologi della citta': li aggiorna lo staff nel riquadro ---------- */
  function wedge(r0, r1, a0, a1) {
    var P = function (r, a) {
      var t = (a * Math.PI) / 180;
      return (60 + r * Math.sin(t)).toFixed(2) + "," + (60 - r * Math.cos(t)).toFixed(2);
    };
    return "M" + P(r1, a0) + "A" + r1 + " " + r1 + " 0 0 1 " + P(r1, a1) + "L" + P(r0, a1) + "A" + r0 + " " + r0 + " 0 0 0 " + P(r0, a0) + "Z";
  }
  function clocks() {
    $$(".v2-clock").forEach(function (c) {
      if (c.getAttribute("data-on")) return;
      c.setAttribute("data-on", "1");
      var v = +c.getAttribute("data-v") || 0,
        m = +c.getAttribute("data-m") || 8,
        st = 360 / m,
        p = "";
      var gid = "v2clk" + (clocks.n = (clocks.n || 0) + 1);
      for (var i = 0; i < m; i++) p += '<path class="' + (i < v ? "on" : "off") + '" d="' + wedge(16, 54, i * st + 3, (i + 1) * st - 3) + '"' + (i < v ? ' style="fill:url(#' + gid + ')"' : "") + "/>";
      var desc = c.innerHTML;
      c.classList.add("foil");
      c.innerHTML =
        '<svg viewBox="0 0 120 120" role="img" aria-label="' + esc(c.getAttribute("data-n")) + ": " + v + " su " + m + '"><defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc2df"/><stop offset=".3" stop-color="#d4c3ff"/><stop offset=".55" stop-color="#a9d6ff"/><stop offset=".78" stop-color="#b6f3e6"/><stop offset="1" stop-color="#ffe2bd"/></linearGradient></defs>' + p + "</svg>" +
        '<div><span class="v">' + v + " su " + m + "</span><h3>" + esc(c.getAttribute("data-n")) + "</h3></div><p>" + desc + "</p>" +
        (c.getAttribute("data-l") ? '<span class="last">Ultimo scatto: ' + esc(c.getAttribute("data-l")) + "</span>" : "");
    });
  }

  /* ---------- le segnalazioni: le scrive lo staff (presto: i giocatori) ---------- */
  function signals() {
    $$(".v2-sgn").forEach(function (ul) {
      if (ul.getAttribute("data-on")) return;
      ul.setAttribute("data-on", "1");
      var rows = $$("li", ul).map(function (li) {
        var g = +li.getAttribute("data-g") || 1,
          st = li.getAttribute("data-st") || "aperta",
          by = li.getAttribute("data-by") || "",
          f = li.getAttribute("data-f") || "",
          act =
            st === "aperta"
              ? '<a class="v2-take" href="/?act=Post&amp;CODE=00&amp;f=' + esc(f) + '">PRENDILA</a>'
              : st === "presa"
              ? "<span>PRESA · " + esc(by) + "</span>"
              : '<span class="done">CHIUSA' + (by ? " · " + esc(by) : "") + "</span>";
        return (
          '<div class="v2-sg"><span class="c">' + esc(li.getAttribute("data-c") || "") + '</span><span class="w">' + esc((li.getAttribute("data-w") || "").toUpperCase()) + '</span><span class="st">' + act + '</span><span class="dg" aria-label="pericolo ' + g + ' su 3">' +
          "★★★".slice(0, g) + "☆☆☆".slice(0, 3 - g) + '</span><p class="t">' + esc(li.textContent.trim()) + "</p></div>"
        );
      });
      var box = d.createElement("div");
      box.className = "v2-lcd";
      box.innerHTML = rows.join("");
      ul.hidden = true;
      ul.parentNode.insertBefore(box, ul.nextSibling);
    });
  }

  /* ---------- il Planetario: chi ha preso quale stella (dal Registro vero) ---------- */
  function orrery() {
    var box = $(".v2-orrery");
    if (!box || box.getAttribute("data-on") || !Object.keys(AST).length) return;
    box.setAttribute("data-on", "1");
    var key = function (s) {
      return String(s || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/^(sailor|senshi|stella|astro|luna|pianeta nano) (di |della |del |dell')?/, "")
        .replace(/[^a-z]/g, "");
    };
    /* il sistema solare di Crystal Tokyo: i pianeti, la Terra e la Luna sono le dieci Stelle Maggiori
       (un posto ciascuna); intorno, le Stelle Minori (senza limiti); in fondo, le tre Stelle Erranti */
    var TI = window.CT_TIERS || {};
    function draw(HOLD) {
      var CX = -700,
        CY = 300,
        P = [
          { k: "mercurio", x: 72, r: 13, c: ["#e3e1ea", "#8f8a9e"] },
          { k: "venere", x: 164, r: 17, c: ["#fff1d6", "#d9a86a"] },
          { k: "terra", x: 262, r: 20, c: ["#bfe3ff", "#2f56a8"], m: ["luna"], dy: [-78] },
          { k: "marte", x: 356, r: 15, c: ["#ffc6a8", "#b8503a"] },
          { k: "giove", x: 494, r: 44, c: ["#e9cba6", "#a77b56"], m: ["io", "europa", "ganimede", "callisto"], dy: [-212, -110, 110, 212] },
          { k: "saturno", x: 676, r: 34, c: ["#f1dfb6", "#b39462"], ring: 1, m: ["titano", "encelado"], dy: [-124, 124] },
          { k: "urano", x: 818, r: 24, c: ["#c9f1f3", "#6fb6c2"], m: ["titania"], dy: [-106] },
          { k: "nettuno", x: 940, r: 24, c: ["#a9c3ff", "#4a65c8"], m: ["tritone"], dy: [106] },
          { k: "plutone", x: 1048, r: 12, c: ["#e8d6c8", "#9a7c68"], m: ["caronte"], dy: [-96] },
          { k: "", n: "AI CONFINI", x: 1130, r: 0, m: ["eris", "sedna", "haumea"], dy: [-200, 118, 214] },
        ],
        FX = { sirio: [1250, 92], vega: [1352, 186], antares: [1452, 96], polaris: [1262, 318], algol: [1448, 310], cometa: [1352, 420] },
        ER = { zenit: [1252, 548], azimut: [1352, 590], nadir: [1452, 548] };
      var s = '<svg viewBox="0 0 1520 650" role="img" aria-label="Il Planetario: le Stelle Maggiori, le Stelle Minori e le Stelle Erranti"><defs>';
      P.forEach(function (g, i) {
        if (g.c) s += '<radialGradient id="v2pg' + i + '" cx=".35" cy=".3"><stop offset="0" stop-color="' + g.c[0] + '"/><stop offset="1" stop-color="' + g.c[1] + '"/></radialGradient>';
      });
      s += '<radialGradient id="v2sun" cx=".5" cy=".5"><stop offset="0" stop-color="#fff6e0"/><stop offset=".55" stop-color="#ffd9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffc2df" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="v2iri2"><stop offset="0" stop-color="#ffc2df"/><stop offset="1" stop-color="#a9d6ff"/></linearGradient></defs>';
      s += '<circle cx="' + CX + '" cy="' + CY + '" r="740" fill="url(#v2sun)" opacity=".5"/>';
      P.forEach(function (g) {
        s += '<circle class="orbit" cx="' + CX + '" cy="' + CY + '" r="' + (g.x - CX) + '"/>';
      });
      function who(k) {
        return HOLD[k] || [];
      }
      /* una Stella Minore: il cerchio con il simbolo, il nome, e chi la porta (anche piu' d'una) */
      var node = function (k, x, y) {
        var h = who(k),
          A = AST[k] || [k, ""],
          tier = TI[k] || "minore",
          vac = !h.length,
          href = h.length ? "/?t=" + esc(h[0].t) : tier === "minore" ? "/?f=65102409" : "/?f=65102411",
          line = h.length ? h[0].nome + (h.length > 1 ? " +" + (h.length - 1) : "") : tier === "minore" ? "ACCENDILA" : "VACANTE";
        return (
          '<a href="' + href + '" class="as is-' + tier + (h.length ? " taken" : "") + '" data-a="' + k + '" aria-label="' + esc(A[0]) + (h.length ? ", portata da " + esc(h.map(function (c) { return c.nome; }).join(", ")) : vac && tier !== "minore" ? ", posto vacante" : ", nessuna Senshi per ora") + '"><circle class="n" cx="' + x + '" cy="' + y + '" r="24"/>' +
          '<g transform="translate(' + (x - 13) + " " + (y - 13) + ') scale(.65)"><path d="' + esc(A[2] || "") + '"/></g><text x="' + x + '" y="' + (y + 42) + '">' + esc(A[0]) + "</text>" +
          (h.length ? '<text class="h" x="' + x + '" y="' + (y + 58) + '">' + esc(line) + "</text>" : '<text class="f" x="' + x + '" y="' + (y + 57) + '">' + line + "</text>") + "</a>"
        );
      };
      P.forEach(function (g, i) {
        var R = g.x - CX;
        if (g.k) {
          var h = who(g.k),
            A = AST[g.k] || [g.k, ""];
          s += '<a href="' + (h.length ? "/?t=" + esc(h[0].t) : "/?f=65102411") + '" class="as is-maggiore pl' + (h.length ? " taken" : "") + '" data-a="' + g.k + '" aria-label="' + esc(A[0]) + ", Stella Maggiore, " + (h.length ? "portata da " + esc(h[0].nome) : "posto vacante") + '">';
          if (g.ring) s += '<ellipse cx="' + g.x + '" cy="' + CY + '" rx="' + g.r * 1.9 + '" ry="' + g.r * 0.55 + '" fill="none" stroke="#e6d3a6" stroke-opacity=".7" stroke-width="3" transform="rotate(-18 ' + g.x + " " + CY + ')"/>';
          s += '<circle class="seat" cx="' + g.x + '" cy="' + CY + '" r="' + (g.r + 9) + '"/><circle cx="' + g.x + '" cy="' + CY + '" r="' + g.r + '" fill="url(#v2pg' + i + ')"/>' +
            '<text class="pn" x="' + g.x + '" y="' + (CY + Math.max(g.r, 12) + 30) + '">' + esc(A[0].toUpperCase()) + "</text>" +
            (h.length ? '<text class="h" x="' + g.x + '" y="' + (CY + Math.max(g.r, 12) + 47) + '">' + esc(h[0].nome) + "</text>" : '<text class="v" x="' + g.x + '" y="' + (CY + Math.max(g.r, 12) + 46) + '">VACANTE</text>') + "</a>";
        } else s += '<text class="g" x="' + g.x + '" y="' + (CY + 6) + '">' + g.n + "</text>";
        (g.m || []).forEach(function (k, j) {
          var a = Math.asin(g.dy[j] / R);
          s += node(k, +(CX + R * Math.cos(a)).toFixed(1), +(CY + R * Math.sin(a)).toFixed(1));
        });
      });
      s += '<text class="g" x="1352" y="34">STELLE LONTANE</text>';
      Object.keys(FX).forEach(function (k) {
        s += node(k, FX[k][0], FX[k][1]);
      });
      s += '<path class="er" d="M1252 548L1352 590L1452 548Z"/><text class="g" x="1352" y="500">STELLE ERRANTI</text>';
      Object.keys(ER).forEach(function (k) {
        s += node(k, ER[k][0], ER[k][1]);
      });
      s += '<text class="g" x="40" y="' + (CY - 250) + '" style="text-anchor:start">IL SOLE</text></svg>';
      box.innerHTML = '<div class="v2-oscroll">' + s + '</div><div class="v2-otip" aria-live="polite"></div>';
      var seats = Object.keys(TI),
        free = seats.filter(function (k) {
          return !who(k).length;
        }).length;
      $$("[data-v2-free]").forEach(function (x) {
        x.textContent = free;
      });
      var tip = function (k) {
        var A = AST[k] || [k, ""],
          h = who(k),
          tier = TI[k] || "minore",
          parts = String(A[1] || "").split(" · "),
          st = h.length
            ? (h.length > 1 ? "LA PORTANO: " : "LA PORTA: ") + h.map(function (c) { return String(c.nome).toUpperCase(); }).join(", ") + (tier === "minore" ? " · PUÒ SCEGLIERE ANCHE TE" : "")
            : tier === "minore"
              ? "NESSUNA SENSHI, PER ORA: PUÒ SCEGLIERE TE"
              : "POSTO VACANTE: SI CHIEDE ALLA REGGENZA";
        $(".v2-otip", box).innerHTML = "<b>" + esc(A[0]) + "</b><i>" + esc(parts[0] || "") + "</i><p>" + esc(parts.slice(1).join(" · ")) + "</p><small>" + esc(st) + "</small>";
      };
      tip(Object.keys(HOLD)[0] || "callisto");
      box.addEventListener("mouseover", function (e) {
        var a = e.target.closest(".as");
        if (a) tip(a.getAttribute("data-a"));
      });
      box.addEventListener("focusin", function (e) {
        var a = e.target.closest(".as");
        if (a) tip(a.getAttribute("data-a"));
      });
    }
    var P = window.OLF_PG ? window.OLF_PG.all() : Promise.resolve([]);
    P.then(function (l) {
      var HOLD = {};
      (l || []).forEach(function (c) {
        var k = key(String(c.specialita || c.alias || "").split(/\s*[,;]\s*/)[0]);
        if (!k || !AST[k]) return;
        (HOLD[k] = HOLD[k] || []).push(c);
      });
      draw(HOLD);
    }).catch(function () {
      draw({});
    });
  }

  /* ---------- Fuori orbita: il foglio di adesivi ---------- */
  var FUORI = [
    ["65123623", "Chiacchiere", "anime, serie, musica e bubble tea", "#ffc2df", -3],
    ["65123624", "Giochi e contest", "si vince anche senza trasformarsi", "#b6f3e6", 2],
    ["65102405", "Alleanze", "forum amici e banner", "#d4c3ff", -1.5],
    ["65123625", "L’Archivio", "storie concluse", "#ffe2bd", 3],
  ];
  function fuori() {
    var box = $(".v2-stickers");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    box.innerHTML = FUORI.map(function (u) {
      var c = card(u[0]);
      return (
        '<a class="v2-sticker" href="/?f=' + u[0] + '" style="--c:' + u[3] + ";--r:" + u[4] + 'deg"><b>' + esc(c.name || u[1]) + "</b><small>" + esc(u[2]) + "</small>" +
        (c.last ? "<em>" + esc(c.last.t) + "</em>" : "<em>ancora vuoto: scrivi tu il primo!</em>") + '<span class="v2-sn">' + c.n + "</span></a>"
      );
    }).join("") + '<span class="v2-deco d1" aria-hidden="true">★</span><span class="v2-deco d2" aria-hidden="true">♡</span><span class="v2-deco d3" aria-hidden="true">✦</span>';
    var pr = $("#al-partners"),
      slot = $(".v2-partners");
    if (pr && slot && !slot.contains(pr)) slot.appendChild(pr);
  }

  function home() {
    if (!HOME || !$(".v2-hero")) return;
    H.classList.add("v2-home");
    heroV2();
    heroScroll();
    reveal();
    clocks();
    signals();
    orrery();
    if (!$(".board .wg-card .wg-count")) return;
    ticker();
    ufficio();
    rose();
    fuori();
  }

  /* =====================================================================
     I QUARTIERI: la strada vista dall'alto, i cartelli dei luoghi
     ===================================================================== */
  var POS = [[56, 54], [30, 31], [77, 33], [89, 52], [66, 74]];
  var QUART = {
    "65102412": { n: "I Giardini del Palazzo", jp: "宮殿の庭 · IL CENTRO", ctl: "Il Consiglio di Reggenza", t: 1,
      d: "Il Palazzo di Cristallo è chiuso in un guscio opaco da un anno. Intorno restano i giardini pensili, la Sala della Reggenza e l’Ufficio delle Stelle Minori, dove ogni nuova Senshi dovrebbe presentarsi. Dovrebbe.",
      l: [["Il guscio del Palazzo", "guscio", "Caldo al tatto, opaco come il latte. Ogni tanto, da dentro, una luce."], ["La Sala della Reggenza", "sala", "Dove il Consiglio decide per tutti. Le sedute sono pubbliche, le decisioni no."], ["L’Ufficio delle Stelle Minori", "ufficio", "Moduli, timbri e una fila che non finisce mai. Qui ci si registra."], ["I giardini pensili", "giardin", "Rose di cristallo che nessuno ha piantato, e panchine dove si parla piano."]],
      v: [["CONSIGLIO DI REGGENZA", "Ogni notte alle 3:33 il guscio del Palazzo si scalda di un grado. Lo misurano in tre, e nessuno lo dice al Consiglio."], ["UFFICIO DELLE STELLE MINORI", "Cercasi archivista che non faccia domande. La precedente ne faceva."], ["GIARDINI PENSILI", "È sbocciata una rosa di cristallo. I giardinieri giurano di non averla piantata."]],
      p: [["Ayame Kujo", "Consigliera della Reggenza", "1613698808499-f772ccb4f527", "Firma tutto con la stilografica. Non ha mai firmato il registro delle Stelle Libere."], ["Sora Ishida", "Archivista dell’Ufficio", "1572852781348-4634bb3225bd", "Sa il vero nome di ogni Senshi registrata. Lo dimentica a pagamento."]],
      f: [["La Reggenza", 48, "#d4c3ff"], ["Il Circolo di Mau", 20, "#ffdcb8"], ["Gli Archivisti Lunari", 18, "#a9d6ff"], ["Le Stelle Libere", 6, "#ffb8d9"]], q: 8 },
    "65123613": { n: "Azabu-Juban", jp: "麻布十番 · IL QUARTIERE PIÙ ANTICO", ctl: "I vecchi del quartiere", t: 1,
      d: "Case basse, vicoli in salita, il santuario sulla collina, caffè dove il tempo sembra fermo e sale giochi con i cabinati di mille anni fa. I vecchi raccontano ancora di ragazze che salvavano il mondo dopo la scuola.",
      l: [["Il santuario sulla collina", "santuario", "Tavolette votive, una campana che suona quando vuole e una miko che ci azzecca."], ["La sala giochi Kirakira", "kirakira", "Cabinati di mille anni fa. Uno dà premi solo a chi ha una Scheggia in tasca."], ["Il caffè dei gatti", "caff", "Si paga in yen o in pettegolezzi. I gatti ascoltano tutto."], ["Il vicolo delle lanterne", "lantern", "Bancarelle, takoyaki e lanterne che si accendono da sole."]],
      v: [["SANTUARIO", "La campana ha suonato da sola. Per la terza volta questo mese, sempre alle 3:33."], ["SALA GIOCHI KIRAKIRA", "C’è un cabinato che dà un premio solo a chi ha una Scheggia in tasca. Il premio è un indirizzo."], ["CAFFÈ DEI GATTI", "Hanno preso un gatto nuovo. Parla solo con chi ha già sentito parlare un gatto."]],
      p: [["Hikari Tsuru", "Miko del santuario", "1519097186222-b26cc78c3077", "Legge i presagi nelle tavolette votive. Di solito ci azzecca, purtroppo."], ["Mochi", "Mau, gatto del caffè", "1578509346069-76dc8926e077", "Dorme sul bancone e ascolta tutto. Si sveglia solo per i dolci al sesamo."]],
      f: [["I vecchi del quartiere", 34, "#ffb3c7"], ["Il Circolo di Mau", 26, "#ffdcb8"], ["Le Stelle Libere", 18, "#ffb8d9"], ["La Reggenza", 14, "#d4c3ff"]], q: 8 },
    "65123616": { n: "Il Quartiere degli Specchi", jp: "鏡の街 · SHINJUKU, DOPO IL TRAMONTO", ctl: "La Maison Mirage", t: 5,
      d: "Grattacieli di vetro, vetrine infinite e la Maison Mirage, che promette un volto perfetto per sempre. Da quando c’è l’Incrinatura, qui i riflessi si muovono con un passo di ritardo.",
      l: [["La Maison Mirage", "mirage", "Il salone di bellezza più famoso della città. I clienti escono perfetti. Troppo."], ["Il viale delle vetrine", "vetrin", "Chilometri di vetro. Non guardarti troppo a lungo."], ["L’hotel senza specchi", "hotel", "Ogni superficie lucida è coperta. Anche i cucchiaini."]],
      v: [["MAISON MIRAGE", "Una commessa è uscita dal turno due volte, alle 23:10. La seconda non aveva ombra."], ["HOTEL SENZA SPECCHI", "Le camere costano il doppio. Sono tutte prenotate fino a primavera."], ["VIALE DELLE VETRINE", "Un manichino ha cambiato posa durante la notte. Ora indica verso est."]],
      p: [["Madame Célestine", "Direttrice della Maison Mirage", "1543868519-fc5437bc63fe", "Non invecchia dal 2890. Dice che è la crema."], ["Kai Mizuno", "Portiere dell’hotel senza specchi", "1559386484-97dfc0e15539", "Ha coperto ogni superficie lucida dell’hotel. Anche i cucchiaini."]],
      f: [["La Maison Mirage", 44, "#9fe6e0"], ["La Reggenza", 16, "#d4c3ff"], ["Le Stelle Libere", 14, "#ffb8d9"], ["Il Sindacato della Baia", 8, "#8ec9f5"]], q: 18 },
    "65123615": { n: "La Baia di Cristallo", jp: "水晶湾 · ODAIBA E IL PORTO STELLARE", ctl: "Il Sindacato della Baia", t: 4,
      d: "Il ponte arcobaleno, lo spazioporto delle navette per la Luna, i magazzini del Sindacato e, di notte, il mercato delle Schegge sul molo 9: si compra luce a peso, e non si fanno domande.",
      l: [["Il molo 9", "molo", "Il mercato notturno delle Schegge. Si compra luce a peso."], ["Lo spazioporto di Odaiba", "spazioporto", "Navette per la Luna ogni ora. Quella delle 4:10 non ha mai un pilota in lista."], ["I magazzini del Sindacato", "magazzin", "Casse senza etichetta, guardie con troppe domande."], ["Il ponte arcobaleno", "ponte", "Di notte cambia colore. Sotto, si vende di tutto."]],
      v: [["MOLO 9", "Un carico di Schegge è sparito. Il Sindacato paga in luce chi lo ritrova, e non chiede come."], ["SPAZIOPORTO", "La navetta delle 4:10 per la Luna è partita vuota. È tornata con un passeggero."], ["PONTE ARCOBALENO", "Qualcuno vende Schegge false. Brillano lo stesso, per una notte."]],
      p: [["Ryo Shimabukuro", "Capo del molo 9", "1729195770589-1bf33f564d45", "Conosce il prezzo di ogni cosa. Il valore, quasi mai."], ["Vael", "Esule stellare, pilota di navette", "1535467728855-93fe6218a7b1", "Viene da un sistema che non esiste più. Pilota come se avesse fretta di tornarci."]],
      f: [["Il Sindacato della Baia", 46, "#8ec9f5"], ["Gli Esuli stellari", 20, "#d4c3ff"], ["La Reggenza", 14, "#ffdcb8"], ["Le Stelle Libere", 10, "#ffb8d9"]], q: 10 },
    "65123614": { n: "Shibuya Prisma", jp: "渋谷プリズム · IL CUORE POP", ctl: "Le Stelle Libere", t: 3,
      d: "L’incrocio più famoso del mondo, sotto mille megaschermi. Idol, moda, cabine per le foto e negozi aperti tutta la notte. Le Stelle Libere ci girano i loro video, e la Reggenza fa finta di non vederli.",
      l: [["L’incrocio dei mille schermi", "incrocio", "Dove si incrociano tutti. E dove i megaschermi, a volte, guardano indietro."], ["La torre Prisma 109", "109", "Boutique, camerini e un ascensore che si ferma a un piano che non c’è."], ["Il palco sul tetto", "palco", "Dove le Stelle Libere girano i video. Senza permesso, ovviamente."], ["Karaoke Asakura", "karaoke", "Sala 7, aperta tutta la notte. La gatta sul tetto ascolta tutto."], ["Le cabine Purikura", "purikura", "Due personaggi in cabina: la foto finisce nelle schede di entrambi."]],
      v: [["AGENZIA STARLIGHT", "Cercasi quarta voce per le Prism Lullaby. Le audizioni sono a mezzanotte, a porte chiuse, e nessuno ricorda chi le ha vinte l’anno scorso."], ["CABINE PURIKURA", "Nelle cabine di Center Gai è comparsa una foto di due ragazze che nessuno ha scattato. Una delle due sei tu."], ["STELLE LIBERE", "Concerto sul tetto della Prisma 109, sabato, senza permesso. La Reggenza ha già mandato i droni."]],
      p: [["Ondine", "Mau, gatta del karaoke", "1503431128871-cd250803fa41", "Sa chi si trasforma in quale vicolo. Si fa pagare in tonno, o in segreti."], ["Kaede Morimoto", "Produttrice, agenzia Starlight", "1591624739238-f2b789898aa7", "Ha fatto debuttare quattro gruppi. Due non esistono più, e lei non ne parla."], ["DJ Haru", "La voce pirata delle Stelle Libere", "1655373325205-bbae7ede0e21", "Trasmette da un furgone che nessuno ha mai visto fermo."]],
      f: [["Le Stelle Libere", 42, "#ffb8d9"], ["Agenzie e idol", 21, "#e9a6f2"], ["La Reggenza", 17, "#d4c3ff"], ["La Maison Mirage", 12, "#9fe6e0"]], q: 8 },
    "65123617": { n: "Oltre la Cupola", jp: "ドームの外 · IL GELO", ctl: "Nessuno", t: 4,
      d: "Fuori dalla Cupola la luce del Cristallo non arriva: c’è il Gelo, la vecchia Tokyo addormentata sotto il ghiaccio, e qualcuno che ci vive lo stesso. Da quando la Cupola trema, il ghiaccio avanza di qualche metro ogni notte.",
      l: [["La Tokyo sommersa", "sommers", "Tram, insegne e appartamenti fermi sotto il ghiaccio, come in una foto."], ["Il varco nord", "varco", "L’unica porta della Cupola. Si apre una volta a notte."], ["L’accampamento dei Senza Luce", "accampament", "Fuochi, coperte e baratti. Nessuno chiede da dove vieni."]],
      v: [["VARCO NORD", "Luci nel Gelo oltre il varco. Qualcuno sta segnalando con uno specchio."], ["SENZA LUCE", "Barattano coperte con Schegge. Dicono che fuori dalla Cupola le Schegge cantano."], ["TOKYO SOMMERSA", "Il ghiaccio ha restituito un tram della vecchia Tokyo. Dentro c’era un biglietto, timbrato ieri."]],
      p: [["Yuki", "Guida dei Senza Luce", "1500305614571-ae5b6592e65d", "Conosce ogni crepa nel ghiaccio. Le ha contate, una per una."], ["Mira Kanzaki", "Guardia del varco nord", "1551361975-61fdff227c70", "Apre il varco una volta a notte. Per tutti gli altri c’è il tariffario."]],
      f: [["I Senza Luce", 38, "#cfe3f7"], ["La Reggenza", 22, "#d4c3ff"], ["Il Sindacato della Baia", 18, "#8ec9f5"], ["Gli Esuli stellari", 8, "#ffdcb8"]], q: 14 },
  };
  function district() {
    var Q = QUART[FID];
    if (!Q || B.id !== "forum" || $(".v2-dhero")) return;
    var head = $(".wg-sec-head");
    var anchor = head || $(".navsub.top") || $(".forum");
    if (!anchor) return;
    window.CT_DISTRICT = Q;
    H.classList.add("v2-district");
    var S = SEC["f" + FID] || {},
      img = (S.img || "").replace(/w=\d+/, "w=2200");
    var rows = $$("ol.big_list > li").filter(function (li) {
      return $(".bb h3 a", li);
    });
    function count(k) {
      k = k.toLowerCase();
      return rows.filter(function (li) {
        return (li.textContent || "").toLowerCase().indexOf(k) >= 0;
      }).length;
    }
    var hero = d.createElement("section");
    hero.className = "v2-dhero";
    hero.setAttribute("aria-label", Q.n);
    hero.innerHTML =
      '<div class="v2-dph2" style="background-image:url(' + esc(img) + ')"></div><div class="v2-dfl" aria-hidden="true"><div class="v2-dfi" style="background-image:url(' + esc(img) + ')"></div></div><div class="v2-dhz" aria-hidden="true"></div>' +
      '<div class="v2-signs">' +
      Q.l.map(function (l, i) {
        var p = POS[i] || POS[0],
          n = count(l[1]);
        return (
          '<button type="button" class="v2-sign" data-k="' + esc(l[1]) + '" style="--x:' + p[0] + "%;--y:" + p[1] + "%;--d:" + -i * 1.3 + "s;--ry:" + (p[0] > 50 ? "10deg" : "-10deg") + '" aria-pressed="false"><span class="tag"><b>' + esc(l[0]) + "</b><small>" +
          (n ? n + (n === 1 ? " giocata qui" : " giocate qui") : "nessuna giocata: aprila tu") + '</small><span class="more">' + esc(l[2]) + '</span></span><span class="stem"></span><span class="pin"></span></button>'
        );
      }).join("") +
      "</div>" +
      '<div class="v2-dtitle"><nav class="v2-crumb"><a href="/">La città</a> › <span>' + esc(Q.n) + '</span></nav><span class="jp">' + esc(Q.jp) + "</span><h1>" + esc(Q.n) + "</h1><p>" + esc(Q.d) + "</p></div>" +
      '<aside class="v2-dstat"><div class="row">Chi comanda <b>' + esc(Q.ctl) + '</b></div><div class="row">Tensione <span class="v2-mini" aria-label="' + Q.t + ' su 6">' +
      [1, 2, 3, 4, 5, 6].map(function (i) {
        return "<i" + (i <= Q.t ? ' class="on"' : "") + "></i>";
      }).join("") +
      '</span></div><div class="row">Stanotte <b><span class="ct-wx-t">--°</span> <small class="ct-wx-d"></small></b></div><div class="row">Giocate qui <b>' + rows.length + "</b></div></aside>";
    if (head) head.parentNode.insertBefore(hero, head);
    else anchor.parentNode.insertBefore(hero, anchor);
    /* il cartello filtra le giocate di quel luogo */
    var cur = "";
    hero.addEventListener("click", function (e) {
      var b = e.target.closest(".v2-sign");
      if (!b) return;
      var k = b.getAttribute("data-k");
      cur = cur === k ? "" : k;
      $$(".v2-sign", hero).forEach(function (x) {
        x.setAttribute("aria-pressed", String(x.getAttribute("data-k") === cur));
      });
      rows.forEach(function (li) {
        li.style.display = !cur || (li.textContent || "").toLowerCase().indexOf(cur.toLowerCase()) >= 0 ? "" : "none";
      });
      var list = $(".forum");
      if (list) list.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
      toast(cur ? "Solo le giocate di «" + b.querySelector("b").textContent + "». Riclicca il cartello per vederle tutte." : "Di nuovo tutte le giocate del quartiere.");
    });
    /* sotto le giocate: voci, volti e forze */
    var more = d.createElement("section");
    more.className = "v2-dmore";
    more.innerHTML =
      '<div class="v2-dcol"><header class="v2-h"><span class="k">VOCI DI QUARTIERE</span><h2>Quello che dicono gli schermi</h2></header>' +
      Q.v.map(function (v) {
        return '<article class="v2-voice"><span>' + esc(v[0]) + "</span><p>" + esc(v[1]) + "</p><small>Spunto · chiunque può raccoglierlo</small></article>";
      }).join("") +
      '</div><div class="v2-dcol"><header class="v2-h"><span class="k">VOLTI DEL QUARTIERE</span><h2>Chi incontri, se resti abbastanza</h2></header><div class="v2-npcs">' +
      Q.p.map(function (p) {
        return '<article class="v2-npc foil"><img src="' + U(p[2], 480, 620) + '" alt="" loading="lazy"><div><b>' + esc(p[0]) + "</b><i>" + esc(p[1]) + "</i><p>" + esc(p[3]) + "</p></div></article>";
      }).join("") +
      '</div><p class="v2-note">Personaggi non giocanti: chiunque li può usare nelle giocate.</p></div>' +
      '<div class="v2-dcol is-wide"><header class="v2-h"><span class="k">CHI COMANDA</span><h2>Le forze in ' + esc(Q.n) + '</h2></header><div class="v2-inf">' +
      Q.f.map(function (f) {
        return '<div class="r" style="--c:' + f[2] + '"><span>' + esc(f[0]) + '</span><span class="bar"><i style="width:' + f[1] * 2 + '%"></i></span><b>' + f[1] + "%</b></div>";
      }).join("") +
      '<div class="r q"><span>Qualcos’altro</span><span class="bar"><i style="width:' + Q.q * 2 + '%"></i></span><b>??</b></div></div></div>';
    var after = $(".navsub.bottom") || $(".forum");
    if (after) after.parentNode.insertBefore(more, after.nextSibling);
    var fl = $(".forum");
    if (fl && !$(".v2-strada")) fl.insertAdjacentHTML("beforebegin", '<header class="v2-h v2-strada"><span class="k">IN STRADA ADESSO</span><h2>Le giocate in ' + esc(Q.n) + "</h2></header>");
    requestAnimationFrame(function () {
      hero.classList.add("in");
    });
    /* il meteo arriva dal terminale */
    [600, 2500, 6000].forEach(function (ms) {
      setTimeout(function () {
        var t = $("#ct-sys .ct-wx-t"),
          dd = $("#ct-sys .ct-wx-d");
        if (t) $(".v2-dstat .ct-wx-t", hero).textContent = t.textContent;
        if (dd) $(".v2-dstat .ct-wx-d", hero).textContent = dd.textContent;
      }, ms);
    });
  }

  /* ---------- (il filtro SVG dell'acqua e' stato tolto: ridisegnava il pavimento a ogni fotogramma) ---------- */
  function defs() {}

  /* ---------- le pagine interne: la stessa finestra della homepage, piu' bassa ----------
     Sezioni, discussioni e pagine di servizio aprono con la foto del loro luogo, il titolo
     in cromo e un cartellino con i numeri. La vecchia testata e le briciole spariscono qui dentro. */
  /* la categoria di ogni sezione, per l'occhiello della finestra */
  var CATG = (function () {
    var m = {},
      g = [
        ["Il Benvenuto", "65102392 65102393 65102405"],
        ["L’Archivio Lunare", "65102406 65102407"],
        ["Il Registro delle Stelle", "65102408 65102409 65102410 65102411"],
        ["Crystal Tokyo", "65102412 65123613 65123614 65123615 65123616 65123617"],
        ["Oltre l’Atmosfera", "65123618 65123619 65123620 65123621 65123622"],
        ["Fuori Orbita", "65123623 65123624 65123625"],
      ];
    g.forEach(function (x) {
      x[1].split(" ").forEach(function (f) {
        m[f] = x[0];
      });
    });
    return m;
  })();
  /* in una scheda, la finestra prende il ritratto del personaggio */
  function heroPic() {
    var h = $(".v2-phero[data-type='topic']");
    if (!h || h.getAttribute("data-pic")) return;
    var im = $("li.post.al3-is-sheet .ct-card-in img");
    if (!im || !im.getAttribute("src")) return;
    h.setAttribute("data-pic", "1");
    h.classList.add("is-sheet");
    var ph = $(".v2-pph", h);
    if (ph) ph.style.backgroundImage = "url(" + JSON.stringify(im.getAttribute("src")) + ")";
  }
  function inner() {
    if (H.classList.contains("v2-home") || H.classList.contains("v2-district") || $(".v2-phero")) return;
    var cont = $(".container");
    if (!cont || !B.id) return;
    if (B.id === "profile") {
      H.classList.add("v2-inner", "v2-t-profile");
      return;
    }
    var type = B.id === "topic" ? "topic" : B.id === "forum" ? "forum" : "page";
    if (type === "forum" && QUART[FID]) return;
    /* aspetta che il motore abbia finito (testata della sezione, barra dei post), al massimo 3 secondi */
    var ready = type === "forum" ? $(".wg-sec-head") : type === "topic" ? $(".al3-pbar") && $(".al-topic-kick") && $(".navsub.bottom") : true;
    if (!ready && Date.now() - T0 < 3000) return;
    var tx = function (e) {
      return e ? String(e.textContent || "").replace(/\s+/g, " ").trim() : "";
    };
    var S = SEC["f" + FID] || {},
      img = S.img ? S.img.replace(/w=\d+/, "w=2000") : U(SKY.notte, 2000);
    var crumbs = $$(".container > ul.nav li a").map(function (a) {
      var t = tx(a).replace(/^[»~›\s]+/, ""),
        root = a.pathname === "/" && !a.search;
      return '<a href="' + esc(a.getAttribute("href") || "/") + '">' + esc(root ? "La città" : t) + "</a>";
    });
    var kick = "",
      title = "",
      desc = "",
      rows = [],
      acts = "";
    if (type === "topic") {
      title = tx($(".topic .mtitle h1")) || tx($(".topic h1")) || document.title.split(" - ")[0];
      desc = tx($(".topic .mtitle .mdesc"));
      kick = tx($(".al-topic-kick")) || (document.title.split(" - ")[1] || "");
      var first = $("ol.List > li.post"),
        who = first ? $(".al3-ac-id a[href*='MID=']", first) || $(".nick a", first) || $$("td.left a[href*='MID=']", first).filter(tx)[0] : null,
        when = first ? tx($(".al3-pbar .when", first)).replace(/^Inviato il\s*/i, "") : "",
        foot = tx($(".topic .title.bottom")) + " " + tx($(".navsub.bottom")),
        rep = (foot.match(/(\d+)\s*rispost/i) || [])[1],
        vis = (foot.match(/(\d+)\s*visit/i) || [])[1];
      if (who) rows.push(["Aperta da", '<a href="' + esc(who.getAttribute("href")) + '">' + esc(tx(who)) + "</a>"]);
      if (when) rows.push(["Il", esc(when)]);
      if (rep != null) rows.push(["Risposte", esc(rep)]);
      if (vis != null) rows.push(["Visite", esc(vis)]);
      var tid = (String(B.className).match(/(^|\s)t(\d+)(\s|$)/) || [])[2];
      if ($("#newReply")) acts += '<a class="ct-btn is-main" href="#newReply">Rispondi</a>';
      else if (tid && FID) acts += '<a class="ct-btn is-main" href="/?act=Post&amp;CODE=02&amp;f=' + FID + "&amp;t=" + tid + '">Rispondi</a>';
    } else if (type === "forum") {
      var sh = $(".wg-sec-head");
      title = tx($("h2", sh)) || document.title;
      desc = tx($("p", sh)) || S.quote || "";
      kick = CATG[FID] || "Crystal Tokyo";
      var topics = $$("ol.big_list > li").filter(function (li) {
          return $(".bb h3 a", li);
        }),
        subs = $$(".board ol.big_list > li, ul.board li.wg-card").length;
      rows.push(["Discussioni", String(topics.length)]);
      if (subs) rows.push(["Sottosezioni", String(subs)]);
      if (topics[0]) rows.push(["L'ultima", '<a href="' + esc($(".bb h3 a", topics[0]).getAttribute("href")) + '">' + esc(tx($(".bb h3 a", topics[0]))) + "</a>"]);
      if ($(".container a[href*='act=Post'][href*='CODE=00']")) acts += '<a class="ct-btn is-main" href="/?act=Post&amp;CODE=00&amp;f=' + FID + '">Apri una discussione</a>';
      var rd = $(".wg-sec-acts a");
      if (rd) acts += '<a class="ct-btn" href="' + esc(rd.getAttribute("href")) + '">Segna come lette</a>';
    } else {
      var act = (location.search.match(/[?&]act=([A-Za-z]+)/) || [])[1] || "",
        parts = document.title.split(" - "),
        PG = {
          Members: ["Il registro degli abitanti", "Chi vive sotto la Cupola"],
          Search: ["Il motore della Reggenza", "Cerca nella città"],
          Online: ["Utenti collegati", "Chi è sveglio adesso"],
          Calendar: ["Il calendario", "Turni, eventi e assenze"],
          Stats: ["I numeri", "La città in cifre"],
        }[act];
      title = PG ? PG[1] : parts[0] === "Crystal Tokyo" && parts[1] ? parts.slice(1).join(" - ") : parts[0] || "Crystal Tokyo";
      kick = PG ? PG[0] : FID && SEC["f" + FID] ? CATG[FID] || "Crystal Tokyo" : "Crystal Tokyo";
      H.classList.add("v2-page-x");
    }
    var glyph = $(".wg-sec-head .ct-sec-astro svg");
    var hero = d.createElement("section");
    hero.className = "v2-phero";
    hero.setAttribute("data-type", type);
    if (title.length > 46) hero.classList.add(title.length > 80 ? "is-xlong" : "is-long");
    hero.innerHTML =
      '<div class="v2-pph" style="background-image:url(' + esc(img) + ')"></div><div class="v2-phz" aria-hidden="true"></div>' +
      '<div class="v2-ptitle">' +
      (crumbs.length ? '<nav class="v2-crumb" aria-label="Sei qui">' + crumbs.join(" <i>›</i> ") + "</nav>" : "") +
      (kick ? '<span class="v2-pk">' + esc(kick) + "</span>" : "") +
      "<h1>" + esc(title) + "</h1>" +
      (desc ? "<p>" + esc(desc) + "</p>" : "") +
      (acts ? '<div class="v2-cta">' + acts + "</div>" : "") +
      "</div>" +
      (rows.length
        ? '<aside class="v2-pstat">' + (glyph ? '<span class="v2-pglyph">' + glyph.outerHTML + "</span>" : "") +
          rows.map(function (r) {
            return '<div class="row">' + esc(r[0]) + " <b>" + r[1] + "</b></div>";
          }).join("") + "</aside>"
        : "");
    cont.insertBefore(hero, cont.firstChild);
    H.classList.add("v2-inner", "v2-t-" + type);
  }

  /* ---------- dalla finestra alla citta': la finestra scivola via, il notiziario si aggancia sotto la barra ---------- */
  function heroScroll() {
    var hero = $(".v2-hero");
    if (!hero || hero.getAttribute("data-sc")) return;
    hero.setAttribute("data-sc", "1");
    if (!$(".v2-down", hero))
      hero.insertAdjacentHTML("beforeend", '<a class="v2-down" href="#v2-ufficio" aria-label="Scendi in città"><span>SCENDI IN CITTÀ</span><i aria-hidden="true"></i></a>');
    var raf = 0;
    function upd() {
      raf = 0;
      var h = hero.offsetHeight || 1,
        p = Math.max(0, Math.min(1, window.scrollY / h));
      hero.style.setProperty("--hp", p.toFixed(3));
      H.classList.toggle("v2-past", window.scrollY > h - 130);
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!raf) raf = requestAnimationFrame(upd);
      },
      { passive: true },
    );
    upd();
    /* i link interni scendono morbidi */
    d.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href^='#v2-']");
      if (!a) return;
      var t = $(a.getAttribute("href"));
      if (!t) return;
      e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 120, behavior: RM ? "auto" : "smooth" });
    });
  }
  /* ---------- le sezioni entrano in scena quando arrivano ---------- */
  function reveal() {
    if (RM || !("IntersectionObserver" in window) || reveal.on) return;
    reveal.on = 1;
    H.classList.add("v2-rv");
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("v2-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    function watch() {
      $$(".v2-ufficio > *, .v2-citta > *, .v2-trama > *, .v2-board > *, .v2-plan > *, .v2-fuori > *").forEach(function (x) {
        if (!x.getAttribute("data-rv")) {
          x.setAttribute("data-rv", "1");
          io.observe(x);
        }
      });
    }
    watch();
    setTimeout(watch, 1500);
    /* rete di sicurezza: dopo 4 secondi tutto visibile comunque */
    setTimeout(function () {
      $$("[data-rv]").forEach(function (x) {
        var r = x.getBoundingClientRect();
        if (r.top < innerHeight) x.classList.add("v2-in");
      });
    }, 4000);
  }
  /* ---------- nelle sezioni: niente matite orfane. In alto c'e' gia' il bottone della testata, in fondo una pillola con il nome ---------- */
  function secButtons() {
    if (B.id !== "forum") return;
    $$(".navsub.bottom .buttons a.wg-btn").forEach(function (a) {
      if ($(".v2-tb-t", a)) return;
      a.insertAdjacentHTML("beforeend", '<span class="v2-tb-t">Nuova discussione</span>');
      a.classList.add("v2-newt");
    });
  }

  /* ---------- in una discussione, una sola barra: torna, i numeri (al passaggio), segui, rispondi ---------- */
  function tbar() {
    if (B.id !== "topic" || $(".v2-tbar")) return;
    var top = $(".topic .navsub.top"),
      bot = $(".topic .navsub.bottom") || $(".navsub.bottom");
    if (!top || !bot) return;
    var back = $("a.current_forum, a.wg-back", bot),
      stat = $(".topic .title.bottom"),
      prev = $$(".al3-tools-l a", top),
      follow = $(".al3-follow", top),
      btns = $$(".buttons a", top);
    var bar = d.createElement("nav");
    bar.className = "v2-tbar";
    bar.setAttribute("aria-label", "Strumenti della discussione");
    var L = d.createElement("div"),
      R = d.createElement("div");
    L.className = "v2-tb-l";
    R.className = "v2-tb-r";
    if (back) L.appendChild(back);
    if (stat) {
      var txt = String(stat.textContent || "").replace(/\s+/g, " ").trim().replace(/\s*\.$/, ""),
        vis = (txt.match(/(\d+)\s*visit/i) || [])[1],
        rep = (txt.match(/(\d+)\s*rispost/i) || [])[1];
      var chip = d.createElement("button");
      chip.type = "button";
      chip.className = "v2-tb-stat";
      chip.setAttribute("aria-label", txt);
      chip.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg><span>' +
        esc((rep != null ? rep + (rep === "1" ? " risposta" : " risposte") : "") + (vis != null ? " · " + vis + " visite" : "")) +
        '</span><span class="v2-tb-tip" role="tooltip">' + esc(txt.replace(/(visite)\s*$/, "$1")) + "</span>";
      L.appendChild(chip);
      stat.classList.add("v2-moved");
    }
    prev.forEach(function (a) {
      R.appendChild(a);
    });
    if (follow) R.appendChild(follow);
    btns.forEach(function (a, i) {
      var t = /nuova/i.test(a.getAttribute("title") || "") ? "Nuova discussione" : "Rispondi";
      if (!$(".v2-tb-t", a)) a.insertAdjacentHTML("beforeend", '<span class="v2-tb-t">' + t + "</span>");
      a.classList.add(t === "Rispondi" ? "is-reply" : "is-new");
      R.appendChild(a);
    });
    bar.appendChild(L);
    bar.appendChild(R);
    top.parentNode.insertBefore(bar, top);
    top.classList.add("v2-moved");
    /* in fondo resta solo la navigazione tra le pagine, se c'e' */
    if (!$("a[href*='st=']", bot)) bot.classList.add("v2-moved");
    else $$(".buttons, a.current_forum, a.wg-back", bot).forEach(function (x) {
      x.classList.add("v2-moved");
    });
  }

  /* ---------- le origini stanno nello schedario: il Registro delle Stelle ---------- */
  function origini() {
    if (FID !== "65102407" || $(".v2-origini")) return;
    var hero = $(".v2-phero");
    if (!hero) return;
    hero.insertAdjacentHTML(
      "afterend",
      '<section class="v2-origini ct-peoples" aria-label="Le origini di Crystal Tokyo"><header class="v2-h is-row"><div><span class="k"><b data-ct-total="1">&hellip;</b> PERSONAGGI NEL REGISTRO DELLE STELLE</span><h2>Le origini</h2></div><p>Senshi, Cristallini, Lunariani, Mau, Esuli e Incrinati: chi vive sotto la Cupola, contato uno per uno.</p></header><div class="ct-census" data-ct-census="1"></div></section>',
    );
    if (window.CT_CENSUS) window.CT_CENSUS();
  }
  /* ---------- i titoli di coda, in fondo a ogni pagina ---------- */
  function credits() {
    if ($(".v2-credits")) return;
    var ff = $("body > .footer") || $(".footer");
    if (!ff) return;
    var el = d.createElement("section");
    el.className = "v2-credits";
    el.setAttribute("aria-label", "Crediti");
    el.innerHTML =
      '<div class="v2-cr-word" aria-hidden="true"><svg viewBox="0 0 1600 210" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="v2crg" x1="0" x2="1"><stop offset="0" stop-color="#ffc2df"/><stop offset=".3" stop-color="#d4c3ff"/><stop offset=".55" stop-color="#a9d6ff"/><stop offset=".78" stop-color="#b6f3e6"/><stop offset="1" stop-color="#ffe2bd"/></linearGradient></defs>' +
      '<text x="800" y="172" text-anchor="middle" textLength="1560" lengthAdjust="spacingAndGlyphs">CRYSTAL TOKYO</text></svg><span class="v2-cr-star">&#10022;</span></div>' +
      '<div class="v2-cr-cols">' +
      '<div><span class="k">IL SITO</span><p>GDR play-by-forum su Sailor Moon, in un futuro originale: Crystal Tokyo, anno 3027, un anno dopo che il Cristallo d&rsquo;Argento si &egrave; incrinato. Solo personaggi originali, sistema Stelle nel Buio (Forged in the Dark).</p></div>' +
      '<div><span class="k">IL CODICE D&rsquo;ARGENTO</span><a href="/?t=81309955">Ambientazione</a><a href="/?t=81309958">Regolamento</a><a href="/?t=81309959">Stelle nel Buio</a><a href="/?t=81309962">La scheda</a></div>' +
      '<div><span class="k">LA CITT&Agrave;</span><a href="/?f=65102412">I Giardini del Palazzo</a><a href="/?f=65123613">Azabu-Juban</a><a href="/?f=65123614">Shibuya Prisma</a><a href="/?f=65123615">La Baia di Cristallo</a><a href="/?f=65123616">Il Quartiere degli Specchi</a></div>' +
      '<div><span class="k">CREDITI</span><p>Ispirato a <i>Sailor Moon</i> di Naoko Takeuchi: nessun personaggio canonico, nessuna affiliazione ufficiale. Foto da Unsplash. Font: Unbounded, Zen Kaku Gothic New, Shippori Mincho, DotGothic16.</p></div>' +
      "</div>" +
      '<p class="v2-cr-sign"><span>SKIN E CODICE CREATI DA <b>SKYLARK</b> PER <em>CRYSTAL TOKYO</em></span><span>ANNO 3027 &middot; IL CRISTALLO INCRINATO</span></p>';
    ff.parentNode.insertBefore(el, ff);
  }

  /* ---------- la tessera: la tua stella in alto a destra; si gira e mostra la Senshi ---------- */
  function idCard() {
    if (!window.OLF_PG || B.classList.contains("guest") || $(".v2-idc-li")) return;
    var acc = $(".wg-topbar li.av-m-account");
    if (!acc) return;
    var li = d.createElement("li");
    li.className = "v2-idc-li";
    li.innerHTML =
      '<button type="button" class="v2-idc foil" aria-label="La tua stella: gira la tessera"><span class="v2-idc-in"><span class="v2-idc-f"><span class="v2-idc-pic">&#10022;</span><span><b>&hellip;</b></span></span><span class="v2-idc-b"></span></span></button>' +
      '<span class="v2-charms" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="c3"></i></span>';
    /* come nel prototipo: l'ultima cosa in alto a destra, dopo il tema */
    acc.parentNode.insertBefore(li, acc.nextSibling);
    idcPlace();
    var btn = $(".v2-idc", li);
    btn.addEventListener("click", function () {
      if (btn.getAttribute("data-go")) location.href = btn.getAttribute("data-go");
      else btn.classList.toggle("flip");
    });
    function first(x) {
      return String(x || "").split(/[,;(]/)[0].trim();
    }
    function paint(c) {
      var f = $(".v2-idc-f", li),
        b = $(".v2-idc-b", li);
      if (!c) {
        btn.setAttribute("data-go", "/?f=65102409");
        btn.setAttribute("aria-label", "Accendi la tua stella: scrivi la scheda");
        f.innerHTML = '<span class="v2-idc-pic">&#10022;</span><span><b>Nessuna stella</b><small>Accendi la tua &rarr;</small></span>';
        b.innerHTML = "";
        return;
      }
      btn.removeAttribute("data-go");
      var n = Math.max(0, Math.min(9, parseInt(c.pressione, 10) || 0)),
        pips = "";
      for (var i = 0; i < 9; i++) pips += "<i" + (i < n ? ' class="on"' : "") + "></i>";
      var where = [first(c.villaggio), first(c.natale).replace(/ Prisma$/, "")].filter(Boolean).join(" · ");
      f.innerHTML =
        '<span class="v2-idc-pic">' + (/^https?:\/\//.test(c.ritratto || "") ? '<img src="' + esc(c.ritratto) + '" alt="">' : esc((c.nome || "?").charAt(0))) + "</span>" +
        "<span><b>" + esc(c.nome || "") + "</b><small>" + esc(where) + '</small><span class="v2-pips" aria-label="Crepe ' + n + ' su 9">' + pips + "</span></span>";
      b.innerHTML =
        '<span class="v2-idc-ast">' + (window.CT_ASTRO ? window.CT_ASTRO(c.specialita || "") : "") + "</span>" +
        "<span><b>" + esc(c.alias || "Stella senza nome") + "</b><small>Astro: " + esc(c.specialita || "?") + " · Rango " + esc(c.anno || "1") + "</small></span>";
      btn.setAttribute("aria-label", c.nome + ": gira la tessera per vedere " + (c.alias || "la Senshi"));
    }
    function load() {
      Promise.resolve(window.OLF_PG.mine())
        .then(function (l) {
          paint(window.OLF_PG.current(l));
        })
        .catch(function () {
          paint(null);
        });
    }
    load();
    d.addEventListener("olf-pg", load);
  }
  /* il riflesso del foil segue il puntatore (solo sopra l'elemento) */
  function foil() {
    if (foil.on) return;
    foil.on = 1;
    var raf = 0,
      ev = null;
    d.addEventListener(
      "pointermove",
      function (e) {
        ev = e;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          var f = ev.target.closest && ev.target.closest(".foil");
          if (!f) return;
          var b = f.getBoundingClientRect();
          f.style.setProperty("--mx", (((ev.clientX - b.left) / b.width) * 100).toFixed(1) + "%");
          f.style.setProperty("--my", (((ev.clientY - b.top) / b.height) * 100).toFixed(1) + "%");
        });
      },
      { passive: true },
    );
  }

  /* ---------- avvio ---------- */
  function all() {
    try {
      defs();
      hud();
      idCard();
      foil();
      dock();
      commToDock();
      air();
      sunset();
      gelo();
      sparkles();
      home();
      district();
      inner();
      tbar();
      secButtons();
      origini();
      credits();
      ondine();
    } catch (e) {
      if (window.console) console.warn("Crystal Tokyo v2", e);
    }
  }
  intro(false);
  all();
  if (window.WG && window.WG.ready) {
    window.WG.after = window.WG.after || [];
    window.WG.after.push(all);
  } else
    (window.WG_PLUGINS = window.WG_PLUGINS || []).push(function (W) {
      W.after = W.after || [];
      W.after.push(all);
    });
  setTimeout(all, 1300);
  setTimeout(all, 3600);
})();

/* =====================================================================
   CRYSTAL TOKYO - l'effetto dietro la carta della scheda, uno per vocazione.
   Disegni SVG leggeri, mossi solo con CSS (rotazioni lente, pulsazioni).
   window.CT_FX(chiave) restituisce il markup; il colore arriva da --vc.
   ===================================================================== */
(function () {
  "use strict";
  function f(n) {
    return (Math.round(n * 10) / 10).toString();
  }
  function pol(r, a) {
    a = ((a - 90) * Math.PI) / 180;
    return [r * Math.cos(a), r * Math.sin(a)];
  }
  function ring(n, fn) {
    var s = "";
    for (var i = 0; i < n; i++) s += fn(i, (i * 360) / n);
    return s;
  }
  function at(r, a, inner, rot) {
    var p = pol(r, a);
    return '<g transform="translate(' + f(p[0]) + " " + f(p[1]) + ") rotate(" + f(rot == null ? a : rot) + ')">' + inner + "</g>";
  }
  var S = 'fill="none" stroke="currentColor"';
  var FX = {
    /* Paladino: una corona di scudi e raggi, come un sigillo di luce */
    paladino: function () {
      return (
        '<g class="fx-pulse">' + ring(24, function (i, a) {
          var p0 = pol(70, a), p1 = pol(i % 2 ? 86 : 98, a);
          return '<path d="M' + f(p0[0]) + " " + f(p0[1]) + "L" + f(p1[0]) + " " + f(p1[1]) + '" ' + S + ' stroke-width="' + (i % 2 ? 1 : 1.8) + '" stroke-linecap="round"/>';
        }) + "</g>" +
        '<circle r="62" ' + S + ' stroke-width="1.2" opacity=".7"/>' +
        '<g class="fx-rot-slow">' + ring(6, function (i, a) {
          return at(104, a, '<path d="M0 -9l7 3v5c0 5-3 8-7 9.5C-4 17-7 14-7 9V-6z" ' + S + ' stroke-width="1.4" stroke-linejoin="round"/><path d="M0 -4v14M-4 2h8" ' + S + ' stroke-width="1"/>');
        }) + "</g>"
      );
    },
    /* Oracolo: talismani di carta che girano piano, e fiammelle */
    oracolo: function () {
      return (
        '<circle r="70" ' + S + ' stroke-width=".8" stroke-dasharray="2 5" class="fx-rot-rev"/>' +
        '<g class="fx-rot">' + ring(8, function (i, a) {
          return at(94, a, '<rect x="-6" y="-14" width="12" height="28" rx="1.5" ' + S + ' stroke-width="1.2"/><path d="M-3 -8h6M-3 -3h6M0 2v8" ' + S + ' stroke-width=".9"/>', a);
        }) + "</g>" +
        ring(5, function (i, a) {
          var p = pol(78, a + 18);
          return '<path class="fx-flame" style="animation-delay:' + f(i * 0.37) + 's" transform="translate(' + f(p[0]) + " " + f(p[1]) + ')" d="M0 -9C4 -4 4 1 0 4C-4 1 -4 -4 0 -9Z" fill="currentColor" opacity=".8"/>';
        })
      );
    },
    /* Tecnomante: un circuito che corre intorno, nodi che si accendono */
    tecnomante: function () {
      var d = "";
      for (var i = 0; i < 12; i++) {
        var a = i * 30, p0 = pol(66, a), p1 = pol(82, a), p2 = pol(82, a + 12), p3 = pol(98, a + 12);
        d += "M" + f(p0[0]) + " " + f(p0[1]) + "L" + f(p1[0]) + " " + f(p1[1]) + "L" + f(p2[0]) + " " + f(p2[1]) + "L" + f(p3[0]) + " " + f(p3[1]);
      }
      return (
        '<circle r="64" ' + S + ' stroke-width="1" stroke-dasharray="1 3"/>' +
        '<g class="fx-rot-slow"><path d="' + d + '" ' + S + ' stroke-width="1.1" stroke-linejoin="round" opacity=".8"/>' +
        ring(12, function (i, a) {
          var p = pol(98, a + 12);
          return '<rect class="fx-blink" style="animation-delay:' + f((i * 0.29) % 2.4) + 's" x="' + f(p[0] - 3) + '" y="' + f(p[1] - 3) + '" width="6" height="6" fill="currentColor"/>';
        }) + "</g>" +
        '<circle r="108" ' + S + ' stroke-width=".7" stroke-dasharray="8 4 2 4" class="fx-rot-rev"/>'
      );
    },
    /* Idol: due fasci di luce che spazzano il palco, note e scintille */
    idol: function () {
      return (
        '<g class="fx-sweep"><path d="M0 0L-40 -112L40 -112Z" fill="currentColor" opacity=".16"/></g>' +
        '<g class="fx-sweep" style="animation-delay:-3s"><path d="M0 0L-40 -112L40 -112Z" fill="currentColor" opacity=".12"/></g>' +
        '<circle r="74" ' + S + ' stroke-width=".8" stroke-dasharray="3 6" class="fx-rot"/>' +
        ring(6, function (i, a) {
          var p = pol(92, a + 30);
          return '<g class="fx-float" style="animation-delay:' + f(i * 0.6) + 's" transform="translate(' + f(p[0]) + " " + f(p[1]) + ')">' +
            (i % 2 ? '<path d="M-2 6V-6l8-2v10" ' + S + ' stroke-width="1.3"/><circle cx="-4" cy="6" r="2.4" fill="currentColor"/><circle cx="4" cy="4" r="2.4" fill="currentColor"/>' : '<path d="M0 -7l1.8 5.2L7 0l-5.2 1.8L0 7l-1.8-5.2L-7 0l5.2-1.8z" fill="currentColor"/>') + "</g>";
        })
      );
    },
    /* Custode: un cuore che batte in cerchi, e petali che girano */
    custode: function () {
      return (
        [52, 70, 88].map(function (r, i) {
          return '<circle r="' + r + '" ' + S + ' stroke-width="1.2" class="fx-ripple" style="animation-delay:' + i * 1.2 + 's"/>';
        }).join("") +
        '<g class="fx-rot-slow">' + ring(10, function (i, a) {
          return at(102, a, '<path d="M0 -8C5 -4 5 3 0 8C-5 3 -5 -4 0 -8Z" fill="currentColor" opacity=".55"/>');
        }) + "</g>"
      );
    },
    /* Fantasma: maschere a falce che vanno alla deriva, e fumo */
    fantasma: function () {
      return (
        '<g class="fx-drift">' + ring(5, function (i, a) {
          var r = 72 + i * 7, a0 = a, a1 = a + 58, p0 = pol(r, a0), pm = pol(r + 10, a0 + 29), p1 = pol(r, a1);
          return '<path d="M' + f(p0[0]) + " " + f(p0[1]) + "Q" + f(pm[0]) + " " + f(pm[1]) + " " + f(p1[0]) + " " + f(p1[1]) + '" ' + S + ' stroke-width="' + f(3.6 - i * 0.5) + '" stroke-linecap="round" opacity="' + f(0.45 - i * 0.05) + '"/>';
        }) + "</g>" +
        '<g class="fx-rot-rev">' + ring(3, function (i, a) {
          return at(100, a, '<path d="M-10 -3C-6 -8 6 -8 10 -3C8 4 3 7 0 5C-3 7 -8 4 -10 -3Z" ' + S + ' stroke-width="1.3"/><circle cx="-4" cy="-2" r="1.6" fill="currentColor"/><circle cx="4" cy="-2" r="1.6" fill="currentColor"/>');
        }) + "</g>"
      );
    },
    /* Mentore: un astrolabio con le fasi della luna */
    mentore: function () {
      return (
        '<circle r="96" ' + S + ' stroke-width="1"/><circle r="84" ' + S + ' stroke-width=".7" stroke-dasharray="1 4"/>' +
        '<g class="fx-rot-slow">' + ring(8, function (i, a) {
          var ph = i / 8, x = f(8 * Math.cos(ph * 2 * Math.PI));
          return at(96, a, '<circle r="7" fill="currentColor" opacity=".25"/><path d="M0 -7A7 7 0 0 1 0 7A' + Math.abs(x) + " 7 0 0 " + (ph < 0.5 ? 1 : 0) + ' 0 -7Z" fill="currentColor"/>', 0);
        }) + "</g>" +
        '<g class="fx-rot-rev">' + ring(36, function (i, a) {
          var p0 = pol(72, a), p1 = pol(i % 3 ? 76 : 80, a);
          return '<path d="M' + f(p0[0]) + " " + f(p0[1]) + "L" + f(p1[0]) + " " + f(p1[1]) + '" ' + S + ' stroke-width="1"/>';
        }) + "</g>"
      );
    },
    /* Cacciatore: un mirino che gira, e schegge da inseguire */
    cacciatore: function () {
      return (
        '<circle r="70" ' + S + ' stroke-width="1"/><circle r="98" ' + S + ' stroke-width=".7" stroke-dasharray="14 8"/>' +
        '<g class="fx-rot">' + [0, 90, 180, 270].map(function (a) {
          var p0 = pol(60, a), p1 = pol(108, a);
          return '<path d="M' + f(p0[0]) + " " + f(p0[1]) + "L" + f(p1[0]) + " " + f(p1[1]) + '" ' + S + ' stroke-width="1.6"/>';
        }).join("") +
        '<path d="M0 0L0 -96A96 96 0 0 1 48 -83Z" fill="currentColor" opacity=".14"/></g>' +
        ring(4, function (i, a) {
          var p = pol(84, a + 45);
          return '<path class="fx-blink" style="animation-delay:' + f(i * 0.6) + 's" transform="translate(' + f(p[0]) + " " + f(p[1]) + ') rotate(' + (a + 20) + ')" d="M0 -7L3 0L0 7L-3 0Z" fill="currentColor"/>';
        })
      );
    },
  };
  window.CT_FX = function (k) {
    return FX[k] ? '<span class="ct-fxw ct-fx-' + k + '" aria-hidden="true"><svg class="ct-fx" viewBox="-115 -115 230 230">' + FX[k]() + "</svg></span>" : "";
  };
  window.CT_FX_KEYS = Object.keys(FX);
})();

/* =====================================================================
   CRYSTAL TOKYO - la spilla di appartenenza nella scheda.
   La forma dice l'origine, la gemma l'Astro (o il simbolo dell'origine),
   il metallo la grandezza della stella (argento, oro, opale), le scintille il rango.
   ===================================================================== */
(function () {
  "use strict";
  var N = 0;
  var GEM = {
    mercurio: "#7fc8ff", venere: "#ffc46b", terra: "#8fd9a8", luna: "#efe6ff", marte: "#ff7f8f", giove: "#8fe3a0",
    saturno: "#b79cff", urano: "#8fa4ff", nettuno: "#6fe0d0", plutone: "#c47fa6", zenit: "#fff0a8", nadir: "#9a94e0",
    azimut: "#9ff0ff", io: "#ffae7a", europa: "#a9d6ff", ganimede: "#f0c890", callisto: "#bdb3d6", titano: "#e8c88f",
    encelado: "#dff6ff", tritone: "#9fd8ff", titania: "#d4c3ff", caronte: "#c8b8d8", eris: "#ffb0c8", sedna: "#ff9f9f",
    haumea: "#f6d8ff", sirio: "#dfefff", vega: "#c8f0ff", antares: "#ff8f8f", polaris: "#fff6c8", algol: "#c8ffb0", cometa: "#b0fff0",
  };
  var ORI = { senshi: "#F2A7D0", cristallino: "#9FD0F5", lunariano: "#DCDDF0", mau: "#F1D59A", esule: "#B7A3F5", incrinato: "#8FE3D3" };
  var METAL = {
    minore: ["#ffffff", "#dcd9e6", "#9d98b4", "#f3f2fb"],
    maggiore: ["#fff6d8", "#f6cf86", "#b98445", "#ffe6a8"],
    errante: ["#ffe1ef", "#d4c3ff", "#a9d6ff", "#b6f3e6"],
  };
  function f(n) {
    return (Math.round(n * 10) / 10).toString();
  }
  function star(n, R, r, rot) {
    var p = [];
    for (var i = 0; i < n * 2; i++) {
      var a = ((i * 180) / n - 90 + (rot || 0)) * (Math.PI / 180),
        rr = i % 2 ? r : R;
      p.push(f(rr * Math.cos(a)) + " " + f(rr * Math.sin(a)));
    }
    return "M" + p.join("L") + "Z";
  }
  /* la sagoma di ogni origine (centrata in 0,0, raggio ~58) */
  var SHAPE = {
    senshi: function () {
      return star(5, 60, 36);
    },
    cristallino: function () {
      return "M0 -62L42 -30L42 30L0 62L-42 30L-42 -30Z";
    },
    lunariano: function () {
      return "M0 -56A46 56 0 1 1 0 56A46 56 0 1 1 0 -56Z";
    },
    mau: function () {
      return "M-44 -24L-42 -64L-14 -46A48 48 0 0 1 14 -46L42 -64L44 -24A48 48 0 1 1 -44 -24Z";
    },
    esule: function () {
      return star(8, 60, 34, 22.5);
    },
    incrinato: function () {
      return "M0 -58A42 46 0 0 1 22 30L10 38L9 62A9 9 0 0 1 -9 62L-10 38L-22 30A42 46 0 0 1 0 -58Z";
    },
    altro: function () {
      return "M0 -54A54 54 0 1 1 0 54A54 54 0 1 1 0 -54Z";
    },
  };
  /* i dettagli incisi sopra la sagoma */
  var ETCH = {
    cristallino: '<path d="M0 -62V-26M42 -30L22 -14M42 30L22 14M0 62V26M-42 30L-22 14M-42 -30L-22 -14" stroke-width="1.4"/>',
    lunariano: '<path d="M-8 -50A40 50 0 0 0 -8 50A32 44 0 0 1 -8 -50Z" fill="rgba(255,255,255,.55)" stroke-width="1"/>',
    mau: '<path d="M-34 -52L-30 -38M34 -52L30 -38" stroke-width="1.6"/>',
    incrinato: '<path d="M14 -52L6 -38L16 -30L4 -20" stroke-width="1.4"/>',
  };
  function sparkle(x, y, s) {
    return '<path d="M' + f(x) + " " + f(y - s) + "L" + f(x + s * 0.28) + " " + f(y - s * 0.28) + "L" + f(x + s) + " " + f(y) + "L" + f(x + s * 0.28) + " " + f(y + s * 0.28) + "L" + f(x) + " " + f(y + s) + "L" + f(x - s * 0.28) + " " + f(y + s * 0.28) + "L" + f(x - s) + " " + f(y) + "L" + f(x - s * 0.28) + " " + f(y - s * 0.28) + 'Z"/>';
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  /* o = { origin, originName, astro (nome), astroKey, glyph (path 40x40), originGlyph (svg 24x24), tier, rank (1-5), rankName } */
  window.CT_BROOCH = function (o) {
    var id = "ctb" + ++N,
      ok = SHAPE[o.origin] ? o.origin : "altro",
      tier = METAL[o.tier] ? o.tier : "minore",
      M = METAL[tier],
      gem = (o.astroKey && GEM[o.astroKey]) || ORI[o.origin] || "#d4c3ff",
      shape = SHAPE[ok](),
      s = "";
    s += '<defs><linearGradient id="' + id + 'm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + M[0] + '"/><stop offset=".45" stop-color="' + M[1] + '"/><stop offset=".75" stop-color="' + M[2] + '"/><stop offset="1" stop-color="' + M[3] + '"/></linearGradient>';
    s += '<radialGradient id="' + id + 'g" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="' + gem + '"/><stop offset="1" stop-color="' + gem + '" stop-opacity=".55"/></radialGradient>';
    s += '<linearGradient id="' + id + 'l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>';
    s += '<clipPath id="' + id + 'c"><path d="' + shape + '"/></clipPath></defs>';
    /* Stella Maggiore: un anello come quello di un pianeta, dietro e davanti */
    if (tier === "maggiore") s += '<g transform="rotate(-18)"><path d="M-70 0A70 19 0 0 1 70 0" fill="none" stroke="url(#' + id + 'm)" stroke-width="3" opacity=".9"/></g>';
    /* Stella Errante: la scia di una cometa */
    if (tier === "errante") s += '<g class="br-tail" fill="none" stroke="url(#' + id + 'm)" stroke-linecap="round"><path d="M30 -40L66 -70" stroke-width="5"/><path d="M40 -30L70 -50" stroke-width="3"/><path d="M22 -48L44 -76" stroke-width="2.4"/></g>';
    /* la sagoma in metallo, il bordo interno e i dettagli */
    s += '<path d="' + shape + '" fill="url(#' + id + 'm)" stroke="rgba(40,24,60,.35)" stroke-width="1.2" stroke-linejoin="round"/>';
    s += '<path d="' + shape + '" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1" transform="scale(.9)" stroke-linejoin="round"/>';
    if (ETCH[ok]) s += '<g fill="none" stroke="rgba(60,40,80,.45)" stroke-linecap="round">' + ETCH[ok] + "</g>";
    /* il riflesso che passa sul metallo */
    s += '<g clip-path="url(#' + id + 'c)"><rect class="br-glint" x="-30" y="-80" width="26" height="160" fill="url(#' + id + 'l)" transform="rotate(20)"/></g>';
    /* la gemma: l'Astro, o il simbolo dell'origine */
    s += '<circle r="27" fill="rgba(30,18,46,.55)"/><circle r="24" fill="url(#' + id + 'g)" stroke="rgba(255,255,255,.8)" stroke-width="1.4"/>';
    if (o.glyph) s += '<path d="' + esc(o.glyph) + '" transform="translate(-17 -17) scale(.85)" fill="none" stroke="#2a1838" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>';
    else if (o.originGlyph) s += '<g transform="translate(-13.2 -13.2) scale(1.1)" fill="none" stroke="#2a1838" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" opacity=".85">' + o.originGlyph + "</g>";
    s += '<g class="br-tw" fill="#fff">' + sparkle(-10, -11, 5) + "</g>";
    if (tier === "maggiore") s += '<g transform="rotate(-18)"><path d="M70 0A70 19 0 0 1 -70 0" fill="none" stroke="url(#' + id + 'm)" stroke-width="3"/></g>';
    /* il rango: una scintilla per gradino, sotto la spilla */
    var r = Math.max(0, Math.min(5, +o.rank || 0)),
      sp = "";
    for (var i = 0; i < r; i++) {
      var a = ((90 + (i - (r - 1) / 2) * 15) * Math.PI) / 180;
      sp += sparkle(72 * Math.cos(a), 72 * Math.sin(a), 6);
    }
    if (sp) s += '<g class="br-rank" fill="url(#' + id + 'm)" stroke="rgba(40,24,60,.3)" stroke-width=".6">' + sp + "</g>";
    var tl = { minore: "Stella Minore", maggiore: "Stella Maggiore", errante: "Stella Errante" }[tier],
      top = o.astro || o.originName || "",
      sub = [o.originName, o.astro ? tl : "", o.rankName].filter(Boolean).join(" · ");
    return (
      '<figure class="ct-brooch is-' + ok + " is-" + tier + '" style="--gem:' + gem + '" tabindex="0">' +
      '<svg viewBox="-80 -84 160 168" role="img" aria-label="' + esc(top + (sub ? ": " + sub : "")) + '">' + s + "</svg>" +
      "<figcaption><b>" + esc(top) + "</b><small>" + esc(sub) + "</small></figcaption></figure>"
    );
  };
  window.CT_GEMS = GEM;
})();
