"use strict";
const t = (t, a = 1.6) => `<svg viewBox="0 0 24 24" fill="none" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`,
  a = {
    cake: t(
      '<path d="M3 20h18M4 20v-7l16-4v11"/><path d="M4 13c2 1.2 3.5 1.2 5.3 0s3.4-1.2 5.3 0 3.6 1.2 5.4 0"/><path d="M15 9V6.5"/><path d="M15 4.2c.6.6.6 1.4 0 2-.6-.6-.6-1.4 0-2z"/>',
      1.5,
    ),
    cup: t(
      '<path d="M4 10h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3c-.8 1 .8 2 0 3.2M12 3c-.8 1 .8 2 0 3.2"/><path d="M3 22h15"/>',
      1.5,
    ),
    iced: t(
      '<path d="M6 7h12l-1.6 13.2a2 2 0 0 1-2 1.8H9.6a2 2 0 0 1-2-1.8z"/><path d="M14 7l2-5h2"/><rect x="9" y="11" width="3" height="3" rx=".6"/><rect x="12.5" y="14" width="2.6" height="2.6" rx=".6"/>',
      1.5,
    ),
    hookah: t(
      '<path d="M9 2.5h4l-.6 2.5h-2.8z"/><path d="M8 5.5h6"/><path d="M11 6v6"/><path d="M8.5 9h5"/><path d="M11 12c-3.6 0-5.5 2.6-5.5 5.2A4.8 4.8 0 0 0 11 22a4.8 4.8 0 0 0 5.5-4.8C16.5 14.6 14.6 12 11 12z"/><path d="M15 13.5c3 0 5 1.5 5 4.5v2"/>',
      1.5,
    ),
    plate: t('<circle cx="12" cy="13" r="7"/><circle cx="12" cy="13" r="3.5"/><path d="M3 4v5a2 2 0 0 0 2 2V20M3 4v4M5 4v4M21 4c-1.5 1-2 3-2 5h2v11"/>', 1.5),
    bottle: t('<path d="M10 2h4v4l1.5 2.5V20a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V8.5L10 6z"/><path d="M8.5 12h7"/>', 1.5),
    star: t('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', 1.5),
    ice: t('<path d="M7 11a5 5 0 0 1 10 0"/><path d="M6 11h12l-6 11z"/>', 1.5),
    shake: t(
      '<path d="M7 9h10l-1.5 11.5a1.8 1.8 0 0 1-1.8 1.5h-3.4a1.8 1.8 0 0 1-1.8-1.5z"/><path d="M6 9a6 4 0 0 1 12 0"/><path d="M13 5l1.5-3h2.5"/><circle cx="12" cy="4.5" r="1"/>',
      1.5,
    ),
    cocktail: t('<path d="M4 4h16l-8 9z"/><path d="M12 13v8M8 21h8"/><path d="M7 7.5h10"/><circle cx="17.5" cy="4" r="2"/>', 1.5),
    juice: t(
      '<path d="M6 8h12l-1.4 12.3A2 2 0 0 1 14.6 22H9.4a2 2 0 0 1-2-1.7z"/><path d="M6.7 13h10.6"/><circle cx="16" cy="5" r="3"/><path d="M16 2v6M13 5h6"/>',
      1.5,
    ),
    can: t('<path d="M7 5h10v15a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M8 5l1-2h6l1 2"/><path d="M7 9h10M7 17h10"/>', 1.5),
    clock: t('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 1.5),
  },
  e = {
    back: t('<path d="M9 6l6 6-6 6"/>', 2),
    menu: t('<path d="M4 5h11a3 3 0 0 1 3 3v12H7a3 3 0 0 1-3-3z"/><path d="M8 9h6M8 13h6M8 17h3"/>'),
    report: t('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    backup: t('<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>'),
    settings: t(
      '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    ),
    plus: t('<path d="M12 5v14M5 12h14"/>', 2),
    edit: t('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>'),
    trash: t('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    send: t('<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>'),
    bill: t('<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>'),
    print: t('<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>'),
    x: t('<path d="M6 6l12 12M18 6L6 18"/>', 2),
    up: t('<path d="M6 15l6-6 6 6"/>', 2),
    down: t('<path d="M6 9l6 6 6-6"/>', 2),
    lock: t('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
    cart: t('<path d="M5 4h14l-1.5 9H6.5z"/><path d="M6.5 13L5 4H3"/><circle cx="9" cy="19" r="1.5"/><circle cx="16" cy="19" r="1.5"/>'),
    discount: t('<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>'),
    ban: t('<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>'),
    check: t('<path d="M5 12l5 5L20 7"/>', 2),
    share: t('<path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>'),
    upload: t('<path d="M12 21V9M7 14l5-5 5 5"/><path d="M4 7V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"/>'),
    reset: t('<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>'),
    close: t('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 12l2 2 4-4"/>'),
  },
  s = (t) => document.querySelector(t),
  n = (t) => String(t ?? "").replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]),
  i = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
  l = (t) => Math.round(100 * (+t || 0)) / 100,
  d = (t) => l(t).toLocaleString("en-US", { maximumFractionDigits: 2 }),
  o = (t) => `<span class="num">${d(t)}</span> ${n(P.settings.currency)}`,
  r = "ar-SY-u-nu-latn",
  c = (t) => {
    try {
      return new Date(t).toLocaleTimeString(r, { hour: "numeric", minute: "2-digit" });
    } catch {
      return new Date(t).toTimeString().slice(0, 5);
    }
  },
  p = (t) => {
    try {
      return new Date(t).toLocaleDateString(r, { weekday: "long", day: "numeric", month: "numeric", year: "numeric" });
    } catch {
      return new Date(t).toDateString();
    }
  },
  u = (t) => {
    const a = new Date(t);
    return `${a.getDate()}/${a.getMonth() + 1}/${a.getFullYear()}`;
  },
  b = (t) => `${u(t)} - ${c(t)}`,
  v = (t = new Date()) => {
    const a = (t) => String(t).padStart(2, "0");
    return `${t.getFullYear()}${a(t.getMonth() + 1)}${a(t.getDate())}-${a(t.getHours())}${a(t.getMinutes())}${a(t.getSeconds())}`;
  },
  h = (t) => {
    const a = new Date(t);
    return `${a.getFullYear()}-${String(a.getMonth() + 1).padStart(2, "0")}`;
  },
  m = ["كانون الثاني", "شباط", "آذار", "نيسان", "أيار", "حزيران", "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول"],
  $ = (t) => {
    const [a, e] = t.split("-");
    return `${m[+e - 1]} ${a}`;
  };
function g(t) {
  let a = 3735928559,
    e = 1103547991;
  for (let s, n = 0; n < t.length; n++) ((s = t.charCodeAt(n)), (a = Math.imul(a ^ s, 2654435761)), (e = Math.imul(e ^ s, 1597334677)));
  return (
    (a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(e ^ (e >>> 13), 3266489909)),
    (e = Math.imul(e ^ (e >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)),
    (4294967296 * (2097151 & e) + (a >>> 0)).toString(36)
  );
}
const y = (t) => g("jouri::" + t);
let f;
function x(t) {
  const a = s("#toast");
  ((a.textContent = t), a.classList.add("show"), clearTimeout(f), (f = setTimeout(() => a.classList.remove("show"), 2200)));
}
const w = window.Capacitor,
  k = !!(w && w.isNativePlatform && w.isNativePlatform()),
  M = k ? w.Plugins : {},
  A = {
    async write(t, a, e = "DATA") {
      if (k) return M.Filesystem.writeFile({ path: t, data: a, directory: e, encoding: "utf8", recursive: !0 });
      localStorage.setItem("fs:" + e + ":" + t, a);
    },
    async read(t, a = "DATA") {
      if (k) return (await M.Filesystem.readFile({ path: t, directory: a, encoding: "utf8" })).data;
      const e = localStorage.getItem("fs:" + a + ":" + t);
      if (null == e) throw new Error("nofile");
      return e;
    },
    async list(t, a = "DATA") {
      if (k)
        try {
          return (await M.Filesystem.readdir({ path: t, directory: a })).files.map((t) => ("string" == typeof t ? { name: t } : t));
        } catch {
          return [];
        }
      const e = "fs:" + a + ":" + t + "/";
      return Object.keys(localStorage)
        .filter((t) => t.startsWith(e))
        .map((t) => ({ name: t.slice(e.length), size: localStorage.getItem(t).length }));
    },
    async del(t, a = "DATA") {
      if (k)
        try {
          await M.Filesystem.deleteFile({ path: t, directory: a });
        } catch {}
      else localStorage.removeItem("fs:" + a + ":" + t);
    },
    uri: async (t, a) => (await M.Filesystem.getUri({ path: t, directory: a })).uri,
  };
function S() {
  const t = {
      "المشروبات الساخنة": ["hot", "Hot Drinks", "cup"],
      "المشروبات الباردة": ["cold", "Cold Drinks", "iced"],
      الحلويات: ["desserts", "Desserts", "cake"],
      الأراكيل: ["shisha", "Shisha", "hookah"],
    },
    a = [],
    e = [];
  ([
    {
      cat: "المشروبات الساخنة",
      items: [
        { ar: "قهوة تركية", en: "Turkish Coffee", p: "195", opts: [] },
        {
          ar: "إسبريسو",
          en: "Espresso",
          p: "",
          opts: [
            { ar: "إسبريسو – عادي", p: "195" },
            { ar: "إسبريسو – دبل", p: "240" },
            { ar: "إسبريسو – ريستريتو", p: "195" },
            { ar: "إسبريسو – لونغو", p: "195" },
          ],
        },
        { ar: "كورتادو", en: "Cortado", p: "290", opts: [] },
        { ar: "أمريكانو", en: "Americano", p: "260", opts: [] },
        { ar: "كابتشينو", en: "Cappuccino", p: "300", opts: [] },
        { ar: "فلات وايت", en: "Flat White", p: "320", opts: [] },
        { ar: "كافيه لاتيه", en: "Caffè Latte", p: "320", opts: [] },
        { ar: "كراميل لاتيه", en: "Caramel Latte", p: "280", opts: [] },
        { ar: "موكا لاتيه", en: "Mocha Latte", p: "280", opts: [] },
        {
          ar: "نسكافيه",
          en: "Nescafé",
          p: "",
          opts: [
            { ar: "نسكافيه – بلاك", p: "235" },
            { ar: "نسكافيه – غولد", p: "300" },
            { ar: "نسكافيه – 3 في 1", p: "240" },
            { ar: "نسكافيه – 2 في 1", p: "240" },
          ],
        },
        { ar: "هوت جوري", en: "Hot Jouri", p: "370", opts: [] },
        { ar: "هوت شوكليت", en: "Hot Chocolate", p: "340", opts: [] },
        { ar: "سحلب", en: "Sahlab", p: "295", opts: [] },
        {
          ar: "شاي",
          en: "Tea",
          p: "",
          opts: [
            { ar: "شاي – عادي", p: "195" },
            { ar: "شاي – نكهات", p: "220" },
          ],
        },
        { ar: "زهورات", en: "Herbal Tea", p: "195", opts: [] },
      ],
    },
    {
      cat: "المشروبات الباردة",
      items: [
        { ar: "آيس لاتيه", en: "Iced Latte", p: "360", opts: [] },
        { ar: "آيس لاتيه كراميل", en: "Iced Caramel Latte", p: "340", opts: [] },
        { ar: "آيس لاتيه موكا", en: "Iced Mocha Latte", p: "340", opts: [] },
        { ar: "سبانش آيس لاتيه", en: "Iced Spanish Latte", p: "340", opts: [] },
        { ar: "آيس أمريكانو", en: "Iced Americano", p: "310", opts: [] },
        { ar: "فرابيه موكا", en: "Mocha Frappé", p: "340", opts: [] },
        { ar: "فرابيه فانيلا", en: "Vanilla Frappé", p: "360", opts: [] },
        { ar: "جوري شيك", en: "Jouri Shake", p: "390", opts: [] },
        {
          ar: "ميلك شيك",
          en: "Milkshake",
          p: "",
          opts: [
            { ar: "ميلك شيك – شوكولا", p: "350" },
            { ar: "ميلك شيك – كوكيز", p: "380" },
            { ar: "ميلك شيك – سنيكرز", p: "360" },
            { ar: "ميلك شيك – فراولة", p: "350" },
            { ar: "ميلك شيك – أوريو", p: "360" },
            { ar: "ميلك شيك – كندر", p: "380" },
            { ar: "ميلك شيك – كراميل", p: "380" },
            { ar: "ميلك شيك – فانيلا", p: "350" },
            { ar: "ميلك شيك – فروت ميكس", p: "380" },
            { ar: "ميلك شيك – سن رايز", p: "380" },
          ],
        },
        {
          ar: "موهيتو",
          en: "Mojito",
          p: "",
          opts: [
            { ar: "موهيتو – فراولة", p: "340" },
            { ar: "موهيتو – أناناس", p: "340" },
            { ar: "موهيتو – بلاك بيري", p: "340" },
            { ar: "موهيتو – رمان", p: "340" },
            { ar: "موهيتو – بلوبيري", p: "340" },
            { ar: "موهيتو – بلو كوراساو", p: "340" },
            { ar: "موهيتو – منغا", p: "340" },
            { ar: "موهيتو – ليمون", p: "340" },
            { ar: "موهيتو – دراق", p: "340" },
            { ar: "موهيتو – رينبو بارادايس", p: "360" },
          ],
        },
        { ar: "حليب وموز", en: "Banana Milk", p: "360", opts: [] },
        { ar: "فواكه", en: "Fruit Cocktail", p: "360", opts: [] },
        { ar: "فرولاتو", en: "Frolato", p: "390", opts: [] },
        { ar: "فلامنكو", en: "Flamenco", p: "360", opts: [] },
        { ar: "أفوكادو", en: "Avocado", p: "440", opts: [] },
        {
          ar: "عصير طبيعي",
          en: "Fresh Juice",
          p: "",
          opts: [
            { ar: "عصير طبيعي – فراولة", p: "310" },
            { ar: "عصير طبيعي – أناناس", p: "310" },
            { ar: "عصير طبيعي – رمان", p: "330" },
            { ar: "عصير طبيعي – برتقال", p: "310" },
            { ar: "عصير طبيعي – منغا", p: "310" },
            { ar: "عصير طبيعي – كيوي", p: "310" },
            { ar: "عصير طبيعي – بولو", p: "310" },
            { ar: "عصير طبيعي – ليمون", p: "320" },
          ],
        },
        {
          ar: "آيس تي",
          en: "Iced Tea",
          p: "",
          opts: [
            { ar: "آيس تي – دراق", p: "310" },
            { ar: "آيس تي – أناناس", p: "310" },
            { ar: "آيس تي – منغا", p: "310" },
            { ar: "آيس تي – فراولة", p: "310" },
          ],
        },
        { ar: "سفن أب", en: "7Up", p: "280", opts: [] },
        {
          ar: "ميرندا",
          en: "Mirinda",
          p: "",
          opts: [
            { ar: "ميرندا – برتقال", p: "280" },
            { ar: "ميرندا – تفاح", p: "280" },
          ],
        },
        { ar: "بيبسي", en: "Pepsi", p: "280", opts: [] },
        { ar: "آيس تي", en: "Ice Tea", p: "280", opts: [] },
        { ar: "باربيكان", en: "Barbican", p: "360", opts: [] },
        { ar: "ريد بول", en: "Red Bull", p: "360", opts: [] },
      ],
    },
    {
      cat: "الحلويات",
      items: [
        {
          ar: "كريب",
          en: "Crêpe",
          p: "",
          opts: [
            { ar: "كريب – شوكولا", p: "410" },
            { ar: "كريب – وايت", p: "410" },
            { ar: "كريب – فواكه", p: "450" },
            { ar: "كريب – سوشي", p: "420" },
            { ar: "كريب – لوتس", p: "420" },
            { ar: "كريب – بستاشيو", p: "420" },
            { ar: "كريب – أوريو", p: "420" },
          ],
        },
        {
          ar: "وافل",
          en: "Waffle",
          p: "",
          opts: [
            { ar: "وافل – فواكه", p: "430" },
            { ar: "وافل – شوكولا", p: "410" },
            { ar: "وافل – لوتس", p: "410" },
          ],
        },
        {
          ar: "بان كيك",
          en: "Pancake",
          p: "",
          opts: [
            { ar: "بان كيك – شوكولا", p: "400" },
            { ar: "بان كيك – فواكه", p: "430" },
            { ar: "بان كيك – هاني", p: "430" },
            { ar: "بان كيك – لوتس", p: "420" },
            { ar: "بان كيك – ميكس", p: "470" },
          ],
        },
        {
          ar: "تشيز كيك",
          en: "Cheesecake",
          p: "",
          opts: [
            { ar: "تشيز كيك – فراولة", p: "410" },
            { ar: "تشيز كيك – شوكولا", p: "410" },
            { ar: "تشيز كيك – لوتس", p: "410" },
            { ar: "تشيز كيك – توت", p: "410" },
          ],
        },
        { ar: "فوندان", en: "Fondant", p: "410", opts: [] },
        { ar: "براونيز", en: "Brownies", p: "410", opts: [] },
        { ar: "كاتو كلاس", en: "Gâteau Glacé", p: "410", opts: [] },
        { ar: "بوظة مشكّلة", en: "Mixed Ice Cream", p: "380", opts: [] },
        { ar: "سلطة جوري", en: "Jouri Fruit Salad", p: "420", opts: [] },
        { ar: "سلطة فواكه", en: "Fruit Salad", p: "390", opts: [] },
        { ar: "سلطة غلاكسي", en: "Galaxy Salad", p: "410", opts: [] },
        { ar: "سلطة سنيكرز", en: "Snickers Salad", p: "410", opts: [] },
        { ar: "سلطة كندر", en: "Kinder Salad", p: "410", opts: [] },
        { ar: "سلطة أوريو", en: "Oreo Salad", p: "410", opts: [] },
      ],
    },
    {
      cat: "الأراكيل",
      items: [
        { ar: "تفاحتين مصري", en: "Egyptian Double Apple", p: "370", opts: [] },
        { ar: "فاخر", en: "Fakher", p: "310", opts: [] },
        { ar: "لوف", en: "Love", p: "250", opts: [] },
        { ar: "بولو", en: "Polo", p: "250", opts: [] },
        { ar: "مسكة ونعنع", en: "Mastic & Mint", p: "250", opts: [] },
        { ar: "مسكة", en: "Mastic", p: "250", opts: [] },
      ],
    },
  ].forEach((s) => {
    const n = t[s.cat] || [s.cat, "", "star"];
    (a.push({ id: n[0], ar: s.cat, en: n[1], icon: n[2] }),
      s.items.forEach((t) => {
        const a = t.ar.indexOf("جوري") >= 0;
        t.opts && t.opts.length
          ? t.opts.forEach((s) => e.push({ id: i(), catId: n[0], ar: s.ar, en: t.en || "", price: +s.p || 0, feat: a, active: !0 }))
          : e.push({ id: i(), catId: n[0], ar: t.ar, en: t.en || "", price: +t.p || 0, feat: a, active: !0 });
      }));
  }),
    a.push({ id: "services", ar: "خدمات", en: "Services", icon: "clock" }));
  return (
    [
      ["مياه", "Water", 90],
      ["مياه معدنية", "Mineral Water", 120],
      ["ساعة طلابية", "Study Hour", 50],
      ["مشاهدة مباراة - عادي", "Match - Standard", 100],
      ["مشاهدة مباراة - ذهبي", "Match - Gold", 150],
      ["مشاهدة مباراة - VIP", "Match - VIP", 200],
    ].forEach(([t, a, s]) => e.push({ id: i(), catId: "services", ar: t, en: a, price: s, feat: !1, active: !0 })),
    { categories: a, items: e }
  );
}
function T() {
  return { id: i(), openedAt: Date.now(), bills: [], cancels: [], expenses: [] };
}
function j() {
  return {
    app: "jouri",
    v: 1,
    rev: 0,
    savedAt: 0,
    settings: {
      tables: 25,
      name: "جوري كافيه",
      tagline: "قهوة · حلويات · أراكيل",
      currency: "ل.س",
      footer: "نتمنى لكم وقتاً ممتعاً",
      printPreview: !1,
      printerIp: "192.168.0.80",
      printerPort: 9100,
      printEnabled: !0,
      taxEnabled: !0,
      taxConsume: 5,
      taxAdmin: 0.5,
      taxNo: "0000",
      approvalNo: "0000",
      cashier: "kash1",
    },
    pass: y("198198"),
    appPass: "",
    extraTables: [],
    ...S(),
    tables: {},
    day: T(),
    days: [],
    counters: { bill: 0, ticket: 0 },
    trialLimit: 20,
    trialUsed: 0,
    shiftOpen: !0,
  };
}
const I = "JRx9#Qv2$Jouri-Cafe-POS-7k!pZ-2026-Mohamad";
let C = "";
async function z() {
  try {
    if (k && M.Device) {
      const t = await M.Device.getId(),
        a = t.identifier || t.uuid;
      if (a)
        return (
          "D" +
          String(a)
            .replace(/[^A-Za-z0-9]/g, "")
            .slice(0, 20)
        );
    }
  } catch {}
  try {
    const t = (await A.read("device-id.txt")).trim();
    if (t) return t;
  } catch {}
  const t = "R" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  try {
    await A.write("device-id.txt", t);
  } catch {}
  return t;
}
function L(t) {
  let a = (g(I + "|" + t) + g(t + "|" + I)).toUpperCase().replace(/[^A-Z0-9]/g, "");
  return ((a = (a + "JOURI000").slice(0, 9)), a.slice(0, 3) + "-" + a.slice(3, 6) + "-" + a.slice(6, 9));
}
function _() {
  return !(!P.license || !C || P.license.key !== L(C));
}
const D = () => (P.trialLimit || 0) > 0 && !_(),
  E = () => Math.max(0, (P.trialLimit || 0) - (P.trialUsed || 0));
function O(t) {
  return t && "jouri" === t.app && Array.isArray(t.categories) && Array.isArray(t.items) && t.day && Array.isArray(t.days) && t.settings;
}
let P = null,
  B = 0,
  q = null,
  N = -1;
async function V() {
  const t = [];
  for (const a of ["jouri-data-a.json", "jouri-data-b.json"])
    try {
      const e = JSON.parse(await A.read(a));
      O(e) && t.push(e);
    } catch {}
  try {
    const a = JSON.parse(localStorage.getItem("jouri-state"));
    O(a) && t.push(a);
  } catch {}
  (t.sort((t, a) => (a.savedAt || 0) - (t.savedAt || 0)),
    (P = t[0] || j()),
    (P.counters ||= { bill: 0, ticket: 0 }),
    (P.tables ||= {}),
    void 0 === P.trialLimit && (P.trialLimit = 20),
    void 0 === P.trialUsed && (P.trialUsed = 0),
    void 0 === P.shiftOpen && (P.shiftOpen = !0),
    Array.isArray(P.extraTables) || (P.extraTables = []),
    void 0 === P.settings.taxConsume && Object.assign(P.settings, { taxEnabled: !0, taxConsume: 5, taxAdmin: 0.5, taxNo: "0000", approvalNo: "0000" }),
    void 0 === P.settings.cashier && (P.settings.cashier = "kash1"),
    void 0 === P.settings.printerIp && Object.assign(P.settings, { printerIp: "192.168.0.80", printerPort: 9100, printEnabled: !0, printPreview: !1 }),
    at(),
    (N = P.rev));
}
function H() {
  (P.rev++, clearTimeout(q), (q = setTimeout(U, 250)));
}
async function U() {
  (clearTimeout(q), (q = null), (P.savedAt = Date.now()));
  const t = JSON.stringify(P);
  try {
    localStorage.setItem("jouri-state", t);
  } catch {}
  try {
    ((B = 1 - B), await A.write(B ? "jouri-data-b.json" : "jouri-data-a.json", t));
  } catch (t) {
    if ((console.error(t), !k)) return;
    x("⚠ تعذر الحفظ على الذاكرة");
  }
}
function F(t) {
  return JSON.stringify({ app: "jouri", kind: "backup", reason: t, exportedAt: Date.now(), data: P });
}
async function R(t = "auto", a = !1) {
  if (a || P.rev !== N)
    try {
      const a = `jouri-${t}-${v()}.json`,
        e = F(t);
      (await A.write("backups/" + a, e), (N = P.rev));
      const s = (await A.list("backups"))
          .map((t) => t.name)
          .filter((t) => t.endsWith(".json"))
          .sort(),
        n = s.filter((t) => t.startsWith("jouri-auto-"));
      for (const t of n.slice(0, Math.max(0, n.length - 30))) await A.del("backups/" + t);
      const i = s.filter((t) => !t.startsWith("jouri-auto-"));
      for (const t of i.slice(0, Math.max(0, i.length - 30))) await A.del("backups/" + t);
      if (k)
        try {
          await A.write("JouriBackups/jouri-latest.json", e, "DOCUMENTS");
        } catch {}
    } catch (t) {
      console.error("backup failed", t);
    }
}
const G = (t) => P.tables[t],
  J = (t) => t.price * (t.sent + t.pending);
function W(t) {
  let a = 0,
    e = 0,
    s = 0,
    n = 0;
  (t?.lines || []).forEach((t) => {
    ((a += t.price * t.sent), (e += t.price * t.pending), (s += t.pending), (n += t.sent + t.pending));
  });
  const i = Math.min(t?.discount || 0, a);
  return { sent: a, pend: e, pendCount: s, count: n, discount: i, total: l(a - i), all: l(a + e - i) };
}
function X(t) {
  const a = G(t);
  a && ((a.lines = a.lines.filter((t) => t.sent + t.pending > 0)), a.lines.length || delete P.tables[t]);
}
function Q(t, a) {
  const e = l(Math.max(0, t - (a || 0))),
    s = null != P.settings.taxConsume ? +P.settings.taxConsume : 5,
    n = null != P.settings.taxAdmin ? +P.settings.taxAdmin : 0.5,
    i = !1 !== P.settings.taxEnabled,
    d = i ? Math.ceil((e * s) / 100) : 0,
    o = i ? Math.ceil((e * n) / 100) : 0;
  return { taxable: e, tax1: d, tax2: o, r1: s, r2: n, final: l(e + d + o) };
}
function Y(t) {
  return P.items.find((a) => a.id === t);
}
function K(t) {
  return P.categories.find((a) => a.id === t);
}
function Z(t) {
  return !!t && ("services" === t.id || "shisha" === t.id || /أراكيل|اراكيل|خدمات/.test(t.ar || ""));
}
function tt(t) {
  const a = K(t);
  return !!a && (a.noBar || Z(a));
}
function at() {
  if (
    P &&
    Array.isArray(P.categories) &&
    (P.categories.forEach((t) => {
      Z(t) && (t.noBar = !0);
    }),
    !P.migOrder2)
  ) {
    const t = P.categories.filter((t) => "services" === t.id || /خدمات/.test(t.ar || "")),
      a = P.categories.filter((a) => ("shisha" === a.id || /أراكيل|اراكيل/.test(a.ar || "")) && !t.includes(a)),
      e = P.categories.filter((e) => !t.includes(e) && !a.includes(e));
    ((P.categories = [...t, ...a, ...e]), (P.migOrder2 = !0));
  }
}
function et(t) {
  const a = { total: 0, sub: 0, discount: 0, tax: 0, bills: 0, items: {}, cancelQty: 0, cancelVal: 0, voided: 0, voidedVal: 0, byCat: {} };
  return (
    t.bills.forEach((t) => {
      if (t.voided) return (a.voided++, void (a.voidedVal += t.total));
      (a.bills++,
        (a.total += t.total),
        (a.sub += t.sub),
        (a.discount += t.discount),
        (a.tax += (t.tax1 || 0) + (t.tax2 || 0)),
        t.lines.forEach(([t, e, s, n]) => {
          const i = t + "|" + e,
            l = (a.items[i] ||= { ar: t, price: e, qty: 0, amount: 0, catId: n });
          ((l.qty += s), (l.amount += e * s));
        }));
    }),
    (a.voidedVal = l(a.voidedVal)),
    (t.cancels || []).forEach((t) => {
      ((a.cancelQty += t.qty), (a.cancelVal += t.qty * t.price));
    }),
    (a.expenses = l((t.expenses || []).reduce((t, a) => t + (+a.amount || 0), 0))),
    (a.total = l(a.total)),
    (a.sub = l(a.sub)),
    (a.discount = l(a.discount)),
    (a.tax = l(a.tax)),
    (a.drawer = l(a.total - a.expenses)),
    (a.itemList = Object.values(a.items).sort((t, a) => (t.ar || "").localeCompare(a.ar || "", "ar"))),
    a
  );
}
/* ===== كشف مادة: مبيع صنف واحد من تاريخ لتاريخ ===== */
const DAY_CUTOFF_H = 5; // يلي بينباع بعد نص الليل ولحد الساعة 5 بينحسب على اليوم يلي قبله
const dayKey = (ts) => {
  const x = new Date(ts);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
};
const bizDay = (ts) => {
  const x = new Date(ts);
  if (x.getHours() < DAY_CUTOFF_H) x.setDate(x.getDate() - 1);
  return dayKey(x);
};
const keyLabel = (k) => k.split("-").map(Number).reverse().join("/");
const normAr = (t) =>
  String(t || "")
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
const GROUP_SEP = " – ";
const groupOf = (name) => (String(name).includes(GROUP_SEP) ? String(name).split(GROUP_SEP)[0].trim() : "");
function stmtDefaults() {
  const today = bizDay(Date.now());
  return { item: "", group: false, from: today.slice(0, 8) + "01", to: today };
}
/* أسماء كل المواد: من المنيو الحالي ومن الفواتير القديمة (مواد انحذفت أو تغيّر اسمها) */
function stmtNames() {
  const now = new Set(P.items.map((x) => x.ar)),
    all = new Set(now);
  [...P.days, P.day].forEach((dy) => dy.bills.forEach((bl) => bl.lines.forEach((ln) => all.add(ln[0]))));
  const groups = {};
  all.forEach((nm) => {
    const g = groupOf(nm);
    g && (groups[g] = (groups[g] || 0) + 1);
  });
  const list = [...all].map((nm) => ({ name: nm, group: false, old: !now.has(nm) }));
  Object.keys(groups).forEach((g) => groups[g] > 1 && list.push({ name: g, group: true, count: groups[g] }));
  return list.sort((x, y) => x.name.localeCompare(y.name, "ar") || (y.group ? 1 : 0) - (x.group ? 1 : 0));
}
/* نفس قواعد كشف الوردية: الفاتورة الملغاة ما بتنحسب، والمبلغ = السعر وقت البيع × الكمية (قبل خصم الفاتورة والضرايب) */
function itemStmt(q) {
  const out = { ...q, qty: 0, amount: 0, disc: 0, bills: 0, voidQty: 0, prices: {}, kinds: {}, days: {} };
  [...P.days, P.day].forEach((dy) =>
    dy.bills.forEach((bl) => {
      const key = bizDay(bl.closedAt || bl.openedAt || dy.openedAt);
      if (key < q.from || key > q.to) return;
      let hit = false;
      bl.lines.forEach(([nm, price, qty]) => {
        if (q.group ? groupOf(nm) !== q.item : nm !== q.item) return;
        if (bl.voided) return void (out.voidQty += qty);
        const amt = price * qty,
          pr = (out.prices[price] ||= { price, qty: 0, amount: 0 }),
          kd = (out.kinds[nm] ||= { name: nm, qty: 0, amount: 0 }),
          dd = (out.days[key] ||= { key, qty: 0, amount: 0 });
        [out, pr, kd, dd].forEach((o) => ((o.qty += qty), (o.amount += amt)));
        bl.discount && bl.sub && (out.disc += (amt / bl.sub) * bl.discount);
        hit = true;
      });
      hit && out.bills++;
    }),
  );
  out.amount = l(out.amount);
  out.disc = l(out.disc);
  out.net = l(out.amount - out.disc);
  out.title = q.group ? `كل أنواع ${q.item}` : q.item;
  out.priceList = Object.values(out.prices).sort((x, y) => y.price - x.price);
  out.kindList = Object.values(out.kinds).sort((x, y) => y.qty - x.qty);
  const daysList = Object.values(out.days).sort((x, y) => (x.key < y.key ? -1 : 1));
  out.byMonth = daysList.length > 62;
  if (out.byMonth) {
    const mm = {};
    daysList.forEach((x) => {
      const o = (mm[x.key.slice(0, 7)] ||= { key: x.key.slice(0, 7), qty: 0, amount: 0 });
      ((o.qty += x.qty), (o.amount += x.amount));
    });
    out.rows = Object.values(mm).map((x) => ({ ...x, label: $(x.key) }));
  } else out.rows = daysList.map((x) => ({ ...x, label: keyLabel(x.key) }));
  return out;
}
function stmtTable(head, rows) {
  return `<table class="t"><tr><th>${head}</th><th>الكمية</th><th style="text-align:left">المبلغ</th></tr>${rows
    .map(([lb, qty, amt]) => `<tr><td>${n(lb)}</td><td class="num">${d(qty)}</td><td class="n">${d(amt)}</td></tr>`)
    .join("")}</table>`;
}
function stmtBody() {
  const q = (ht.stmt ||= stmtDefaults()),
    cur = n(P.settings.currency),
    head = `<div class="card"><h3>كشف مادة</h3>
      <div class="field"><label>المادة</label><button class="btn" style="width:100%" data-a="stmtPick">${q.item ? n(q.group ? `كل أنواع ${q.item}` : q.item) : "اختار المادة"}</button></div>
      <div style="display:flex;gap:8px"><div class="field" style="flex:1;min-width:0"><label>من تاريخ</label><input type="date" id="st_from" value="${q.from}"></div>
      <div class="field" style="flex:1;min-width:0"><label>إلى تاريخ</label><input type="date" id="st_to" value="${q.to}"></div></div>
      <div class="note-chips">${[
        ["today", "اليوم"],
        ["week", "آخر 7 أيام"],
        ["month", "هالشهر"],
        ["prev", "الشهر الماضي"],
      ]
        .map(([k, lb]) => `<button class="note-chip" data-a="stmtRange" data-r="${k}">${lb}</button>`)
        .join("")}</div></div>`;
  if (!q.item) return head + '<div class="empty">اختار المادة لتشوف شقد بعت منها وبشقد</div>';
  if (q.from > q.to) return head + '<div class="empty">تاريخ البداية بعد تاريخ النهاية</div>';
  const r = itemStmt(q);
  return `${head}
    <div class="stats"><div class="stat big"><small>المبلغ</small><b>${d(r.amount)}</b> <small style="display:inline">${cur}</small></div>
      <div class="stat"><small>الكمية المباعة</small><b>${d(r.qty)}</b></div><div class="stat"><small>عدد الفواتير</small><b>${r.bills}</b></div>
      ${r.disc ? `<div class="stat"><small>حصتها من الخصومات</small><b>${d(r.disc)}</b></div><div class="stat"><small>الصافي بعد الخصم</small><b>${d(r.net)}</b></div>` : ""}</div>
    ${
      r.qty
        ? `<div class="btn-row" style="margin-bottom:10px"><button class="btn" data-a="stmtPrint">${e.print}طباعة الكشف</button><button class="btn" data-a="stmtShare">${e.send}مشاركة الكشف</button></div>
    ${
      r.group
        ? `<div class="card"><h3>حسب النوع</h3>${stmtTable(
            "النوع",
            r.kindList.map((x) => [x.name, x.qty, x.amount]),
          )}</div>`
        : ""
    }
    ${
      !r.group && r.priceList.length > 1
        ? `<div class="card"><h3>حسب السعر</h3><p>سعرها تغيّر بهالفترة</p>${stmtTable(
            "السعر",
            r.priceList.map((x) => [d(x.price), x.qty, x.amount]),
          )}</div>`
        : ""
    }
    <div class="card"><h3>${r.byMonth ? "حسب الشهر" : "حسب اليوم"}</h3>${stmtTable(
      r.byMonth ? "الشهر" : "اليوم",
      r.rows.map((x) => [x.label, x.qty, x.amount]),
    )}</div>`
        : '<div class="empty">ما انباع منها شي بهالفترة</div>'
    }
    <p class="hint">المبلغ حسب السعر وقت البيع، قبل خصم الفاتورة والضرايب، متل كشف الوردية.${r.voidQty ? `<br>فواتير ملغاة ما انحسبت: ${d(r.voidQty)}` : ""}<br>البيع بعد نص الليل لحد الساعة ${DAY_CUTOFF_H} بينحسب على اليوم يلي قبله.</p>`;
}
function stmtListHtml(term) {
  const t0 = normAr(term),
    list = stmtNames().filter((x) => !t0 || normAr(x.name).includes(t0));
  return list.length
    ? list
        .map(
          (x) =>
            `<button class="list-row" data-a="stmtSet" data-v="${n(x.name)}" data-g="${x.group ? 1 : ""}"><div class="grow">${x.group ? `<b>كل أنواع ${n(x.name)}</b><br><small>${x.count} أنواع مجموعة سوا</small>` : n(x.name)}${x.old ? "<br><small>من الفواتير القديمة، مو بالمنيو هلق</small>" : ""}</div></button>`,
        )
        .join("")
    : '<div class="empty">ما في نتائج</div>';
}
/* الرقم الضريبي: الأصفار الافتراضية ما بتنطبع */
const taxVal = (v) => (/^[0\-\s]*$/.test(String(v || "")) ? "" : String(v).trim());
/* QR بسيط محتواه الرقم الضريبي لحاله (بطلب صاحب المحل)، ومكتوب تحته شو هو. مو رمز تحقق من هيئة الضرائب. */
const taxNoQr = () => (!1 !== P.settings.taxNoQr ? taxVal(P.settings.taxNo) : "");
const TAX_QR_LABEL = "رمز الرقم الضريبي";
/* رمز التحقق الضريبي (منفصل عن يلي فوق): بينطبع حرفياً النص يلي رجع من ربط معتمد مع هيئة الضرائب ومحفوظ على الفاتورة (bill.taxQr).
   البرنامج ما بيولّد رمز من عنده أبداً. */
function qrModules(text) {
  try {
    if (!text || "function" != typeof window.qrcode) return null;
    window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs["UTF-8"];
    const q = window.qrcode(0, "M");
    return (q.addData(text), q.make(), q);
  } catch (err) {
    return (console.error(err), null);
  }
}
const st = 576;
let nt = null;
function it() {
  return nt
    ? Promise.resolve(nt)
    : new Promise((t) => {
        const a = new Image();
        ((a.onload = () => {
          const e = document.createElement("canvas");
          ((e.width = a.width), (e.height = a.height));
          const s = e.getContext("2d");
          (s.drawImage(a, 0, 0), (s.globalCompositeOperation = "source-in"), (s.fillStyle = "#000"), s.fillRect(0, 0, e.width, e.height), (nt = e), t(e));
        }),
          (a.onerror = () => t(null)),
          (a.src = document.querySelector("img[alt]")?.src?.startsWith("data:") ? document.querySelector("img[alt]").src : "logo.png"));
      });
}
function lt(t) {
  const a = P.settings.currency,
    e = [],
    s = () => {
      (e.push({ t: "logo" }), P.settings.tagline && e.push({ t: "c", s: P.settings.tagline, z: 24 }), e.push({ t: "hr" }));
    };
  if ("bar" === t.kind || "cancel" === t.kind) {
    const a = t.ticket;
    (e.push({ t: "c", s: "bar" === t.kind ? "طلب للبار" : "*** إلغاء طلب ***", z: 24, b: 1 }),
      e.push({ t: "c", s: `طاولة ${a.table}`, z: 38, b: 1 }),
      e.push({ t: "c", s: `رقم ${a.no}  ·  ${c(a.at)}`, z: 18 }),
      a.note && e.push({ t: "c", s: a.note, z: 22, b: 1 }),
      e.push({ t: "hr" }),
      a.items.forEach((t) => e.push({ t: "item", s: `${t.qty}  ×  ${t.ar}`, z: 26 })),
      e.push({ t: "hr" }),
      e.push({ t: "c", s: b(a.at), z: 16 }));
  } else if ("bill" === t.kind) {
    const s = t.bill,
      n = s.closedAt || Date.now();
    (e.push({ t: "c", s: P.settings.name || "جوري كافيه", z: 46, b: 1 }),
      e.push({ t: "hr" }),
      e.push({ t: "hdr", rl: "التاريخ", rv: u(n), ll: "الوقت", lv: c(n) }),
      e.push({ t: "hdr", rl: "رقم الفاتورة", rv: String(s.no) }),
      e.push({ t: "hdr", rl: "عدد الأشخاص", rv: String(s.persons || 1), ll: "طاولة رقم", lv: String(s.table) }),
      e.push({ t: "gap" }),
      e.push({ t: "trow", head: 1, cells: ["المجموع", "السعر", "المادة", "الكمية"] }),
      s.lines.forEach(([t, a, s]) => e.push({ t: "trow", cells: [d(a * s), d(a), t, String(s)] })),
      e.push({ t: "gap" }),
      e.push({ t: "r", a: `المجموع  (${s.lineCount || s.lines.length})`, v: d(s.sub) }),
      s.discount && e.push({ t: "r", a: "خصم", v: "- " + d(s.discount) }),
      s.tax1 && e.push({ t: "r", a: "إنفاق استهلاكي", v: d(s.tax1) }),
      s.tax2 && e.push({ t: "r", a: "إدارة محلية", v: d(s.tax2) }),
      e.push({ t: "r", a: "المجموع النهائي", v: `${d(s.total)} ${a}`, z: 38, b: 1 }),
      e.push({ t: "c", s: "Cash", z: 24 }),
      e.push({ t: "hr" }),
      P.settings.footer && e.push({ t: "c", s: P.settings.footer, z: 26 }),
      P.settings.taxName && P.settings.taxName !== P.settings.name && e.push({ t: "c", s: P.settings.taxName, z: 20 }),
      taxVal(P.settings.taxNo) && e.push({ t: "c", s: `الرقم الضريبي: ${taxVal(P.settings.taxNo)}`, z: 26, b: 1 }),
      taxVal(P.settings.approvalNo) && e.push({ t: "c", s: `رقم وتاريخ الموافقة: ${taxVal(P.settings.approvalNo)}`, z: 18 }),
      s.taxQr ? e.push({ t: "qr", s: s.taxQr }) : taxNoQr() && e.push({ t: "qr", s: taxNoQr(), w: 170 }, { t: "c", s: TAX_QR_LABEL, z: 18 }),
      e.push({ t: "c", s: `الكاشير: ${P.settings.cashier || ""}    الكابتن: ______`, z: 18 }));
  } else if ("day" === t.kind) {
    const n = t.day,
      i = et(n);
    (s(),
      e.push({ t: "c", s: "كشف الوردية", z: 34, b: 1 }, { t: "c", s: `${b(n.openedAt)}  ←  ${n.closedAt ? b(n.closedAt) : "الآن"}`, z: 22 }, { t: "hr" }),
      e.push(
        { t: "r", a: "عدد الفواتير", v: String(i.bills) },
        { t: "r", a: "المجموع قبل الخصم", v: d(i.sub) },
        { t: "r", a: "الخصومات", v: d(i.discount) },
        { t: "r", a: "صافي المبيع", v: `${d(i.total)} ${a}`, z: 30, b: 1 },
      ),
      i.tax && e.push({ t: "r", a: "منها ضرايب", v: d(i.tax) }),
      i.expenses && e.push({ t: "r", a: "المصروفات", v: `- ${d(i.expenses)} ${a}` }),
      e.push(
        { t: "r", a: "صافي الصندوق", v: `${d(i.drawer)} ${a}`, z: 34, b: 1 },
        { t: "r", a: "الملغى", v: `${i.cancelQty} (${d(i.cancelVal)})` },
        { t: "hr" },
      ),
      n.expenses &&
        n.expenses.length &&
        (e.push({ t: "c", s: "المصروفات / السحوبات", z: 22, b: 1 }),
        n.expenses.forEach((t) => e.push({ t: "r", a: `${t.note || "سحب"} · ${c(t.at)}`, v: `- ${d(t.amount)}` })),
        e.push({ t: "hr" })),
      i.itemList.forEach((t) => e.push({ t: "r", a: `${t.ar}  × ${t.qty}`, v: d(t.amount) })));
  } else if ("item" === t.kind) {
    const n = t.stmt,
      i = (t) => ({ t: "r", a: `${t.label || t.name}  × ${d(t.qty)}`, v: d(t.amount), z: 24 });
    (e.push({ t: "c", s: P.settings.name || "جوري كافيه", z: 34, b: 1 }, { t: "hr" }),
      e.push(
        { t: "c", s: "كشف مادة", z: 30, b: 1 },
        { t: "c", s: n.title, z: 36, b: 1 },
        { t: "c", s: `من ${keyLabel(n.from)} إلى ${keyLabel(n.to)}`, z: 22 },
        { t: "hr" },
        { t: "r", a: "الكمية المباعة", v: d(n.qty), z: 32, b: 1 },
        { t: "r", a: "المبلغ", v: `${d(n.amount)} ${a}`, z: 32, b: 1 },
        { t: "r", a: "عدد الفواتير", v: String(n.bills) },
      ),
      n.disc && e.push({ t: "r", a: "حصتها من الخصومات", v: "- " + d(n.disc) }, { t: "r", a: "الصافي بعد الخصم", v: d(n.net) }),
      n.group && e.push({ t: "hr" }, ...n.kindList.map(i)),
      !n.group && n.priceList.length > 1 && e.push({ t: "hr" }, ...n.priceList.map((t) => i({ ...t, label: `سعر ${d(t.price)}` }))),
      e.push({ t: "hr" }, ...n.rows.map(i), { t: "hr" }, { t: "c", s: "قبل خصم الفاتورة والضرايب", z: 18 }));
  } else
    "test" === t.kind &&
      (s(), e.push({ t: "c", s: "طباعة تجريبية ✓", z: 40, b: 1 }, { t: "c", s: "الطابعة مربوطة مع برنامج جوري", z: 26 }, { t: "c", s: b(Date.now()), z: 22 }));
  return e;
}
async function dt(t) {
  try {
    await Promise.all(["400 26px Tajawal", "700 26px Tajawal"].map((t) => document.fonts.load(t, "جوري 123")));
  } catch {}
  const a = await it(),
    e = lt(t),
    s = 10,
    n = document.createElement("canvas");
  ((n.width = st), (n.height = Math.max(4e3, 60 * e.length + 1200)));
  const i = n.getContext("2d");
  ((i.fillStyle = "#fff"), i.fillRect(0, 0, st, n.height), (i.fillStyle = "#000"), (i.textBaseline = "alphabetic"));
  const l = (t, a) => `${a ? 700 : 400} ${t}px Tajawal, sans-serif`,
    d = (t, a, e, s) => {
      let n = a;
      for (i.font = l(n, e); i.measureText(t).width > s && n > 16;) (n--, (i.font = l(n, e)));
      return n;
    },
    o = 6,
    r = 120,
    c = 232,
    p = 500,
    u = 570,
    b = (t, a, e) => {
      i.fillRect(t - 1, a, 2, e - a);
    };
  let v = 6;
  for (const t of e)
    if ("logo" === t.t) {
      if (a) {
        const t = 300,
          e = Math.round((a.height * t) / a.width);
        (i.drawImage(a, (st - t) / 2, v, t, e), (v += e + 6));
      }
    } else if ("hr" === t.t) ((v += 8), i.fillRect(s, v, 556, 2), (v += 12));
    else if ("gap" === t.t) v += 10;
    else if ("c" === t.t) {
      ((v += 1.25 * d(t.s, t.z || 26, t.b, 556)), (i.direction = "rtl"), (i.textAlign = "center"), i.fillText(t.s, 288, v));
    } else if ("item" === t.t) {
      ((v += 1.35 * d(t.s, t.z, 1, 556)), (i.direction = "rtl"), (i.textAlign = "right"), i.fillText(t.s, 566, v));
    } else if ("hdr" === t.t) {
      const a = 24;
      ((v += 1.35 * a),
        (i.font = l(a, 0)),
        (i.direction = "rtl"),
        (i.textAlign = "right"),
        i.fillText(`${t.rl}: ${t.rv}`, 566, v),
        t.ll && i.fillText(`${t.ll}: ${t.lv}`, 299.52, v));
    } else if ("trow" === t.t) {
      const a = 26,
        e = t.head ? 1 : 0,
        s = d(t.cells[0], a, e, r - o - 12),
        n = d(t.cells[1], a, e, c - r - 12),
        h = d(t.cells[2], a, e, p - c - 14),
        m = d(t.cells[3], a, e, u - p - 10),
        $ = Math.round(1.5 * Math.max(a, h)),
        g = v,
        y = v + Math.round(0.72 * $);
      (t.head && i.fillRect(o - 1, g, u - o + 2, 2),
        [o, r, c, p, u].forEach((t) => b(t, g, g + $)),
        i.fillRect(o - 1, g + $, u - o + 2, 2),
        (i.font = l(s, e)),
        (i.direction = "ltr"),
        (i.textAlign = "left"),
        i.fillText(t.cells[0], o + 8, y),
        (i.font = l(n, e)),
        (i.textAlign = "right"),
        i.fillText(t.cells[1], c - 8, y),
        (i.font = l(h, e)),
        (i.direction = "rtl"),
        (i.textAlign = "right"),
        i.fillText(t.cells[2], p - 8, y),
        (i.font = l(m, e)),
        (i.textAlign = "center"),
        i.fillText(t.cells[3], (p + u) / 2, y),
        (v += $));
    } else if ("qr" === t.t) {
      const o = t,
        a = qrModules(t.s);
      if (a) {
        const t = a.getModuleCount(),
          e = Math.max(3, Math.floor((o.w || 260) / t)),
          s = Math.round((st - t * e) / 2);
        v += 4 * e;
        for (let n = 0; n < t; n++) for (let l = 0; l < t; l++) a.isDark(n, l) && i.fillRect(s + l * e, v + n * e, e, e);
        v += (t + 4) * e;
      }
    } else if ("r" === t.t) {
      const a = t.z || 28;
      i.font = l(a, t.b);
      const e = i.measureText(t.v).width,
        n = d(t.a, a, t.b, 556 - e - 24);
      ((v += 1.3 * Math.max(n, a)),
        (i.font = l(n, t.b)),
        (i.direction = "rtl"),
        (i.textAlign = "right"),
        i.fillText(t.a, 566, v),
        (i.font = l(a, t.b)),
        (i.direction = "ltr"),
        (i.textAlign = "left"),
        i.fillText(t.v, s, v));
    }
  v += 20;
  const h = document.createElement("canvas");
  return ((h.width = st), (h.height = Math.ceil(v)), h.getContext("2d").drawImage(n, 0, 0), h);
}
function ot(t) {
  const a = t.width,
    e = t.height,
    s = a / 8,
    n = t.getContext("2d").getImageData(0, 0, a, e).data,
    i = [27, 64];
  for (let t = 0; t < e; t += 128) {
    const l = Math.min(128, e - t);
    i.push(29, 118, 48, 0, 255 & s, s >> 8, 255 & l, l >> 8);
    for (let e = t; e < t + l; e++)
      for (let t = 0; t < s; t++) {
        let s = 0;
        for (let i = 0; i < 8; i++) {
          const l = 4 * (e * a + 8 * t + i);
          n[l] + n[l + 1] + n[l + 2] < 384 && (s |= 128 >> i);
        }
        i.push(s);
      }
  }
  return (i.push(27, 100, 4, 29, 86, 66, 0), new Uint8Array(i));
}
function rt(t) {
  let a = "";
  for (let e = 0; e < t.length; e += 32768) a += String.fromCharCode.apply(null, t.subarray(e, e + 32768));
  return btoa(a);
}
const ct = () => k && M.RawPrinter && P.settings.printerIp && !1 !== P.settings.printEnabled,
  pt = {
    async send(t) {
      const a = await dt(t);
      await M.RawPrinter.print({ host: P.settings.printerIp.trim(), port: +P.settings.printerPort || 9100, data: rt(ot(a)) });
    },
    async print(t) {
      if (ct())
        try {
          return (await this.send(t), P.settings.printPreview && vt(t), !0);
        } catch (a) {
          return (console.error(a), x("⚠ الطابعة ما ردّت — تأكد إنها شغالة والموبايل عالواي فاي"), vt(t), !1);
        }
      return ((!P.settings.printPreview && k) || vt(t), !1);
    },
  };
function ut() {
  return `<div class="c"><img src="logo.png" alt=""><div><small>${n(P.settings.tagline)}</small></div></div><div class="hr"></div>`;
}
function bt(t) {
  if ("bar" === t.kind || "cancel" === t.kind) {
    const a = t.ticket;
    return `<div class="paper">\n      <div class="c"><h4>${"bar" === t.kind ? "طلب للبار" : "⚠ إلغاء طلب"}</h4><div class="big">طاولة ${a.table}</div>\n      <small>رقم ${a.no} · ${c(a.at)}</small>${a.note ? `<div class="big" style="font-size:15px">${n(a.note)}</div>` : ""}</div><div class="hr"></div>\n      ${a.items.map((t) => `<div class="bar-item">${t.qty} × ${n(t.ar)}</div>`).join("")}\n      <div class="hr"></div><div class="c"><small>${b(a.at)}</small></div></div>`;
  }
  if ("bill" === t.kind) {
    const a = t.bill,
      e = a.closedAt || Date.now(),
      s = n(P.settings.currency);
    return `<div class="paper"><div class="c"><h4>${n(P.settings.name || "جوري كافيه")}</h4></div><div class="hr"></div>\n      <div class="brow"><span>التاريخ: <b>${u(e)}</b></span><span>الوقت: <b>${c(e)}</b></span></div>\n      <div class="brow"><span>رقم الفاتورة: <b>${a.no}</b></span><span></span></div>\n      <div class="brow"><span>عدد الأشخاص: <b>${a.persons || 1}</b></span><span>طاولة رقم: <b>${a.table}</b></span></div>\n      <table class="rcpt"><thead><tr><th>الكمية</th><th>المادة</th><th>السعر</th><th>المجموع</th></tr></thead><tbody>\n      ${a.lines.map(([t, a, e]) => `<tr><td>${e}</td><td class="nm">${n(t)}</td><td>${d(a)}</td><td>${d(a * e)}</td></tr>`).join("")}\n      </tbody></table>\n      <div class="row"><span>المجموع <small>(${a.lineCount || a.lines.length})</small></span><span>${d(a.sub)}</span></div>\n      ${a.discount ? `<div class="row"><span>خصم</span><span>- ${d(a.discount)}</span></div>` : ""}\n      ${a.tax1 ? `<div class="row"><span>إنفاق استهلاكي</span><span>${d(a.tax1)}</span></div>` : ""}\n      ${a.tax2 ? `<div class="row"><span>إدارة محلية</span><span>${d(a.tax2)}</span></div>` : ""}\n      <div class="row big"><span>المجموع النهائي</span><span>${d(a.total)} ${s}</span></div>\n      <div class="c" style="margin-top:4px">Cash</div>\n      <div class="hr"></div><div class="c">${n(P.settings.footer)}</div>\n      ${P.settings.taxName && P.settings.taxName !== P.settings.name ? `<div class="c"><small>${n(P.settings.taxName)}</small></div>` : ""}${taxVal(P.settings.taxNo) ? `<div class="c"><b>الرقم الضريبي: ${n(taxVal(P.settings.taxNo))}</b></div>` : ""}${taxVal(P.settings.approvalNo) ? `<div class="c"><small>رقم وتاريخ الموافقة: ${n(taxVal(P.settings.approvalNo))}</small></div>` : ""}${a.taxQr || taxNoQr() ? `<div class="c">${qrModules(a.taxQr || taxNoQr())?.createSvgTag({ cellSize: 3, margin: 12, scalable: !1 }) || ""}${a.taxQr ? "" : `<br><small>${TAX_QR_LABEL}</small>`}</div>` : ""}\n      <div class="c"><small>الكاشير: ${n(P.settings.cashier || "")}    الكابتن: ______</small></div>\n      ${!1 === a.paid ? '<div class="c"><small>(غير مسددة بعد)</small></div>' : ""}</div>`;
  }
  if ("item" === t.kind) {
    const a = t.stmt,
      e = (t) => `<div class="row"><span>${n(t.label || t.name)} × ${d(t.qty)}</span><span>${d(t.amount)}</span></div>`;
    return `<div class="paper">${ut()}<div class="c"><h4>كشف مادة: ${n(a.title)}</h4><small>من ${keyLabel(a.from)} إلى ${keyLabel(a.to)}</small></div><div class="hr"></div>
      <div class="row big"><span>الكمية المباعة</span><span>${d(a.qty)}</span></div><div class="row big"><span>المبلغ</span><span>${d(a.amount)} ${n(P.settings.currency)}</span></div>
      <div class="row"><span>عدد الفواتير</span><span>${a.bills}</span></div>
      ${a.disc ? `<div class="row"><span>حصتها من الخصومات</span><span>- ${d(a.disc)}</span></div><div class="row"><span>الصافي بعد الخصم</span><span>${d(a.net)}</span></div>` : ""}
      <div class="hr"></div>${a.group ? a.kindList.map(e).join("") + '<div class="hr"></div>' : ""}${!a.group && a.priceList.length > 1 ? a.priceList.map((t) => e({ ...t, label: `سعر ${d(t.price)}` })).join("") + '<div class="hr"></div>' : ""}
      ${a.rows.map(e).join("")}<div class="hr"></div><div class="c"><small>قبل خصم الفاتورة والضرايب</small></div></div>`;
  }
  if ("test" === t.kind) return `<div class="paper">${ut()}<div class="c"><h4>طباعة تجريبية ✓</h4><small>${b(Date.now())}</small></div></div>`;
  if ("day" === t.kind) {
    const a = t.day,
      e = et(a);
    return `<div class="paper">${ut()}\n      <div class="c"><h4>كشف الوردية</h4><small>${b(a.openedAt)} ← ${a.closedAt ? b(a.closedAt) : "الآن"}</small></div><div class="hr"></div>\n      <div class="row"><span>عدد الفواتير</span><span>${e.bills}</span></div>\n      <div class="row"><span>المجموع قبل الخصم</span><span>${d(e.sub)}</span></div>\n      <div class="row"><span>الخصومات</span><span>${d(e.discount)}</span></div>\n      <div class="row"><span>صافي المبيع</span><span>${d(e.total)}</span></div>\n      ${e.tax ? `<div class="row"><span>منها ضرايب</span><span>${d(e.tax)}</span></div>` : ""}\n      ${e.expenses ? `<div class="row"><span>المصروفات</span><span>- ${d(e.expenses)}</span></div>` : ""}\n      <div class="row big"><span>صافي الصندوق</span><span>${d(e.drawer)}</span></div>\n      <div class="row"><span>الملغى</span><span>${e.cancelQty} صنف (${d(e.cancelVal)})</span></div>\n      <div class="hr"></div>\n      ${e.itemList.map((t) => `<div class="row"><span>${n(t.ar)} <small>× ${t.qty}</small></span><span>${d(t.amount)}</span></div>`).join("")}\n      </div>`;
  }
  return "";
}
function vt(t, a = "") {
  jt(
    `<h2>${"bill" === t.kind ? "فاتورة الزبون" : "day" === t.kind ? "كشف اليومية" : "item" === t.kind ? "كشف مادة" : "فاتورة البار"}</h2>\n    ${bt(t)}\n    <p class="hint">${ct() ? "هي معاينة للي انطبع" : "معاينة — الطباعة الفعلية بتشتغل بتطبيق الموبايل"}</p>\n    <div class="btn-row">${a || '<button class="btn primary" data-a="closeModal">تم</button>'}</div>`,
  );
}
async function shareText(title, text) {
  try {
    M && M.Share && M.Share.share
      ? await M.Share.share({ title, text, dialogTitle: `مشاركة ${title}` })
      : navigator.share
        ? await navigator.share({ title, text })
        : (await navigator.clipboard.writeText(text), x("تم نسخ الكشف، الصقه بواتساب"));
  } catch {
    try {
      (await navigator.clipboard.writeText(text), x("تم نسخ الكشف"));
    } catch {
      x("ما قدرت أشارك");
    }
  }
}
let ht = { name: "home" },
  mt = !1;
const $t = (t, a) => {
    ((ht = t), St(a));
  },
  gt = {};
function yt(t, a = "", s = "", n = "home") {
  return `<div class="topbar"><button class="icon-btn" data-a="back" data-to="${n}">${e.back}</button>\n    <div style="flex:1;min-width:0"><h1>${t}</h1>${a ? `<div class="sub">${a}</div>` : ""}</div>${s}</div>`;
}
function ft(t, e = "", s = "setCat") {
  return `<nav class="tabs"><div class="row">${e}${P.categories.map((e) => `<button class="tab ${t === e.id ? "active" : ""}" data-a="${s}" data-id="${e.id}">${a[e.icon] || a.star}<span>${n(e.ar)}</span></button>`).join("")}</div></nav>`;
}
function xt(t, a) {
  const e = (a?.lines || []).filter((a) => a.itemId === t.id).reduce((t, a) => t + a.sent + a.pending, 0);
  return `<button class="item ${t.feat ? "feat" : ""}" data-a="addItem" data-id="${t.id}">${e ? `<span class="qbadge">${e}</span>` : ""}\n    <div class="info">${t.feat ? '<span class="badge">★ الأكثر طلباً <em>Best Seller</em></span>' : ""}<h3>${n(t.ar)}</h3>${t.en ? `<div class="en">${n(t.en)}</div>` : ""}</div>\n    <div class="price"><b>${d(t.price)}</b><small>${n(P.settings.currency)}</small></div></button>`;
}
function wt(t, a) {
  return t.length ? `<div class="grid">${t.map((t) => xt(t, a)).join("")}</div>` : '<div class="empty">ما في نتائج</div>';
}
function kt(t) {
  return (t = (t || "").trim().toLowerCase())
    ? P.items.filter((a) => a.active && ((a.ar || "").toLowerCase().includes(t) || (a.en || "").toLowerCase().includes(t)))
    : [];
}
function Mt() {
  const t = s("#menuSearch"),
    a = s("#menuGrid");
  if (!t || !a) return;
  ht.q = t.value;
  const e = G(ht.n),
    n = ht.q.trim() ? kt(ht.q) : P.items.filter((t) => t.catId === ht.cat && t.active);
  a.innerHTML = wt(n, e);
}
function At(t, a) {
  const s = et(t),
    i = t.bills
      .slice()
      .reverse()
      .map(
        (a) =>
          `<button class="list-row" data-a="viewBill" data-day="${t.id}" data-no="${a.no}">\n    <div class="grow"><b>فاتورة ${a.no}</b> · طاولة ${a.table} ${a.voided ? '<span class="tagp" style="background:rgba(255,138,138,.18);color:var(--danger)">ملغاة</span>' : ""}<br><small>${c(a.closedAt)}${a.discount ? ` · خصم ${d(a.discount)}` : ""}</small></div><div class="v" style="${a.voided ? "text-decoration:line-through;color:var(--muted)" : ""}">${d(a.total)}</div></button>`,
      )
      .join(""),
    l = (t.cancels || [])
      .slice()
      .reverse()
      .map(
        (t) =>
          `<div class="list-row"><div class="grow">${n(t.ar)} × ${t.qty}<br><small>طاولة ${t.table} · ${c(t.at)}${t.whole ? " · إلغاء طلب كامل" : ""}</small></div><div class="v" style="color:var(--danger)">${d(t.qty * t.price)}</div></div>`,
      )
      .join("");
  return `\n    <div class="card" style="text-align:center"><h3>${a ? "الوردية الحالية" : "وردية منتهية"}</h3><p>${b(t.openedAt)} ← ${t.closedAt ? b(t.closedAt) : "لسا مفتوحة"}</p></div>\n    <div class="stats">\n      <div class="stat big"><small>صافي الصندوق</small><b>${d(s.drawer)}</b> <small style="display:inline">${n(P.settings.currency)}</small></div>\n      <div class="stat"><small>صافي المبيع</small><b>${d(s.total)}</b></div>\n      <div class="stat"><small>منها ضرايب</small><b>${d(s.tax)}</b></div>\n      <div class="stat"><small>المصروفات</small><b>${d(s.expenses)}</b></div>\n      <div class="stat"><small>عدد الفواتير</small><b>${s.bills}</b></div>\n      <div class="stat"><small>متوسط الفاتورة</small><b>${d(s.bills ? s.total / s.bills : 0)}</b></div>\n      <div class="stat"><small>الخصومات</small><b>${d(s.discount)}</b></div>\n      <div class="stat"><small>الأصناف الملغاة</small><b>${s.cancelQty}</b> <small style="display:inline">(${d(s.cancelVal)})</small></div>\n      <div class="stat"><small>فواتير ملغاة</small><b>${s.voided}</b> <small style="display:inline">(${d(s.voidedVal)})</small></div>\n    </div>\n    ${a ? `<div class="btn-row" style="margin-bottom:10px"><button class="btn gold" data-a="closeDay">${e.close}إنهاء الوردية</button><button class="btn" data-a="addExpense">مصروف / سحب</button></div>\n      <div class="btn-row" style="margin-bottom:10px"><button class="btn" data-a="printDay" data-day="${t.id}">${e.print}طباعة الكشف</button><button class="btn" data-a="shareDay" data-day="live">${e.send}مشاركة الكشف</button></div>` : `<div class="btn-row" style="margin-bottom:10px"><button class="btn" data-a="printDay" data-day="${t.id}">${e.print}طباعة الكشف</button><button class="btn" data-a="shareDay" data-day="${t.id}">${e.send}مشاركة الكشف</button></div>`}\n    ${
    t.expenses && t.expenses.length
      ? `<div class="card"><h3>المصروفات / السحوبات (${d(s.expenses)})</h3>${t.expenses
          .slice()
          .reverse()
          .map(
            (t) =>
              `<div class="list-row"><div class="grow">${n(t.note || "سحب")}<br><small>${c(t.at)}</small></div><div class="v" style="color:var(--danger)">−${d(t.amount)}</div>${a ? `<button class="btn danger sm" data-a="delExpense" data-id="${t.id}">حذف</button>` : ""}</div>`,
          )
          .join("")}</div>`
      : ""
  }\n    <div class="card"><h3>المبيع حسب الصنف</h3>${s.itemList.length ? `<table class="t"><tr><th>الصنف</th><th>الكمية</th><th style="text-align:left">المبلغ</th></tr>\n      ${s.itemList.map((t) => `<tr><td>${n(t.ar)}</td><td class="num">${t.qty}</td><td class="n">${d(t.amount)}</td></tr>`).join("")}</table>` : "<p>ما في مبيع لسا</p>"}</div>\n    <div class="card"><h3>الفواتير (${s.bills})</h3>${i || "<p>ما في فواتير لسا</p>"}</div>\n    ${l ? `<div class="card"><h3>الإلغاءات</h3>${l}</div>` : ""}`;
}
function St(t) {
  const a = window.scrollY;
  ((s("#app").innerHTML = gt[ht.name]()), window.scrollTo(0, t ? a : 0));
}
((gt.home = () => {
  if (!P.shiftOpen) {
    const t = P.days[P.days.length - 1],
      a = t ? et(t) : null;
    return `<div class="screen">\n      <header class="hero"><div class="frame">\n        <img src="logo.png" alt="" data-a="lockNow" title="اقفل التطبيق" style="cursor:pointer">\n        <div class="tag">${n(P.settings.tagline)}</div>\n      </div></header>\n      <div class="content" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:16px;padding-top:30px">\n        <div class="closed-badge">${e.close}</div>\n        <h2 style="margin:0">الوردية مقفلة</h2>\n        <p style="color:var(--muted);max-width:300px;margin:0">المحل مسكّر حالياً. فترة الإغلاق ما بتنحسب ضمن أي وردية. اضغط «بدء وردية جديدة» لتبلّش.</p>\n        ${a ? `<div class="sales-today" style="max-width:300px"><span class="lbl">آخر وردية — ${b(t.closedAt)}</span><span class="amt">${d(a.drawer)} <em>${n(P.settings.currency)}</em></span><span class="sub">${a.bills} فاتورة</span></div>` : ""}\n        <button class="btn gold" style="max-width:300px;width:100%;font-size:17px;padding:16px" data-a="startShift">${e.check}بدء وردية جديدة</button>\n      </div>\n      <nav class="dock">\n        <button data-a="adminGo" data-to="menuAdmin">${e.menu}المنيو والأسعار</button>\n        <button data-a="adminGo" data-to="report">${e.report}كشف اليومية</button>\n        <button data-a="adminGo" data-to="backup">${e.backup}النسخ الاحتياطي</button>\n        <button data-a="adminGo" data-to="settings">${e.settings}الإعدادات</button>\n      </nav>\n    </div>`;
  }
  const t = Object.keys(P.tables).length,
    a = et(P.day);
  let s = "";
  const i = [];
  for (let t = 1; t <= P.settings.tables; t++) i.push(t);
  return (
    (P.extraTables || []).forEach((t) => {
      i.includes(t) || i.push(t);
    }),
    i.sort((t, a) => t - a),
    i.forEach((t) => {
      const a = G(t),
        e = t > P.settings.tables;
      if (a) {
        const e = W(a);
        s += `<button class="tbl open" data-a="openTable" data-n="${t}">${e.pendCount ? '<i class="dot"></i>' : ""}<span class="n">${t}</span><span class="t">${a.note ? n(a.note).slice(0, 10) : d(e.all)}</span></button>`;
      } else s += `<button class="tbl" data-a="openTable" data-n="${t}"><span class="n">${t}</span><span class="t">${e ? "إضافية" : "فارغة"}</span></button>`;
    }),
    (s +=
      '<button class="tbl" data-a="addTable" style="border-style:dashed;color:var(--gold-l)"><span class="n">+</span><span class="t">طاولة</span></button>'),
    `<div class="screen">\n    <header class="hero"><div class="frame">\n      <img src="logo.png" alt="" data-a="lockNow" title="اقفل التطبيق" style="cursor:pointer">\n      <div class="sales-today">\n        <span class="lbl">صافي الصندوق — الوردية الحالية</span>\n        <span class="amt">${d(a.drawer)} <em>${n(P.settings.currency)}</em></span>\n        <span class="sub">مبيعات ${d(a.total)}${a.expenses ? ` · مصروفات ${d(a.expenses)}` : ""} · ${a.bills} فاتورة</span>\n        <div class="btn-row" style="margin-top:12px;width:100%">\n          <button class="btn" data-a="addExpense">مصروف / سحب</button>\n          <button class="btn gold" data-a="closeDay">${e.close}إنهاء الوردية</button>\n        </div>\n      </div>\n      <div class="tag">${n(P.settings.tagline)}</div>\n      <div class="tag" style="font-size:11px;opacity:.6;margin-top:2px">اضغط الشعار للقفل 🔒</div>\n      <div class="dayline">\n        <span class="chip">الوردية من: <b>${b(P.day.openedAt)}</b></span>\n        <span class="chip">طاولات مفتوحة: <b class="num">${t}</b></span>\n        ${D() ? `<span class="chip" style="border-color:rgba(244,168,170,.5)">نسخة تجريبية · متبقي <b class="num">${E()}</b> فاتورة</span>` : ""}\n      </div>\n    </div></header>\n    <div class="content">\n      <div class="sec-head"><div><h2>الطاولات</h2><p>Tables</p></div><div class="ln"></div></div>\n      <div class="tables">${s}</div>\n    </div>\n    <nav class="dock">\n      <button data-a="adminGo" data-to="menuAdmin">${e.menu}المنيو والأسعار</button>\n      <button data-a="adminGo" data-to="report">${e.report}كشف اليومية</button>\n      <button data-a="adminGo" data-to="backup">${e.backup}النسخ الاحتياطي</button>\n      <button data-a="adminGo" data-to="settings">${e.settings}الإعدادات</button>\n    </nav>\n  </div>`
  );
}),
  (gt.table = () => {
    const t = ht.n,
      a = G(t),
      s = W(a);
    (ht.cat && K(ht.cat)) || (ht.cat = P.categories[0]?.id);
    const i = `<button class="tab ${"order" === ht.tab ? "active" : ""}" data-a="setTab" data-tab="order">${e.cart}<span>الطلب</span>${s.count ? `<span class="cnt">${s.count}</span>` : ""}</button>`;
    let l = "";
    if ("order" === ht.tab)
      if (a) {
        const t = a.lines.filter((t) => t.pending > 0),
          i = a.lines.filter((t) => t.sent > 0);
        ((l += `<button class="card" style="width:100%;text-align:right;display:flex;align-items:center;gap:10px;padding:12px 14px" data-a="noteTable">\n        ${e.edit}<div style="flex:1"><small style="color:var(--muted)">ملاحظة الطاولة (اسم الزبون أو أي شي)</small><div style="color:var(--gold-l);font-weight:600">${a.note ? n(a.note) : "اضغط للإضافة"}</div></div></button>`),
          t.length &&
            (l +=
              '<div class="sec-head"><div><h2 style="font-size:17px">جديد — لسا ما انبعت للبار</h2></div><div class="ln"></div></div><div class="lines">' +
              t
                .map(
                  (t) =>
                    `<div class="line pending"><div class="nm"><b>${n(t.ar)}</b>${t.note ? `<span class="noteb">${n(t.note)}</span>` : ""}<small>${o(t.price)}</small></div>\n          <button class="btn sm note-btn" data-a="lineNote" data-k="${n(t.k)}">${t.note ? "✎" : "ملاحظة"}</button>\n          <div class="stepper"><button data-a="pendDec" data-k="${n(t.k)}">−</button><span>${t.pending}</span><button data-a="pendInc" data-k="${n(t.k)}">+</button></div>\n          <div class="tot">${d(t.price * t.pending)}</div></div>`,
                )
                .join("") +
              "</div>"),
          i.length &&
            (l +=
              '<div class="sec-head"><div><h2 style="font-size:17px">انبعت للبار</h2></div><div class="ln"></div></div><div class="lines">' +
              i
                .map(
                  (t) =>
                    `<div class="line"><div class="nm"><b>${n(t.ar)} <small>× ${t.sent}</small></b>${t.note ? `<span class="noteb">${n(t.note)}</span>` : ""}<small>${o(t.price)}</small></div>\n          <div class="tot">${d(t.price * t.sent)}</div>\n          <button class="btn danger sm" data-a="cancelSent" data-k="${n(t.k)}">إلغاء</button></div>`,
                )
                .join("") +
              "</div>"),
          (l += `<div class="spacer"></div><div class="btn-row">\n        <button class="btn" data-a="transferTable">${e.send}نقل الطاولة</button>\n        <button class="btn" data-a="discount">${e.discount}خصم${s.discount ? ` (${d(s.discount)})` : ""}</button></div>\n        <div class="btn-row" style="margin-top:8px"><button class="btn danger" data-a="cancelAll">${e.ban}إلغاء الطلب كامل</button></div>`));
      } else l = `<div class="empty">${e.cart}<div>ما في طلبات على هالطاولة لسا</div></div>`;
    else {
      const t = ht.q && ht.q.trim() ? kt(ht.q) : P.items.filter((t) => t.catId === ht.cat && t.active);
      l = `<div class="field" style="margin-bottom:10px"><input id="menuSearch" type="search" inputmode="search" placeholder="🔎 دوّر على صنف بالاسم..." value="${n(ht.q || "")}" autocomplete="off"></div>\n      <div id="menuGrid">${wt(t, a)}</div>`;
    }
    return `<div class="screen">\n    <div class="stick">${yt(`طاولة ${t}`, a ? `مفتوحة من ${c(a.openedAt)}` : "فارغة")}${ft("order" === ht.tab ? null : ht.cat, i)}</div>\n    <div class="content">${l}</div>\n    <div class="order-bar">\n      <div class="sum"><span>${s.pendCount ? `جديد: <b style="font-size:15px">${s.pendCount}</b> · ` : ""}الإجمالي</span><b>${o(s.all)}</b></div>\n      <div class="btn-row">\n        <button class="btn primary" data-a="sendBar" ${s.pendCount ? "" : "disabled"}>${e.send}إرسال للبار${s.pendCount ? ` (${s.pendCount})` : ""}</button>\n        <button class="btn gold" data-a="bill" ${a ? "" : "disabled"}>${e.bill}تخريج الفاتورة</button>\n      </div>\n    </div></div>`;
  }),
  (gt.menuAdmin = () => {
    (ht.cat && K(ht.cat)) || (ht.cat = P.categories[0]?.id);
    const t = K(ht.cat),
      s = P.items.filter((t) => t.catId === ht.cat);
    return `<div class="screen">\n    <div class="stick">${yt("المنيو والأسعار", "اضغط على أي صنف لتعدّل اسمه أو سعره", `<button class="icon-btn" data-a="catEdit" title="قسم جديد" data-new="1">${e.plus}</button>`)}\n    ${ft(ht.cat)}</div>\n    <div class="content">\n      ${t ? `<div class="sec-head"><div class="sec-icon icon-btn" style="width:48px;height:48px;color:var(--rose)">${a[t.icon] || a.star}</div>\n        <div><h2>${n(t.ar)}</h2><p>${n(t.en)}</p></div><div class="ln"></div>\n        <button class="btn sm" data-a="catEdit" data-id="${t.id}">${e.edit}القسم</button></div>\n      <div class="grid">${s.map((t, a) => `\n        <div class="item ${t.feat ? "feat" : ""} ${t.active ? "" : "off"}" style="padding:10px 12px">\n          <div style="display:flex;flex-direction:column;gap:4px">\n            <button class="icon-btn" style="width:30px;height:30px;border-radius:9px" data-a="moveItem" data-id="${t.id}" data-d="-1" ${a ? "" : "disabled"}>${e.up}</button>\n            <button class="icon-btn" style="width:30px;height:30px;border-radius:9px" data-a="moveItem" data-id="${t.id}" data-d="1" ${a < s.length - 1 ? "" : "disabled"}>${e.down}</button>\n          </div>\n          <button class="info" style="text-align:right" data-a="itemEdit" data-id="${t.id}">${t.feat ? '<span class="badge">★ الأكثر طلباً</span>' : ""}\n            <h3>${n(t.ar)}</h3><div class="en">${n(t.en)}</div>${t.active ? "" : '<small style="color:var(--danger)">مخفي (غير متوفر)</small>'}</button>\n          <button class="price" data-a="itemEdit" data-id="${t.id}"><b>${d(t.price)}</b><small>${n(P.settings.currency)}</small></button>\n        </div>`).join("") || '<div class="empty">ما في أصناف — ضيف أول صنف</div>'}</div>\n      <div class="spacer"></div>\n      <button class="btn primary" style="width:100%" data-a="itemEdit" data-new="1">${e.plus}إضافة صنف لـ ${n(t.ar)}</button>` : '<div class="empty">ما في أقسام — اضغط + لتضيف قسم</div>'}\n    </div></div>`;
  }),
  (gt.report = () => {
    ht.sub ||= "today";
    let t = "";
    if (ht.dayId) {
      const t = P.days.find((t) => t.id === ht.dayId);
      return `<div class="screen">${yt("يومية " + u(t.openedAt), p(t.openedAt), "", "report")}<div class="content">${At(t, !1)}</div></div>`;
    }
    if ("item" === ht.sub) t = stmtBody();
    else if ("today" === ht.sub) t = At(P.day, !0);
    else if ("days" === ht.sub) {
      const a = P.days.slice().reverse();
      t = a.length
        ? `<div class="card">${a
            .map((t) => {
              const a = et(t);
              return `<button class="list-row" data-a="openDay" data-id="${t.id}">\n      <div class="grow"><b>${p(t.openedAt)}</b><br><small>${a.bills} فاتورة · إغلاق ${t.closedAt ? c(t.closedAt) : ""}</small></div><div class="v">${d(a.total)}</div></button>`;
            })
            .join("")}</div>`
        : '<div class="empty">ما في يوميات مغلقة لسا</div>';
    } else {
      const a = {};
      [...P.days, P.day].forEach((t) => {
        const e = h(t.openedAt),
          s = (a[e] ||= { total: 0, bills: 0, days: 0, discount: 0, items: {} }),
          n = et(t);
        ((s.total += n.total),
          (s.bills += n.bills),
          (s.discount += n.discount),
          (t !== P.day || n.bills) && s.days++,
          n.itemList.forEach((t) => {
            const a = (s.items[t.ar] ||= { ar: t.ar, qty: 0, amount: 0 });
            ((a.qty += t.qty), (a.amount += t.amount));
          }));
      });
      t = Object.keys(a)
        .sort()
        .reverse()
        .map((t) => {
          const e = a[t],
            s = Object.values(e.items)
              .sort((t, a) => a.qty - t.qty)
              .slice(0, 5);
          return `<div class="card"><h3>${$(t)}</h3>\n        <div class="stats"><div class="stat big"><small>صافي مبيع الشهر</small><b>${d(e.total)}</b></div>\n        <div class="stat"><small>عدد الأيام</small><b>${e.days}</b></div><div class="stat"><small>عدد الفواتير</small><b>${e.bills}</b></div>\n        <div class="stat"><small>متوسط اليوم</small><b>${d(e.days ? e.total / e.days : 0)}</b></div><div class="stat"><small>الخصومات</small><b>${d(e.discount)}</b></div></div>\n        ${s.length ? `<p style="margin-bottom:4px">الأكثر مبيعاً:</p><table class="t">${s.map((t) => `<tr><td>${n(t.ar)}</td><td class="num">${t.qty}</td><td class="n">${d(t.amount)}</td></tr>`).join("")}</table>` : ""}</div>`;
        })
        .join("");
    }
    return `<div class="screen">${yt("كشف اليومية", "المبيع والفواتير")}\n    <div class="content"><div class="seg">\n      <button class="${"today" === ht.sub ? "active" : ""}" data-a="setSub" data-s="today">اليوم</button>\n      <button class="${"days" === ht.sub ? "active" : ""}" data-a="setSub" data-s="days">السابقة</button>\n      <button class="${"months" === ht.sub ? "active" : ""}" data-a="setSub" data-s="months">شهري</button>\n      <button class="${"item" === ht.sub ? "active" : ""}" data-a="setSub" data-s="item">مادة</button>\n    </div>${t}</div></div>`;
  }),
  (gt.backup = () =>
    `<div class="screen">${yt("النسخ الاحتياطي", "حماية بياناتك")}\n  <div class="content">\n    <div class="card"><h3>نسخ تلقائي</h3><p>كل ما تطلع من التطبيق أو تسكّر اليومية، بيعمل البرنامج نسخة احتياطية لحاله (بيحتفظ بآخر 30 نسخة).</p>\n      <div class="btn-row"><button class="btn" data-a="listBackups">${e.reset}استرجاع من نسخة تلقائية</button></div></div>\n    <div class="card"><h3>سحب نسخة (لفلاشة أو درايف)</h3><p>بيطلع ملف نسخة كاملة، بتختار وين تحفظه: فلاشة (OTG)، Google Drive، تلغرام... بتنصح كل فترة تسحب نسخة.</p>\n      <div class="btn-row"><button class="btn primary" data-a="exportBackup">${e.share}سحب نسخة احتياطية</button></div></div>\n    <div class="card"><h3>نسخ النسخة كنص (بدون ملفات)</h3><p>بينسخ كل بياناتك كنص عالحافظة — الصقو بأي تطبيق مسموح (مذكرة، رسالة، تلغرام) واحفظو. مفيد لو المشاركة أو الملفات مقيّدة.</p>\n      <div class="btn-row"><button class="btn" data-a="copyBackupText">${e.copy || e.edit}نسخ النص عالحافظة</button></div></div>\n    <div class="card"><h3>استرجاع من ملف</h3><p>إذا عندك ملف نسخة محفوظ (على فلاشة أو بالموبايل) بتقدر ترجع كل البيانات منه.</p>\n      <div class="btn-row"><button class="btn" data-a="importBackup">${e.upload}استرجاع نسخة من ملف</button></div>\n      <input type="file" id="importFile" accept=".json,application/json,text/plain,*/*" style="display:none"></div>\n    <div class="card"><h3>استرجاع من نص ملصوق</h3><p>الصق هون نص النسخة اللي نسختو سابقاً، واضغط استرجاع — بترجع كل البيانات بدون أي ملف.</p>\n      <div class="field"><textarea id="pasteBackup" rows="4" class="ltr" placeholder='الصق هون نص النسخة (يبدأ بـ {"app":"jouri"...)' style="width:100%;resize:vertical;font-size:12px"></textarea></div>\n      <div class="btn-row"><button class="btn" data-a="importText">${e.upload}استرجاع من النص الملصوق</button></div></div>\n    <div class="card" style="border-color:rgba(255,138,138,.3)"><h3 style="color:var(--danger)">تصفير البرنامج</h3>\n      <p>بيمسح كل اليوميات والفواتير وبيبلش من جديد (المنيو والأسعار وكلمة السر بيضلوا). قبل التصفير بينحفظ نسخة تلقائياً، ومنصحك تسحب نسخة على الفلاشة قبل.</p>\n      <div class="btn-row"><button class="btn danger" data-a="resetApp">${e.reset}تصفير البرنامج</button></div></div>\n  </div></div>`),
  (gt.settings = () =>
    `<div class="screen">${yt("الإعدادات")}\n  <div class="content">\n    <div class="card"><h3>كلمة سر المدير</h3><p>كلمة سر المدير بتحمي: المنيو والأسعار، كشف اليومية، النسخ الاحتياطي، والإعدادات.</p>\n      <div class="btn-row"><button class="btn primary" data-a="changePass">${e.lock}تغيير كلمة سر المدير</button></div></div>\n    <div class="card"><h3>كلمة سر فتح التطبيق</h3><p>بتتطلب كل ما يفتح التطبيق (خاصة بالمحاسب). غير كلمة سر المدير.</p>\n      <div class="btn-row"><button class="btn" data-a="changeAppPass">${e.lock}تغيير كلمة سر الفتح</button></div></div>\n    <div class="card"><h3>الطابعة</h3><p>طابعة الشبكة (PRP-085III). الموبايل لازم يكون متصل عالواي فاي بنفس راوتر الطابعة.</p>\n      <div class="field"><label>عنوان الطابعة (IP)</label><input id="s_ip" class="ltr" inputmode="decimal" value="${n(P.settings.printerIp || "")}" placeholder="192.168.0.80"></div>\n      <div class="field"><label>البورت</label><input id="s_port" class="ltr" type="number" inputmode="numeric" value="${P.settings.printerPort || 9100}"></div>\n      <label class="check"><input type="checkbox" id="s_pon" ${!1 !== P.settings.printEnabled ? "checked" : ""}> تشغيل الطباعة</label>\n      <div class="btn-row"><button class="btn" data-a="testPrint">${e.print}طباعة تجريبية</button></div></div>\n    <div class="card"><h3>معلومات المحل والفاتورة</h3>\n      <div class="field"><label>اسم المحل</label><input id="s_name" value="${n(P.settings.name)}"></div>\n      <div class="field"><label>الوصف تحت اللوغو</label><input id="s_tag" value="${n(P.settings.tagline)}"></div>\n      <div class="field"><label>نص آخر الفاتورة</label><input id="s_footer" value="${n(P.settings.footer)}"></div>\n      <div class="field"><label>اسم الكاشير</label><input id="s_cashier" value="${n(P.settings.cashier || "")}"></div>\n      <div class="field"><label>رمز العملة</label><input id="s_cur" value="${n(P.settings.currency)}"></div>\n      <div class="field"><label>عدد الطاولات</label><input id="s_tables" type="number" inputmode="numeric" class="ltr" value="${P.settings.tables}"></div>\n      <label class="check"><input type="checkbox" id="s_prev" ${P.settings.printPreview ? "checked" : ""}> عرض معاينة الفاتورة عند الطباعة</label>\n      <div class="btn-row"><button class="btn gold" data-a="saveSettings">${e.check}حفظ</button></div></div>\n    <div class="card"><h3>الضرائب والفاتورة</h3>\n      <label class="check"><input type="checkbox" id="s_taxon" ${!1 !== P.settings.taxEnabled ? "checked" : ""}> إضافة الضرائب على الفاتورة</label>\n      <div class="field"><label>إنفاق استهلاكي (%)</label><input id="s_tax1" class="ltr" type="number" step="0.1" inputmode="decimal" value="${P.settings.taxConsume}"></div>\n      <div class="field"><label>إدارة محلية (%)</label><input id="s_tax2" class="ltr" type="number" step="0.1" inputmode="decimal" value="${P.settings.taxAdmin}"></div>\n      <div class="field"><label>الرقم الضريبي</label><input id="s_taxno" class="ltr" value="${n(P.settings.taxNo || "")}"></div>\n      <div class="field"><label>اسم المنشأة المسجّل بالمالية</label><input id="s_taxname" value="${n(P.settings.taxName || "")}"></div>
      <div class="field"><label>رقم نقطة البيع (من هيئة الضرائب)</label><input id="s_taxpos" class="ltr" value="${n(P.settings.taxPos || "")}"></div>
      <div class="field"><label>رقم وتاريخ الموافقة</label><input id="s_appno" class="ltr" value="${n(P.settings.approvalNo || "")}"></div>
      <label class="check"><input type="checkbox" id="s_taxqr" ${!1 !== P.settings.taxNoQr ? "checked" : ""}> طباعة رمز QR للرقم الضريبي على الفاتورة</label>
      <p>هالرمز بيقرا الرقم الضريبي بس، ومو رمز التحقق تبع هيئة الضرائب. رمز التحقق إله مكان جاهز لوقت الربط.</p>\n      <div class="btn-row"><button class="btn gold" data-a="saveSettings">${e.check}حفظ</button></div></div>\n    <div class="card"><h3>التفعيل والترخيص</h3>\n      ${_() ? '<p style="color:var(--ok)">✓ النسخة مفعّلة على هذا الجهاز — بدون حدود.</p>' : `<p>النسخة تجريبية (${E()} فاتورة متبقية). للتفعيل، ابعت <b>معرّف الجهاز</b> للمطوّر وخذ منه كود التفعيل.</p>\n        <div class="field"><label>معرّف الجهاز (ابعتو للمطوّر)</label><input class="ltr" value="${n(C)}" readonly onclick="this.select()"></div>\n        <div class="field"><label>كود التفعيل</label><input id="actcode" class="ltr" placeholder="XXX-XXX-XXX" style="text-transform:uppercase"></div>\n        <div class="btn-row"><button class="btn primary" data-a="activate">${e.check}تفعيل</button></div>`}\n    </div>\n    <p class="hint">جوري — برنامج المحاسبة · نسخة 1.3</p>\n  </div></div>`));
let Tt = null;
function jt(t, a) {
  ((s("#modal-root").innerHTML = `<div class="modal-wrap" data-a="modalBg"><div class="modal">${t}</div></div>`), (Tt = a || null));
  const e = s("#modal-root input:not([type=checkbox])");
  e && !e.readOnly && setTimeout(() => e.focus(), 120);
}
function It() {
  s("#modal-root").innerHTML = "";
  const t = Tt;
  ((Tt = null), t && t());
}
const Ct = () => !!s("#modal-root").firstChild;
function zt(t, a, e, s, n) {
  (jt(
    `<h2>${t}</h2><div class="msg">${a}</div><div class="btn-row">\n    <button class="btn ${n ? "danger" : "primary"}" data-a="confirmOk">${e}</button><button class="btn" data-a="closeModal">رجوع</button></div>`,
  ),
    (Lt = s));
}
let Lt = null,
  _t = null;
function Dt(t) {
  if (mt) return t();
  ((_t = t),
    jt(
      `<h2>${e.lock.replace("<svg", '<svg style="width:22px;height:22px;vertical-align:-4px;stroke:currentColor"')} كلمة السر</h2>\n    <div class="field"><input id="pw" type="password" inputmode="numeric" autocomplete="off" placeholder="أدخل كلمة السر" style="text-align:center;font-size:22px;letter-spacing:4px"></div>\n    <div class="btn-row"><button class="btn primary" data-a="unlock">دخول</button><button class="btn" data-a="closeModal">إلغاء</button></div>`,
    ),
    s("#pw").addEventListener("keydown", (t) => {
      "Enter" === t.key && Pt.unlock();
    }));
}
let Et = null;
function Ot(t, a) {
  ((Et = t),
    jt(
      `<h2>${e.lock.replace("<svg", '<svg style="width:22px;height:22px;vertical-align:-4px;stroke:currentColor"')} ${a || "كلمة سر المدير"}</h2>\n    <div class="msg">هالعملية للمدير فقط</div>\n    <div class="field"><input id="mpw" type="password" inputmode="numeric" autocomplete="off" placeholder="كلمة سر المدير" style="text-align:center;font-size:22px;letter-spacing:4px"></div>\n    <div class="btn-row"><button class="btn primary" data-a="mgrUnlock">دخول</button><button class="btn" data-a="closeModal">إلغاء</button></div>`,
    ),
    s("#mpw").addEventListener("keydown", (t) => {
      "Enter" === t.key && Pt.mgrUnlock();
    }));
}
const Pt = {
  closeModal: () => It(),
  modalBg: (t, a, e) => {
    e.target === a && It();
  },
  confirmOk: () => {
    const t = Lt;
    ((Lt = null), It(), t && t());
  },
  unlock: () => {
    const t = s("#pw").value;
    if (y(t) === P.pass) {
      mt = !0;
      const t = _t;
      ((_t = null), It(), t && t());
    } else (x("كلمة السر غلط"), (s("#pw").value = ""), s("#pw").focus());
  },
  mgrUnlock: () => {
    const t = s("#mpw").value;
    if (y(t) === P.pass) {
      const t = Et;
      ((Et = null), It(), t && t());
    } else (x("كلمة سر المدير غلط"), (s("#mpw").value = ""), s("#mpw").focus());
  },
};
let Bt = !1,
  qt = "",
  Nt = "unlock",
  Vt = "";
const Ht = t('<path d="M20 6H9l-5 6 5 6h11a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2z"/><path d="M12 10l4 4M16 10l-4 4"/>');
function Ut() {
  Bt || Ft(P.appPass ? "unlock" : "set");
}
function Ft(t) {
  ((Nt = t), (qt = ""), (Vt = ""), Gt("set" === t ? "عيّن كلمة سر الفتح للمحاسب" : "أدخل كلمة السر"));
}
function Rt() {
  const t = qt.length;
  if (!t) return '<i style="opacity:.25"></i><i style="opacity:.25"></i><i style="opacity:.25"></i><i style="opacity:.25"></i>';
  let a = "";
  for (let e = 0; e < t; e++) a += '<i class="on"></i>';
  return a;
}
function Gt(t) {
  const a = (t) => `<button data-a="pinKey" data-d="${t}">${t}</button>`;
  s("#modal-root").innerHTML =
    `<div class="lockscreen"><div class="lock-inner">\n    <div class="lock-logo"><img src="logo.png" alt=""></div>\n    <div class="lock-title">حاسبتي</div>\n    <div class="lock-sub" id="lsub">${t}</div>\n    <div class="lock-dots" id="ldots">${Rt()}</div>\n    <div class="lock-pad">\n      ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(a).join("")}\n      <button class="fn" data-a="pinOk" aria-label="دخول">${e.check}</button>\n      ${a(0)}\n      <button class="fn" data-a="pinDel" aria-label="مسح">${Ht}</button>\n    </div>\n  </div></div>`;
}
function Jt() {
  const t = s("#ldots");
  t && (t.innerHTML = Rt());
}
function Wt(t) {
  const a = s("#lsub");
  a && (a.textContent = t);
}
function Xt() {
  const t = s("#ldots");
  t && (t.classList.add("shake"), setTimeout(() => t.classList.remove("shake"), 400));
}
function Qt(t) {
  ((Bt = !0), (qt = ""), (Vt = ""), It(), St(), t && x(t));
}
function Yt() {
  const t = (P.extraTables || []).slice().sort((t, a) => t - a);
  let a = "";
  ((a = t.length
    ? '<div class="sec-head" style="margin-top:16px"><div><h2 style="font-size:16px">الطاولات الإضافية الحالية</h2></div><div class="ln"></div></div>\n      <div class="lines">' +
      t
        .map((t) => {
          const a = !!G(t);
          return `<div class="line"><div class="nm"><b>طاولة ${t}</b><small>${a ? "مشغولة — سكّر حسابها أول" : "فارغة"}</small></div>\n          <button class="btn danger sm" data-a="delTable" data-n="${t}"${a ? ' disabled style="opacity:.35"' : ""}>حذف</button></div>`;
        })
        .join("") +
      "</div>"
    : '<div class="msg" style="margin-top:14px;opacity:.7">ما في طاولات إضافية حالياً</div>'),
    jt(
      `<h2>طاولات إضافية</h2><div class="msg">اكتب رقم الطاولة الجديدة لإنشائها</div>\n    <div class="field"><input id="tnum" type="number" inputmode="numeric" class="ltr" placeholder="رقم" style="text-align:center;font-size:22px"></div>\n    <div class="btn-row"><button class="btn primary" data-a="addTableOk">إنشاء</button><button class="btn" data-a="closeModal">رجوع</button></div>\n    ${a}`,
    ));
}
((Pt.lockNow = () => {
  ((Bt = !1), (mt = !1), (ht = { name: "home" }), P.appPass ? Ut() : x("عيّن كلمة سر الفتح أول من الإعدادات"));
}),
  (Pt.pinKey = (t) => {
    qt.length >= 12 || ((qt += t.d), Jt(), "unlock" !== Nt || (y(qt) !== P.appPass && y(qt) !== P.pass) || Qt());
  }),
  (Pt.pinDel = () => {
    ((qt = qt.slice(0, -1)), Jt());
  }),
  (Pt.pinOk = () =>
    "unlock" === Nt
      ? y(qt) === P.appPass || y(qt) === P.pass
        ? Qt()
        : ((qt = ""), Jt(), void Xt())
      : Vt
        ? qt !== Vt
          ? ((Vt = ""), (qt = ""), Jt(), Xt(), Wt("ما تطابقت — عيّن كلمة السر من جديد"))
          : ((P.appPass = y(qt)), H(), void Qt("تم تعيين كلمة سر الفتح ✓"))
        : qt.length < 4
          ? ((qt = ""), Jt(), Xt(), Wt("٤ خانات على الأقل — عيّن كلمة السر"))
          : y(qt) === P.pass
            ? ((qt = ""), Jt(), Xt(), Wt("لازم تكون غير كلمة سر المدير"))
            : ((Vt = qt), (qt = ""), Jt(), Wt("أعد الإدخال للتأكيد"))),
  (Pt.changeAppPass = () => {
    Ot(() => {
      jt(
        '<h2>تغيير كلمة سر الفتح</h2>\n      <div class="msg">كلمة سر فتح التطبيق (خاصة بالمحاسب)</div>\n      <div class="field"><label>كلمة سر الفتح الجديدة</label><input id="ap1" type="password" inputmode="numeric"></div>\n      <div class="field"><label>تأكيد</label><input id="ap2" type="password" inputmode="numeric"></div>\n      <div class="btn-row"><button class="btn primary" data-a="changeAppPassOk">حفظ</button><button class="btn" data-a="closeModal">رجوع</button></div>',
      );
    }, "تغيير كلمة سر الفتح — المدير");
  }),
  (Pt.changeAppPassOk = () => {
    const t = s("#ap1").value,
      a = s("#ap2").value;
    return t.length < 4
      ? x("كلمة السر لازم تكون 4 خانات أو أكتر")
      : t !== a
        ? x("التأكيد مو مطابق")
        : y(t) === P.pass
          ? x("لازم تكون غير كلمة سر المدير")
          : ((P.appPass = y(t)), H(), It(), void x("تم تغيير كلمة سر الفتح ✓"));
  }),
  (Pt.adminGo = (t) => Dt(() => $t({ name: t.to }))),
  (Pt.back = (t) => {
    ("home" === t.to && (mt = !1), $t("report" === t.to ? { name: "report", sub: "days" } : { name: t.to }));
  }),
  (Pt.openTable = (t) => {
    ((mt = !1), (ht.q = ""), $t({ name: "table", n: +t.n, tab: "menu", cat: P.categories[0]?.id }));
  }),
  (Pt.addTable = () => {
    Yt();
  }),
  (Pt.addTableOk = () => {
    const t = Math.round(+s("#tnum").value);
    return t >= 1 && t <= 999
      ? t <= P.settings.tables || P.extraTables.includes(t)
        ? x("الطاولة موجودة أصلاً")
        : (P.extraTables.push(t), H(), Yt(), St(), void x(`تم إنشاء طاولة ${t} ✓`))
      : x("رقم غير صحيح");
  }),
  (Pt.delTable = (t) => {
    const a = +t.n;
    if (P.extraTables.includes(a)) {
      if (G(a)) return x("الطاولة مشغولة — سكّر حسابها أول");
      ((P.extraTables = P.extraTables.filter((t) => t !== a)), H(), Yt(), St(), x(`تم حذف طاولة ${a} ✓`));
    }
  }),
  (Pt.noteTable = () => {
    const t = G(ht.n);
    t &&
      jt(
        `<h2>ملاحظة طاولة ${ht.n}</h2>\n    <div class="field"><input id="tnote" value="${n(t.note || "")}" placeholder="اسم الزبون أو أي ملاحظة" maxlength="60"></div>\n    <div class="btn-row"><button class="btn primary" data-a="noteSave">حفظ</button>${t.note ? '<button class="btn danger" data-a="noteClear">مسح</button>' : ""}<button class="btn" data-a="closeModal">رجوع</button></div>`,
      );
  }),
  (Pt.noteSave = () => {
    const t = G(ht.n);
    t && ((t.note = s("#tnote").value.trim()), H(), It(), St(!0));
  }),
  (Pt.noteClear = () => {
    const t = G(ht.n);
    t && (delete t.note, H(), It(), St(!0));
  }),
  (Pt.transferTable = () => {
    const t = ht.n;
    G(t) &&
      jt(
        `<h2>نقل طاولة ${t}</h2><div class="msg">اكتب رقم الطاولة الجديدة (لازم تكون فاضية)<br>الحساب بينتقل معه وبتتسكّر الطاولة القديمة</div>\n    <div class="field"><input id="tto" type="number" inputmode="numeric" class="ltr" placeholder="رقم الطاولة الجديدة" style="text-align:center;font-size:22px"></div>\n    <div class="btn-row"><button class="btn primary" data-a="transferOk">نقل</button><button class="btn" data-a="closeModal">رجوع</button></div>`,
      );
  }),
  (Pt.transferOk = () => {
    const t = ht.n,
      a = Math.round(+s("#tto").value);
    if (!(a >= 1 && a <= 999)) return x("رقم غير صحيح");
    if (a === t) return x("نفس الطاولة");
    if (G(a)) return x(`طاولة ${a} مشغولة — اختر طاولة فاضية`);
    if (!(a <= P.settings.tables || P.extraTables.includes(a))) return x(`طاولة ${a} مو موجودة — أنشئها أولاً من الرئيسية`);
    ((P.tables[a] = P.tables[t]),
      delete P.tables[t],
      H(),
      It(),
      $t({ name: "table", n: a, tab: "order", cat: P.categories[0]?.id }),
      x(`انتقلت من ${t} إلى ${a} ✓`));
  }),
  (Pt.setCat = (t) => {
    ((ht.cat = t.id), (ht.tab = "menu"), (ht.q = ""), St(!1));
  }),
  (Pt.setTab = (t) => {
    ((ht.tab = t.tab), St());
  }),
  (Pt.setSub = (t) => {
    ((ht.sub = t.s), St());
  }),
  (Pt.addItem = (t) => {
    const a = Y(t.id);
    if (!a) return;
    const e = ht.n,
      s = (P.tables[e] ||= { openedAt: Date.now(), lines: [], discount: 0 }),
      n = a.id + "@" + a.price + "@";
    let i = s.lines.find((t) => t.k === n);
    if (
      (i || ((i = { k: n, itemId: a.id, catId: a.catId, ar: a.ar, en: a.en, price: a.price, note: "", sent: 0, pending: 0 }), s.lines.push(i)),
      i.pending++,
      H(),
      St(!0),
      navigator.vibrate)
    )
      try {
        navigator.vibrate(15);
      } catch {}
  }),
  (Pt.pendInc = (t) => {
    const a = G(ht.n)?.lines.find((a) => a.k === t.k);
    a && (a.pending++, H(), St(!0));
  }),
  (Pt.pendDec = (t) => {
    const a = G(ht.n)?.lines.find((a) => a.k === t.k);
    a && (a.pending--, X(ht.n), H(), St(!0));
  }));
const Kt = ["سادة", "وسط", "حلوة", "زيادة سكر", "بدون سكر", "سخن زيادة", "بارد"];
function Zt(t, a) {
  const e = G(ht.n);
  if (!e) return void It();
  const s = e.lines.find((a) => a.k === t);
  if (!s || !s.pending) return (It(), x("الملاحظة بس للطلب الجديد قبل الإرسال للبار"));
  const n = s.pending;
  s.pending = 0;
  const i = s.itemId + "@" + s.price + "@" + (a || "");
  let l = e.lines.find((t) => t.k === i);
  (l || ((l = { k: i, itemId: s.itemId, catId: s.catId, ar: s.ar, en: s.en, price: s.price, note: a || "", sent: 0, pending: 0 }), e.lines.push(l)),
    (l.pending += n),
    (l.note = a || ""),
    X(ht.n),
    H(),
    It(),
    St(!0));
}
((Pt.lineNote = (t) => {
  const a = G(ht.n)?.lines.find((a) => a.k === t.k);
  a &&
    jt(
      `<h2>ملاحظة — ${n(a.ar)}</h2><div class="msg">اختار ملاحظة أو اكتب وحدة، بتنطبع جنب الصنف بإيصال البار.</div>\n    <div class="note-chips">${Kt.map((e) => `<button class="note-chip${a.note === e ? " on" : ""}" data-a="setLineNote" data-k="${n(t.k)}" data-v="${n(e)}">${e}</button>`).join("")}</div>\n    <div class="field" style="margin-top:12px"><label>أو اكتب ملاحظة خاصة</label><input id="ln_custom" value="${n(a.note || "")}" placeholder="مثلاً: بدون حليب"></div>\n    <div class="btn-row"><button class="btn primary" data-a="setLineNoteCustom" data-k="${n(t.k)}">حفظ</button>${a.note ? `<button class="btn" data-a="setLineNote" data-k="${n(t.k)}" data-v="">بدون ملاحظة</button>` : ""}<button class="btn" data-a="closeModal">رجوع</button></div>`,
    );
}),
  (Pt.setLineNote = (t) => Zt(t.k, t.v || "")),
  (Pt.setLineNoteCustom = (t) => Zt(t.k, (s("#ln_custom").value || "").trim())),
  (Pt.sendBar = () => {
    const t = ht.n,
      a = G(t);
    if (!a) return;
    const e = a.lines.filter((t) => t.pending > 0);
    if (!e.length) return;
    const s = e.filter((t) => !tt(t.catId)).map((t) => ({ ar: t.ar + (t.note ? ` (${t.note})` : ""), qty: t.pending }));
    if (
      (a.lines.forEach((t) => {
        ((t.sent += t.pending), (t.pending = 0));
      }),
      H(),
      St(!0),
      s.length)
    ) {
      const e = { no: ++P.counters.ticket, table: t, at: Date.now(), items: s, note: a.note || "" };
      (x("انبعت الطلب للبار ✓"), pt.print({ kind: "bar", ticket: e }));
    } else x("انرحل الطلب ✓ (بدون طباعة للبار)");
  }),
  (Pt.cancelSent = (t) => {
    const a = ht.n,
      e = G(a)?.lines.find((a) => a.k === t.k);
    e &&
      Ot(() => {
        ((ta = 1),
          (aa = e.sent),
          jt(
            `<h2>إلغاء صنف</h2><div class="msg"><b style="color:var(--text);font-size:17px">${n(e.ar)}</b><br>انبعت للبار: ${e.sent}</div>\n      <div style="display:flex;justify-content:center;margin-bottom:6px"><div class="stepper" style="gap:14px">\n        <button data-a="cqDec">−</button><span style="font-size:22px" id="cq">${ta}</span><button data-a="cqInc">+</button></div></div>\n      <div class="msg">رح تنطبع ورقة إلغاء للبار</div>\n      <div class="btn-row"><button class="btn danger" data-a="cqOk" data-k="${n(e.k)}">إلغاء الكمية</button><button class="btn" data-a="closeModal">رجوع</button></div>`,
          ));
      }, "إلغاء صنف — المدير");
  }));
let ta = 1,
  aa = 1;
function ea(t, a, e) {
  const s = W(a),
    n = Q(s.sent, s.discount),
    i = a.lines.filter((t) => t.sent > 0).map((t) => [t.ar, t.price, t.sent, t.catId]);
  return {
    no: P.counters.bill + 1,
    table: t,
    openedAt: a.openedAt,
    closedAt: Date.now(),
    paid: e,
    persons: a.persons || 1,
    lineCount: i.length,
    lines: i,
    sub: l(s.sent),
    discount: s.discount,
    tax1: n.tax1,
    tax2: n.tax2,
    r1: n.r1,
    r2: n.r2,
    total: n.final,
  };
}
function sa() {
  const t = ht.n,
    a = G(t);
  if (!a) return;
  a.persons = a.persons || 1;
  const s = ea(t, a, !1);
  jt(
    `<h2>فاتورة طاولة ${t}</h2>\n    <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:10px">\n      <span style="color:var(--muted)">عدد الأشخاص</span>\n      <div class="stepper" style="gap:12px"><button data-a="personsDec">−</button><span id="pc">${a.persons}</span><button data-a="personsInc">+</button></div>\n    </div>\n    ${bt({ kind: "bill", bill: { ...s, paid: !0 } })}\n    <div class="btn-row"><button class="btn primary" data-a="payPrintClose">${e.print}طباعة الفاتورة والدفع — إغلاق الطاولة</button></div>\n    <div class="btn-row" style="margin-top:8px"><button class="btn ghost" data-a="closeModal">رجوع للطاولة</button></div>`,
  );
}
function na() {
  jt(
    `<h2>انتهت النسخة التجريبية</h2>\n    <div class="msg">هي نسخة تجريبية مسموح فيها <b>${P.trialLimit}</b> فاتورة فقط، وخلصت.<br>للمتابعة بدون حدود تواصل مع المطوّر للنسخة الكاملة.</div>\n    <div class="btn-row"><button class="btn primary" data-a="closeModal">تمام</button></div>`,
  );
}
((Pt.cqInc = () => {
  ((ta = Math.min(aa, ta + 1)), (s("#cq").textContent = ta));
}),
  (Pt.cqDec = () => {
    ((ta = Math.max(1, ta - 1)), (s("#cq").textContent = ta));
  }),
  (Pt.cqOk = (t) => {
    const a = ht.n,
      e = G(a),
      s = e?.lines.find((a) => a.k === t.k);
    if (!s) return It();
    const n = Math.min(ta, s.sent);
    s.sent -= n;
    const i = Date.now();
    (P.day.cancels.push({ at: i, table: a, ar: s.ar, price: s.price, qty: n }),
      X(a),
      H(),
      It(),
      St(!0),
      x("تم الإلغاء"),
      pt.print({ kind: "cancel", ticket: { no: ++P.counters.ticket, table: a, at: i, items: [{ ar: s.ar, qty: n }] } }));
  }),
  (Pt.cancelAll = () => {
    const t = ht.n,
      a = G(t);
    a &&
      Ot(() => {
        zt(
          "إلغاء الطلب كامل",
          `متأكد بدك تلغي كل طلب <b>طاولة ${t}</b>؟<br>الطاولة رح تفضى وينطبع إلغاء للبار.`,
          "إي، ألغي الطلب",
          () => {
            const e = Date.now(),
              s = [];
            (a.lines
              .filter((t) => t.sent > 0)
              .forEach((a) => {
                (P.day.cancels.push({ at: e, table: t, ar: a.ar, price: a.price, qty: a.sent, whole: !0 }), s.push({ ar: a.ar, qty: a.sent }));
              }),
              delete P.tables[t],
              H(),
              $t({ name: "home" }),
              x(`انلغى طلب طاولة ${t}`),
              s.length && pt.print({ kind: "cancel", ticket: { no: ++P.counters.ticket, table: t, at: e, items: s } }));
          },
          !0,
        );
      }, "إلغاء الطلب — المدير");
  }),
  (Pt.discount = () => {
    const t = G(ht.n);
    t &&
      Ot(() => {
        const a = W(t);
        jt(
          `<h2>خصم على الفاتورة</h2><div class="msg">مجموع الطاولة: ${o(a.sent)}</div>\n    <div class="field"><label>قيمة الخصم (رقم، مو نسبة)</label><input id="disc" type="number" inputmode="decimal" class="ltr" value="${t.discount || ""}" placeholder="0" style="font-size:20px"></div>\n    <div class="btn-row"><button class="btn primary" data-a="discOk">تطبيق</button>${t.discount ? '<button class="btn danger" data-a="discClear">إلغاء الخصم</button>' : ""}<button class="btn" data-a="closeModal">رجوع</button></div>`,
        );
      }, "خصم — المدير");
  }),
  (Pt.discOk = () => {
    const t = G(ht.n),
      a = W(t),
      e = l(s("#disc").value);
    return isNaN(e) || e < 0
      ? x("رقم غير صحيح")
      : e > a.sent
        ? x("الخصم أكبر من المجموع")
        : ((t.discount = e), H(), It(), St(!0), void x(e ? `خصم ${d(e)} ✓` : "بدون خصم"));
  }),
  (Pt.discClear = () => {
    ((G(ht.n).discount = 0), H(), It(), St(!0));
  }),
  (Pt.bill = () => {
    const t = ht.n,
      a = G(t);
    if (!a) return;
    const e = W(a);
    if (!e.pendCount) return e.sent ? void sa() : x("ما في شي على الفاتورة");
    jt(
      `<h2>في أصناف ما انبعتت</h2><div class="msg">في <b>${e.pendCount}</b> صنف جديد لسا ما انبعت للبار. شو بدك تعمل فيهن؟</div>\n      <div class="btn-row" style="flex-direction:column"><button class="btn primary" data-a="sendThenBill">إرسال للبار ثم الفاتورة</button>\n      <button class="btn danger" data-a="dropPendThenBill">حذفهن وتخريج الفاتورة</button><button class="btn" data-a="closeModal">رجوع</button></div>`,
    );
  }),
  (Pt.sendThenBill = () => {
    It();
    const t = P.settings.printPreview;
    (Pt.sendBar(), t ? (Tt = () => setTimeout(sa, 50)) : sa());
  }),
  (Pt.dropPendThenBill = () => {
    const t = ht.n;
    (G(t).lines.forEach((t) => (t.pending = 0)), X(t), H(), It(), St(!0), G(t) && sa());
  }),
  (Pt.personsInc = () => {
    const t = G(ht.n);
    t && ((t.persons = (t.persons || 1) + 1), H(), sa());
  }),
  (Pt.personsDec = () => {
    const t = G(ht.n);
    t && ((t.persons = Math.max(1, (t.persons || 1) - 1)), H(), sa());
  }),
  (Pt.printBill = () => {
    const t = ht.n,
      a = G(t);
    if (!a) return;
    const e = ea(t, a, !0);
    (It(),
      pt.print({ kind: "bill", bill: e }).then(() => {
        P.settings.printPreview ? (Tt = () => setTimeout(sa, 50)) : sa();
      }));
  }),
  (Pt.payClose = () => {
    const t = ht.n,
      a = G(t);
    if (!a) return It();
    if (D() && E() <= 0) return (It(), na());
    const e = ea(t, a, !0);
    ((P.counters.bill = e.no), P.day.bills.push(e), delete P.tables[t], D() && (P.trialUsed = (P.trialUsed || 0) + 1), H(), It(), $t({ name: "home" }));
    const s = D() ? ` · متبقي ${E()} فاتورة تجريبية` : "";
    x(`تم إغلاق طاولة ${t} — ${d(e.total)} ${P.settings.currency}${s}`);
  }),
  (Pt.payPrintClose = () => {
    const t = ht.n,
      a = G(t);
    if (!a) return It();
    if (D() && E() <= 0) return (It(), na());
    const e = ea(t, a, !0);
    ((P.counters.bill = e.no), P.day.bills.push(e), delete P.tables[t], D() && (P.trialUsed = (P.trialUsed || 0) + 1), H(), It(), $t({ name: "home" }));
    const s = D() ? ` · متبقي ${E()} فاتورة تجريبية` : "";
    (x(`تم الدفع وإغلاق طاولة ${t} — ${d(e.total)} ${P.settings.currency}${s}`), pt.print({ kind: "bill", bill: e }));
  }));
let ia = "star";
function la(t) {
  return t === P.day.id ? P.day : P.days.find((a) => a.id === t);
}
function da(t, a) {
  const e = la(t);
  return { dy: e, b: e && e.bills.find((t) => t.no === +a) };
}
function oa(t) {
  try {
    const a = JSON.parse(t),
      e = a?.data && "jouri" === a.app ? a.data : a;
    return O(e) ? { s: e, at: a.exportedAt || e.savedAt } : null;
  } catch {
    return null;
  }
}
function ra(t) {
  const a = oa(t);
  if (!a) return x("هاد الملف مو نسخة جوري صحيحة");
  const e = a.s.days.reduce((t, a) => t + a.bills.length, 0) + a.s.day.bills.length;
  zt(
    "استرجاع نسخة",
    `تاريخ النسخة: <b>${a.at ? b(a.at) : "غير معروف"}</b><br>${a.s.items.length} صنف · ${a.s.days.length} يومية · ${e} فاتورة<br><br>البيانات الحالية رح تنستبدل (وبينحفظ نسخة منها قبل).`,
    "استرجاع",
    async () => {
      await R("before-restore", !0);
      const t = P.rev,
        e = P.trialUsed || 0,
        s = P.trialLimit;
      ((P = a.s),
        (P.rev = t + 1),
        (P.counters ||= { bill: 0, ticket: 0 }),
        (P.tables ||= {}),
        at(),
        void 0 === P.trialLimit && (P.trialLimit = s),
        (P.trialUsed = Math.max(P.trialUsed || 0, e)),
        await U(),
        (mt = !1),
        $t({ name: "home" }),
        x("رجعت النسخة ✓"));
    },
  );
}
function ca() {
  return (
    !Bt ||
    (Ct()
      ? (It(), !0)
      : "report" === ht.name && ht.dayId
        ? ($t({ name: "report", sub: "days" }), !0)
        : "table" === ht.name && "order" === ht.tab
          ? ((ht.tab = "menu"), St(), !0)
          : "home" !== ht.name && ((mt = !1), $t({ name: "home" }), !0))
  );
}
async function pa() {
  (await U(), await R("auto"));
}
((Pt.stmtPick = () => {
  jt(
    `<h2>اختار المادة</h2><div class="field"><input id="stmtSearch" type="search" placeholder="🔎 مثلاً: قهوة تركية" autocomplete="off"></div>
    <div class="card" id="stmtList" style="max-height:50vh;overflow:auto">${stmtListHtml("")}</div>
    <div class="btn-row"><button class="btn" data-a="closeModal">رجوع</button></div>`,
  );
}),
  (Pt.stmtSet = (t) => {
    (Object.assign((ht.stmt ||= stmtDefaults()), { item: t.v, group: !!t.g }), It(), St());
  }),
  (Pt.stmtRange = (t) => {
    const q = (ht.stmt ||= stmtDefaults()),
      today = bizDay(Date.now()),
      at = (y, m, day) => dayKey(new Date(y, m, day, 12)),
      [y, m, day] = today.split("-").map(Number);
    "today" === t.r
      ? (q.from = q.to = today)
      : "week" === t.r
        ? ((q.from = at(y, m - 1, day - 6)), (q.to = today))
        : "month" === t.r
          ? ((q.from = at(y, m - 1, 1)), (q.to = today))
          : ((q.from = at(y, m - 2, 1)), (q.to = at(y, m - 1, 0)));
    St(!0);
  }),
  (Pt.stmtPrint = () => {
    pt.print({ kind: "item", stmt: itemStmt(ht.stmt) });
  }),
  (Pt.stmtShare = () => {
    const r = itemStmt(ht.stmt),
      cur = P.settings.currency,
      hr = "————————————\n";
    let txt = `${P.settings.name}\nكشف مادة: ${r.title}\nمن ${keyLabel(r.from)} إلى ${keyLabel(r.to)}\n${hr}`;
    ((txt += `الكمية المباعة: ${d(r.qty)}\nالمبلغ: ${d(r.amount)} ${cur}\nعدد الفواتير: ${r.bills}\n`),
      r.disc && (txt += `حصتها من الخصومات: ${d(r.disc)} ${cur}\nالصافي بعد الخصم: ${d(r.net)} ${cur}\n`),
      r.group && (txt += hr + r.kindList.map((x) => `• ${x.name} ×${d(x.qty)} = ${d(x.amount)} ${cur}\n`).join("")),
      !r.group && r.priceList.length > 1 && (txt += hr + r.priceList.map((x) => `• سعر ${d(x.price)} ×${d(x.qty)} = ${d(x.amount)} ${cur}\n`).join("")),
      (txt += hr + r.rows.map((x) => `${x.label}: ×${d(x.qty)} = ${d(x.amount)} ${cur}\n`).join("")),
      shareText("كشف مادة", txt));
  }),
  document.addEventListener("change", (t) => {
    const id = t.target && t.target.id;
    if (("st_from" !== id && "st_to" !== id) || !ht.stmt) return;
    (t.target.value && (ht.stmt["st_from" === id ? "from" : "to"] = t.target.value), St(!0));
  }),
  document.addEventListener("input", (t) => {
    t.target && "stmtSearch" === t.target.id && (s("#stmtList").innerHTML = stmtListHtml(t.target.value));
  }));
((Pt.catEdit = (t) => {
  const s = t.new ? null : K(t.id);
  ((ia = s?.icon || "star"),
    jt(
      `<h2>${s ? "تعديل القسم" : "قسم جديد"}</h2>\n    <div class="field"><label>اسم القسم (عربي)</label><input id="c_ar" value="${n(s?.ar || "")}"></div>\n    <div class="field"><label>الاسم بالإنكليزي (اختياري)</label><input id="c_en" class="ltr" value="${n(s?.en || "")}"></div>\n    <div class="field"><label>الأيقونة</label><div class="icons-pick">${Object.keys(
        a,
      )
        .map((t) => `<button class="${t === ia ? "active" : ""}" data-a="pickIcon" data-k="${t}">${a[t]}</button>`)
        .join(
          "",
        )}</div></div>\n    <label class="check"><input type="checkbox" id="c_nobar" ${s?.noBar ? "checked" : ""}> ما ينطبع للبار (مثل الخدمات والأراكيل)</label>\n    <div class="btn-row"><button class="btn primary" data-a="catSave" data-id="${s?.id || ""}">حفظ</button>${s ? `<button class="btn danger" data-a="catDel" data-id="${s.id}">${e.trash}حذف</button>` : ""}<button class="btn" data-a="closeModal">رجوع</button></div>\n    ${s ? `<div class="btn-row"><button class="btn sm" data-a="catMove" data-id="${s.id}" data-d="-1">${e.back.replace("M9 6l6 6-6 6", "M15 6l-6 6 6 6")}قبل</button><button class="btn sm" data-a="catMove" data-id="${s.id}" data-d="1">بعد${e.back}</button></div>` : ""}`,
    ));
}),
  (Pt.pickIcon = (t, a) => {
    ((ia = t.k), a.parentNode.querySelectorAll("button").forEach((t) => t.classList.toggle("active", t === a)));
  }),
  (Pt.catSave = (t) => {
    const a = s("#c_ar").value.trim(),
      e = s("#c_en").value.trim(),
      n = !!s("#c_nobar") && s("#c_nobar").checked;
    if (!a) return x("اكتب اسم القسم");
    if (t.id) Object.assign(K(t.id), { ar: a, en: e, icon: ia, noBar: n });
    else {
      const t = i();
      (P.categories.push({ id: t, ar: a, en: e, icon: ia, noBar: n }), (ht.cat = t));
    }
    (H(), It(), St(), x("انحفظ ✓"));
  }),
  (Pt.catMove = (t) => {
    const a = P.categories.findIndex((a) => a.id === t.id),
      e = a + +t.d;
    e < 0 || e >= P.categories.length || (([P.categories[a], P.categories[e]] = [P.categories[e], P.categories[a]]), H(), St());
  }),
  (Pt.catDel = (t) => {
    const a = K(t.id),
      e = P.items.filter((a) => a.catId === t.id).length;
    zt(
      "حذف القسم",
      `رح ينحذف قسم <b>${n(a.ar)}</b>${e ? ` مع <b>${e}</b> صنف جواته` : ""}. الفواتير القديمة ما بتتأثر.`,
      "حذف",
      () => {
        ((P.categories = P.categories.filter((a) => a.id !== t.id)),
          (P.items = P.items.filter((a) => a.catId !== t.id)),
          (ht.cat = P.categories[0]?.id),
          H(),
          St(),
          x("انحذف القسم"));
      },
      !0,
    );
  }),
  (Pt.itemEdit = (t) => {
    const a = t.new ? null : Y(t.id);
    jt(
      `<h2>${a ? "تعديل صنف" : "صنف جديد"}</h2>\n    <div class="field"><label>اسم الصنف (عربي)</label><input id="i_ar" value="${n(a?.ar || "")}"></div>\n    <div class="field"><label>الاسم بالإنكليزي (اختياري)</label><input id="i_en" class="ltr" value="${n(a?.en || "")}"></div>\n    <div class="field"><label>السعر (${n(P.settings.currency)})</label><input id="i_price" type="number" inputmode="decimal" class="ltr" value="${a ? a.price : ""}" style="font-size:20px"></div>\n    <div class="field"><label>القسم</label><select id="i_cat">${P.categories.map((t) => `<option value="${t.id}" ${(a?.catId || ht.cat) === t.id ? "selected" : ""}>${n(t.ar)}</option>`).join("")}</select></div>\n    <label class="check"><input type="checkbox" id="i_feat" ${a?.feat ? "checked" : ""}> ★ الأكثر طلباً</label>\n    <label class="check"><input type="checkbox" id="i_act" ${!a || a.active ? "checked" : ""}> متوفر (بيظهر بالطلبات)</label>\n    <div class="btn-row"><button class="btn primary" data-a="itemSave" data-id="${a?.id || ""}">حفظ</button>${a ? `<button class="btn danger" data-a="itemDel" data-id="${a.id}">${e.trash}حذف</button>` : ""}<button class="btn" data-a="closeModal">رجوع</button></div>\n    ${a ? '<p class="hint">تغيير السعر بيطبق على الطلبات الجديدة، والطلبات المفتوحة بتضل على سعرها.</p>' : ""}`,
    );
  }),
  (Pt.itemSave = (t) => {
    const a = s("#i_ar").value.trim(),
      e = s("#i_en").value.trim(),
      n = l(s("#i_price").value),
      d = s("#i_cat").value;
    if (!a) return x("اكتب اسم الصنف");
    if (!(n >= 0) || "" === s("#i_price").value) return x("اكتب السعر");
    const o = { ar: a, en: e, price: n, catId: d, feat: s("#i_feat").checked, active: s("#i_act").checked };
    (t.id ? Object.assign(Y(t.id), o) : P.items.push({ id: i(), ...o }), (ht.cat = d), H(), It(), St(!0), x("انحفظ ✓"));
  }),
  (Pt.itemDel = (t) => {
    const a = Y(t.id);
    zt(
      "حذف صنف",
      `متأكد بدك تحذف <b>${n(a.ar)}</b>؟`,
      "حذف",
      () => {
        ((P.items = P.items.filter((a) => a.id !== t.id)), H(), St(!0), x("انحذف"));
      },
      !0,
    );
  }),
  (Pt.moveItem = (t) => {
    const a = Y(t.id),
      e = P.items.filter((t) => t.catId === a.catId),
      s = e.indexOf(a),
      n = e[s + +t.d];
    if (!n) return;
    const i = P.items.indexOf(a),
      l = P.items.indexOf(n);
    (([P.items[i], P.items[l]] = [P.items[l], P.items[i]]), H(), St(!0));
  }),
  (Pt.openDay = (t) => $t({ name: "report", sub: "days", dayId: t.id })),
  (Pt.viewBill = (t) => {
    const { b: a } = da(t.day, t.no);
    if (!a) return;
    const s = `<div class="btn-row" style="margin-top:8px">\n      <button class="btn" data-a="editBill" data-day="${t.day}" data-no="${a.no}">${e.discount}خصم / تصحيح</button>\n      ${a.voided ? `<button class="btn" data-a="unvoidBill" data-day="${t.day}" data-no="${a.no}">${e.reset}تراجع عن الإلغاء</button>` : `<button class="btn danger" data-a="voidBill" data-day="${t.day}" data-no="${a.no}">${e.ban}إلغاء الفاتورة</button>`}\n    </div>`;
    vt(
      { kind: "bill", bill: a },
      `<button class="btn" data-a="reprint" data-day="${t.day}" data-no="${a.no}">${e.print}إعادة طباعة</button><button class="btn primary" data-a="closeModal">تم</button></div>${s}<div class="btn-row">`,
    );
  }),
  (Pt.voidBill = (t) => {
    const { b: a } = da(t.day, t.no);
    a &&
      zt(
        "إلغاء الفاتورة",
        `رح تنشال فاتورة <b>${a.no}</b> (${d(a.total)}) من صافي المبيع، بس بتبقى مسجّلة بالكشف كـ"ملغاة".`,
        "إلغاء الفاتورة",
        () => {
          ((a.voided = !0), (a.voidedAt = Date.now()), H(), It(), St(!0), x("تم إلغاء الفاتورة"));
        },
        !0,
      );
  }),
  (Pt.unvoidBill = (t) => {
    const { b: a } = da(t.day, t.no);
    a && (delete a.voided, delete a.voidedAt, H(), It(), St(!0), x("رجعت الفاتورة"));
  }),
  (Pt.editBill = (t) => {
    const { b: a } = da(t.day, t.no);
    a &&
      jt(
        `<h2>تصحيح فاتورة ${a.no}</h2><div class="msg">المجموع قبل الخصم: ${d(a.sub)} ${n(P.settings.currency)}</div>\n    <div class="field"><label>قيمة الخصم (رقم)</label><input id="ebd" type="number" inputmode="decimal" class="ltr" value="${a.discount || ""}" placeholder="0" style="font-size:20px"></div>\n    <div class="btn-row"><button class="btn primary" data-a="editBillOk" data-day="${t.day}" data-no="${a.no}">حفظ</button><button class="btn" data-a="closeModal">رجوع</button></div>`,
      );
  }),
  (Pt.editBillOk = (t) => {
    const { b: a } = da(t.day, t.no);
    if (!a) return It();
    const e = l(s("#ebd").value);
    if (isNaN(e) || e < 0) return x("رقم غير صحيح");
    if (e > a.sub) return x("الخصم أكبر من المجموع");
    const n = Q(a.sub, e);
    ((a.discount = e),
      (a.tax1 = n.tax1),
      (a.tax2 = n.tax2),
      (a.r1 = n.r1),
      (a.r2 = n.r2),
      (a.total = n.final),
      (a.edited = !0),
      H(),
      It(),
      St(!0),
      x("تم التصحيح ✓"));
  }),
  (Pt.reprint = (t) => {
    const a = (t.day === P.day.id ? P.day : P.days.find((a) => a.id === t.day)).bills.find((a) => a.no === +t.no);
    (It(), pt.print({ kind: "bill", bill: a }));
  }),
  (Pt.printDay = (t) => {
    const a = t.day === P.day.id ? P.day : P.days.find((a) => a.id === t.day);
    pt.print({ kind: "day", day: a });
  }),
  (Pt.addExpense = () => {
    jt(
      '<h2>مصروف / سحب من الصندوق</h2><div class="msg">سجّل أي مبلغ بيطلع من الدرج (مشتريات، سلفة، فراطة...) مشان الصندوق يطابق الكاش.</div>\n    <div class="field"><label>المبلغ</label><input id="exAmt" type="number" inputmode="numeric" class="ltr" placeholder="0" style="text-align:center;font-size:20px"></div>\n    <div class="field"><label>السبب / ملاحظة</label><input id="exNote" type="text" placeholder="مثلاً: مشتريات، سلفة موظف..."></div>\n    <div class="btn-row"><button class="btn primary" data-a="addExpenseOk">حفظ</button><button class="btn" data-a="closeModal">رجوع</button></div>',
    );
  }),
  (Pt.addExpenseOk = () => {
    const t = Math.round(+s("#exAmt").value),
      a = (s("#exNote").value || "").trim();
    if (!(t > 0)) return x("اكتب مبلغ صحيح");
    ((P.day.expenses ||= []).push({ id: i(), amount: t, note: a, at: Date.now() }), H(), It(), St(), x(`تسجّل مصروف ${d(t)} ✓`));
  }),
  (Pt.delExpense = (t) => {
    Ot(() => {
      ((P.day.expenses = (P.day.expenses || []).filter((a) => a.id !== t.id)), H(), St(), x("تم حذف المصروف"));
    }, "حذف مصروف — المدير");
  }),
  (Pt.shareDay = (t) => {
    const a = "live" === t.day ? P.day : P.days.find((a) => a.id === t.day) || P.day,
      e = et(a),
      s = P.settings.currency;
    let n = `${P.settings.name}\nكشف الوردية\n`;
    ((n += `من: ${b(a.openedAt)}\nلـ: ${a.closedAt ? b(a.closedAt) : "الآن"}\n`),
      (n += "————————————\n"),
      (n += `صافي المبيع: ${d(e.total)} ${s}\n`),
      (n += `عدد الفواتير: ${e.bills}\n`),
      e.tax && (n += `منها ضرايب: ${d(e.tax)} ${s}\n`),
      e.expenses && (n += `المصروفات: ${d(e.expenses)} ${s}\n`),
      (n += `صافي الصندوق: ${d(e.drawer)} ${s}\n`),
      e.voided && (n += `فواتير ملغاة: ${e.voided} (${d(e.voidedVal)})\n`),
      (n += "————————————\n"),
      e.itemList.length &&
        ((n += `تفصيل الأصناف (${e.itemList.length}):\n`),
        e.itemList.forEach((t) => (n += `• ${t.ar} ×${t.qty} = ${d(t.amount)} ${s}\n`)),
        (n += "————————————\n")),
      shareText("كشف الوردية", n));
  }),
  (Pt.closeDay = () => {
    const t = Object.keys(P.tables);
    if (t.length)
      return jt(
        `<h2>في طاولات مفتوحة</h2><div class="msg">لازم تسكّر كل الطاولات قبل إنهاء الوردية.<br>المفتوحة: <b>${t.join("، ")}</b></div><div class="btn-row"><button class="btn primary" data-a="closeModal">تمام</button></div>`,
      );
    const a = et(P.day);
    zt(
      "إنهاء الوردية",
      `صافي المبيع: <b>${o(a.total)}</b>${a.expenses ? `<br>المصروفات: <b>${o(a.expenses)}</b>` : ""}<br>صافي الصندوق: <b style="color:var(--gold-l);font-size:20px">${o(a.drawer)}</b><br>${a.bills} فاتورة<br><br>بعد الإنهاء البرنامج بيوقف لحتى تضغط «بدء وردية جديدة»، وبينطبع كشف الوردية.`,
      "إنهاء الوردية",
      async () => {
        P.day.closedAt = Date.now();
        const t = P.day;
        (P.days.push(t),
          (P.day = T()),
          (P.shiftOpen = !1),
          H(),
          await U(),
          await R("close", !0),
          St(),
          x("انتهت الوردية ✓ وانحفظت نسخة"),
          pt.print({ kind: "day", day: t }));
      },
    );
  }),
  (Pt.startShift = () => {
    ((P.day = T()), (P.shiftOpen = !0), H(), St(), x("بدأت وردية جديدة ✓"));
  }),
  (Pt.exportBackup = async () => {
    await U();
    const t = `jouri-backup-${v()}.json`,
      a = F("export");
    try {
      if (k) {
        try {
          await A.write("JouriBackups/" + t, a, "DOCUMENTS");
        } catch {}
        await A.write(t, a, "CACHE");
        const e = await A.uri(t, "CACHE");
        await M.Share.share({ title: "نسخة جوري الاحتياطية", text: t, files: [e], dialogTitle: "وين بدك تحفظ النسخة؟" });
      } else {
        const e = document.createElement("a");
        ((e.href = URL.createObjectURL(new Blob([a], { type: "application/json" }))),
          (e.download = t),
          e.click(),
          setTimeout(() => URL.revokeObjectURL(e.href), 4e3));
      }
      x("النسخة جاهزة ✓");
    } catch (t) {
      String(t?.message || t).match(/cancel/i) || (console.error(t), x("صار خطأ بسحب النسخة"));
    }
  }),
  (Pt.importBackup = () => {
    const t = s("#importFile");
    ((t.value = ""),
      (t.onchange = () => {
        const a = t.files[0];
        if (!a) return;
        const e = new FileReader();
        ((e.onload = () => ra(e.result)), (e.onerror = () => x("ما قدرت إقرأ الملف")), e.readAsText(a));
      }),
      t.click());
  }),
  (Pt.copyBackupText = async () => {
    await U();
    const t = F("clipboard");
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error("no clipboard");
      (await navigator.clipboard.writeText(t), x("تم نسخ النسخة عالحافظة ✓ الصقها بأي تطبيق"));
    } catch {
      jt(
        `<h2>نص النسخة الاحتياطية</h2><div class="msg">اضغط مطوّل على النص، اختار الكل، وانسخ. بعدها الصقو بأي تطبيق مسموح واحفظو.</div>\n      <div class="field"><textarea rows="6" class="ltr" readonly onclick="this.select()" style="width:100%;font-size:11px">${n(t)}</textarea></div>\n      <div class="btn-row"><button class="btn primary" data-a="closeModal">تمام</button></div>`,
      );
    }
  }),
  (Pt.importText = () => {
    const t = s("#pasteBackup"),
      a = ((t && t.value) || "").trim();
    if (!a) return x("الصق نص النسخة أول");
    ra(a);
  }),
  (Pt.listBackups = async () => {
    const t = (await A.list("backups"))
      .map((t) => t.name)
      .filter((t) => t.endsWith(".json"))
      .sort()
      .reverse();
    jt(
      `<h2>النسخ التلقائية</h2>${
        t.length
          ? `<div class="card" style="max-height:55vh;overflow:auto">${t
              .map(
                (t) =>
                  `<button class="list-row" data-a="restoreAuto" data-f="${n(t)}"><div class="grow">${((t) => {
                    const a = t.match(/jouri-(.+)-(\d{8})-(\d{6})\.json/);
                    if (!a) return t;
                    const [, e, s, n] = a,
                      i = { auto: "تلقائية", close: "إغلاق يومية", "before-restore": "قبل استرجاع", "before-reset": "قبل تصفير" }[e] || e;
                    return `${s.slice(6, 8)}/${s.slice(4, 6)}/${s.slice(0, 4)} — ${n.slice(0, 2)}:${n.slice(2, 4)} <small>(${i})</small>`;
                  })(t)}</div>${e.back.replace("<svg", '<svg style="width:18px;height:18px;stroke:var(--muted);transform:scaleX(-1)"')}</button>`,
              )
              .join("")}</div>`
          : '<div class="msg">ما في نسخ تلقائية لسا — بتنعمل لما تطلع من التطبيق.</div>'
      }\n    <div class="btn-row"><button class="btn" data-a="closeModal">رجوع</button></div>`,
    );
  }),
  (Pt.restoreAuto = async (t) => {
    try {
      const a = await A.read("backups/" + t.f);
      (It(), ra(a));
    } catch {
      x("ما قدرت إفتح النسخة");
    }
  }),
  (Pt.resetApp = () => {
    jt(
      `<h2 style="color:var(--danger)">تصفير البرنامج</h2>\n    <div class="msg">رح تنمسح كل اليوميات والفواتير${Object.keys(P.tables).length ? " <b>والطاولات المفتوحة</b>" : ""}، وترقيم الفواتير بيرجع من 1.<br>المنيو والأسعار وكلمة السر بيضلوا.<br><br>قبل ما تصفّر، اسحب نسخة على الفلاشة:</div>\n    <div class="btn-row"><button class="btn" data-a="exportBackup">${e.share}سحب نسخة أولاً</button></div>\n    <div class="field" style="margin-top:12px"><label>للتأكيد اكتب كلمة: تصفير</label><input id="rs" placeholder="تصفير" style="text-align:center"></div>\n    <div class="btn-row"><button class="btn danger" data-a="resetOk">تصفير الآن</button><button class="btn" data-a="closeModal">رجوع</button></div>`,
    );
  }),
  (Pt.resetOk = async () => {
    if ("تصفير" !== s("#rs").value.trim()) return x('اكتب كلمة "تصفير" للتأكيد');
    (await U(),
      await R("before-reset", !0),
      (P.days = []),
      (P.day = T()),
      (P.tables = {}),
      (P.counters = { bill: 0, ticket: 0 }),
      H(),
      await U(),
      It(),
      (mt = !1),
      $t({ name: "home" }),
      x("تصفّر البرنامج وبلشنا من جديد ✓"));
  }),
  (Pt.testPrint = async () => {
    const t = s("#s_ip").value.trim();
    if (!t) return x("اكتب عنوان الطابعة");
    if (
      ((P.settings.printerIp = t), (P.settings.printerPort = +s("#s_port").value || 9100), (P.settings.printEnabled = !0), (s("#s_pon").checked = !0), H(), !k)
    )
      return vt({ kind: "test" });
    x("عم نطبع...");
    try {
      (await pt.send({ kind: "test" }), x("انبعتت للطابعة ✓"));
    } catch (a) {
      x("⚠ ما قدرت وصل للطابعة على " + t);
    }
  }),
  (Pt.changePass = () => {
    jt(
      '<h2>تغيير كلمة السر</h2>\n    <div class="field"><label>كلمة السر الحالية</label><input id="p0" type="password" inputmode="numeric"></div>\n    <div class="field"><label>كلمة السر الجديدة</label><input id="p1" type="password" inputmode="numeric"></div>\n    <div class="field"><label>تأكيد كلمة السر الجديدة</label><input id="p2" type="password" inputmode="numeric"></div>\n    <div class="btn-row"><button class="btn primary" data-a="passOk">تغيير</button><button class="btn" data-a="closeModal">رجوع</button></div>',
    );
  }),
  (Pt.passOk = () => {
    const t = s("#p0").value,
      a = s("#p1").value,
      e = s("#p2").value;
    return y(t) !== P.pass
      ? x("كلمة السر الحالية غلط")
      : a.length < 4
        ? x("كلمة السر لازم تكون 4 خانات أو أكتر")
        : a !== e
          ? x("التأكيد مو مطابق")
          : ((P.pass = y(a)), H(), It(), void x("تغيرت كلمة السر ✓"));
  }),
  (Pt.activate = () => {
    const t = (s("#actcode").value || "").trim().toUpperCase();
    if (!t) return x("اكتب كود التفعيل");
    t === L(C) ? ((P.license = { key: t, at: Date.now() }), H(), x("تم التفعيل ✓ النسخة كاملة"), St(!0)) : x("كود التفعيل غير صحيح");
  }),
  (Pt.saveSettings = () => {
    const t = Math.round(+s("#s_tables").value);
    if (!(t >= 1 && t <= 100)) return x("عدد الطاولات بين 1 و 100");
    const a = Object.keys(P.tables).filter((a) => +a > t);
    if (a.length) return x(`في طاولات مفتوحة أكبر من ${t}: ${a.join("، ")}`);
    Object.assign(P.settings, {
      name: s("#s_name").value.trim() || "جوري",
      tagline: s("#s_tag").value.trim(),
      footer: s("#s_footer").value.trim(),
      currency: s("#s_cur").value.trim() || "ل.س",
      tables: t,
      printPreview: s("#s_prev").checked,
      printerIp: s("#s_ip").value.trim(),
      printerPort: +s("#s_port").value || 9100,
      printEnabled: s("#s_pon").checked,
    });
    const e = s("#s_tax1"),
      n = s("#s_tax2");
    (e && (P.settings.taxConsume = Math.max(0, +e.value || 0)),
      n && (P.settings.taxAdmin = Math.max(0, +n.value || 0)),
      s("#s_taxon") && (P.settings.taxEnabled = s("#s_taxon").checked),
      s("#s_taxno") && (P.settings.taxNo = s("#s_taxno").value.trim()),
      s("#s_taxqr") && (P.settings.taxNoQr = s("#s_taxqr").checked),
      s("#s_taxname") && (P.settings.taxName = s("#s_taxname").value.trim()),
      s("#s_taxpos") && (P.settings.taxPos = s("#s_taxpos").value.trim()),
      s("#s_appno") && (P.settings.approvalNo = s("#s_appno").value.trim()),
      s("#s_cashier") && (P.settings.cashier = s("#s_cashier").value.trim()),
      H(),
      x("انحفظت الإعدادات ✓"),
      St(!0));
  }),
  document.addEventListener("click", (t) => {
    const a = t.target.closest("[data-a]");
    if (!a || a.disabled) return;
    const e = Pt[a.dataset.a];
    e && ("modalBg" !== a.dataset.a && t.stopPropagation(), e(a.dataset, a, t));
  }),
  document.addEventListener("input", (t) => {
    t.target && "menuSearch" === t.target.id && Mt();
  }),
  (async function () {
    (await V(),
      (C = await z()),
      St(),
      Ut(),
      k
        ? (M.App.addListener("backButton", () => {
            if (!Bt) return ((Bt = !1), void (M.App.minimizeApp ? M.App.minimizeApp() : M.App.exitApp()));
            ca() || (pa(), M.App.minimizeApp ? M.App.minimizeApp() : M.App.exitApp());
          }),
          M.App.addListener("pause", () => {
            ((Bt = !1), pa());
          }),
          M.App.addListener("appStateChange", (t) => {
            t.isActive ? Ut() : ((Bt = !1), pa());
          }))
        : (document.addEventListener("visibilitychange", () => {
            document.hidden ? ((Bt = !1), pa()) : Ut();
          }),
          window.addEventListener("beforeunload", () => {
            U();
          })),
      setInterval(() => R("auto"), 9e5));
  })());
