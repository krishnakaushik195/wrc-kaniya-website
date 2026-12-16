/* WRC Kaniya — site script
   Designed & Developed by Kaushik AI Labs — https://www.kaushikailabs.com */
(() => {
  "use strict";

  // Client contact details — replace with WRC's real WhatsApp number (country code, no +) and email.
  const CONFIG = {
    whatsapp: "910000000000",
    email: "hello@example.com",
  };

  document.documentElement.classList.add("js");
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  let lang = localStorage.getItem("wrc-lang") === "hi" ? "hi" : "en";

  /* ---------- Hindi copy (English lives in the HTML) ---------- */
  const HI = {
    "ribbon": "HESCO, देहरादून के सहयोग से · कनिया और 4 गाँवों की 50 महिलाओं के हाथों से बना",
    "nav.story": "हमारी कहानी", "nav.pantry": "उत्पाद", "nav.seasonal": "त्योहार और उपहार", "nav.women": "हमारी दीदियाँ", "nav.visit": "पता", "nav.order": "थोक ऑर्डर",
    "hero.eyebrow": "कनिया, रामनगर · 2019 से",
    "hero.title": "कॉर्बेट की तलहटी से, <em>पचास जोड़ी हाथों से बना।</em>",
    "hero.lead": "अचार, जैम, स्क्वैश और कुकीज़ — पूरी तरह जैविक, छोटे बैच में, और पूरी तरह कनिया व आसपास के चार गाँवों की महिलाओं द्वारा बनाए गए। ख़रीद, उत्पादन, हिसाब और बिक्री — सब वही करती हैं। हर डिब्बा उनका अपना है।",
    "hero.cta1": "उत्पाद देखें", "hero.cta2": "उनकी कहानी पढ़ें",
    "stat.trained": "महिलाओं को प्रशिक्षण", "stat.founders": "ने मिलकर संगठन बनाया", "stat.working": "महिलाएँ आज साथ काम करती हैं", "stat.villages": "गाँव, एक केंद्र",
    "story.kicker": "पहला अध्याय",
    "story.title": "पट्टे की ज़मीन पर शुरू हुआ केंद्र, <em>मेहनत से बना स्थायी।</em>",
    "story.photo": "रामनगर (नैनीताल) में एक प्रशिक्षण कार्यक्रम में WRC की महिलाएँ।",
    "story.p1": "पद्म भूषण डॉ. अनिल जोशी द्वारा स्थापित HESCO के मार्गदर्शन में, महिला संसाधन केंद्र (WRC) 2019 से रामनगर में कनिया ग्रामीण-शहरी जुड़ाव (Rural–Urban Connect) पहल के माध्यम से महिलाओं के आर्थिक सशक्तिकरण और उद्यमिता के लिए काम कर रहा है।",
    "story.quote": "पाँच वर्षों में, पट्टे की ज़मीन पर शुरू हुए इस केंद्र को महिलाओं की मेहनत और लगन के कारण HESCO ने स्थायी बना दिया है।",
    "tl.1h": "शुरुआत", "tl.1p": "HESCO की ग्रामीण-शहरी जुड़ाव पहल के तहत कनिया में WRC की शुरुआत।",
    "tl.2h": "महिलाओं को प्रशिक्षण", "tl.2p": "खाद्य प्रसंस्करण, स्वच्छता, पैकेजिंग और उद्यम कौशल।",
    "tl.3h": "आगे आईं", "tl.3p": "बारह महिलाओं ने आगे बढ़कर अपना संगठन बनाया।",
    "tl.4h": "पाँच गाँव", "tl.4p": "कनिया और आसपास के 4 गाँवों की महिलाएँ अब साथ काम करती हैं।",
    "tl.5h": "स्थायी घर", "tl.5p": "पट्टे पर शुरू हुआ केंद्र अब HESCO द्वारा स्थायी।",
    "run.kicker": "कौन क्या करता है?", "run.title": "WRC में <em>सब कुछ महिलाएँ ही करती हैं।</em>",
    "run.1h": "ख़रीद", "run.1p": "स्थानीय पहाड़ी खेतों से ताज़े फल, मसाले और फूल।",
    "run.2h": "उत्पादन", "run.2p": "हर अचार, जैम और कुकी साफ़-सुथरे छोटे बैच में।",
    "run.3h": "हिसाब-किताब", "run.3p": "स्टॉक, ऑर्डर और खाते सदस्य स्वयं संभालती हैं।",
    "run.4h": "मार्केटिंग", "run.4p": "होटलों से लेकर कॉर्बेट के पर्यटकों तक — बिक्री भी वही करती हैं।",
    "pantry.kicker": "हमारे उत्पाद", "pantry.title": "पूरी तरह जैविक, <em>सीधे पहाड़ों से।</em>",
    "pantry.lead": "पसंद की चीज़ें टोकरी में डालें और WhatsApp पर एक ही बार में पूछताछ भेजें। हम उपलब्धता, पैक साइज़ और दाम बताएँगे।",
    "f.all": "सभी", "f.pickle": "अचार", "f.jam": "जैम", "f.squash": "स्क्वैश", "f.cookie": "कुकीज़", "f.festive": "त्योहार और उपहार",
    "pantry.note": "मौसम के साथ उत्पाद बदलते हैं — इस महीने क्या ताज़ा है, हमसे पूछें।",
    "seas.kicker": "पूरे साल", "seas.title": "मौसमी ख़ास, <em>उत्सवों के लिए।</em>",
    "seas.1t": "होली · फ़रवरी–मार्च", "seas.1h": "हर्बल होली रंग",
    "seas.1p": "हल्दी, गेंदे के फूल और अन्य प्राकृतिक चीज़ों से बना त्वचा के अनुकूल गुलाल — हाथ से सुखाया और छाना गया। जूट बैग में पैक।",
    "seas.2t": "दिवाली · अक्टूबर–नवंबर", "seas.2h": "दिवाली गिफ़्ट हैम्पर",
    "seas.2p": "हाथ से पेंट की गई ऐपण थाली, दीये और पैंट्री हैम्पर। थाली सेट ₹650 से। कॉर्पोरेट ऑर्डर का स्वागत है।",
    "seas.3t": "शादियाँ · पूरे साल", "seas.3h": "शादी के रिटर्न गिफ़्ट",
    "seas.3p": "अचार, जैम और ट्रीट्स के कस्टम हैम्पर, मेहमानों के लिए हाथ से सजाए — पहाड़ों का स्वाद घर ले जाने के लिए।",
    "btn.add": "टोकरी में डालें",
    "proc.title": "हर्बल गुलाल का एक पैकेट कैसे बनता है",
    "proc.1": "हल्दी और जड़ें छीलना", "proc.2": "गेंदे की पंखुड़ियाँ", "proc.3": "प्राकृतिक रंग निकालना", "proc.4": "हाथ से मिलाना", "proc.5": "छाँव में सुखाना, छानना", "proc.6": "पैक करें, सुरक्षित खेलें",
    "women.lead": "हर डिब्बे के पीछे की कुछ दीदियों से मिलिए — अपने पहाड़ी परिधान और नथ में।",
    "cl.kicker": "हम पर भरोसा", "cl.title": "<em>कॉर्बेट के बेहतरीन</em> होटलों की मेज़ पर।",
    "cl.photo": "केंद्र में एक दिन में बोतलबंद और लेबल किया गया स्क्वैश।",
    "ord.kicker": "होटल · शादियाँ · कॉर्पोरेट", "ord.title": "थोक में ऑर्डर करें, <em>एक गाँव का साथ दें।</em>",
    "ord.p": "बताइए आपको क्या चाहिए — नाश्ते के लिए जैम-अचार, मेहमानों के उपहार, त्योहारी गिफ़्टिंग या रिटर्न गिफ़्ट। हर ऑर्डर का पैसा सीधे बनाने वाली महिलाओं तक पहुँचता है।",
    "ord.t1": "कस्टम लेबल और हैम्पर साइज़", "ord.t2": "हाथ से पेंट की गई ऐपण और जूट पैकेजिंग", "ord.t3": "कॉर्बेट के होटलों और दिल्ली के स्टोर्स को सप्लाई",
    "fm.name": "आपका नाम", "fm.phone": "फ़ोन / WhatsApp", "fm.type": "ऑर्डर किसके लिए", "fm.qty": "लगभग मात्रा", "fm.msg": "और कुछ?", "fm.send": "WhatsApp पर पूछताछ भेजें",
    "vis.kicker": "कॉर्बेट आ रहे हैं?", "vis.title": "केंद्र पर आइए, <em>बनाने वालों से मिलिए।</em>",
    "vis.dir": "रास्ता देखें", "vis.wa": "WhatsApp करें", "vis.hint": "ढेला रोड पर, रामनगर शहर से थोड़ी दूरी पर।",
    "bk.title": "आपकी पूछताछ टोकरी", "bk.empty": "टोकरी ख़ाली है। कुछ पहाड़ी चीज़ें डालिए!",
    "bk.hint": "अभी कोई भुगतान नहीं — हम WhatsApp पर दाम और उपलब्धता बताएँगे।", "bk.send": "WhatsApp पर भेजें",
  };
  const UI = {
    en: { added: "Added to basket", ask: "Price on enquiry", fill: "Please add your name and a valid phone number.", opening: "Opening WhatsApp…", basketEmpty: "Add something to your basket first.", didi: "WRC didi", cat: { pickle: "Pickle", jam: "Jam", squash: "Squash", cookie: "Cookies", festive: "Festive & gifts" } },
    hi: { added: "टोकरी में जोड़ा गया", ask: "दाम पूछें", fill: "कृपया अपना नाम और सही फ़ोन नंबर लिखें।", opening: "WhatsApp खुल रहा है…", basketEmpty: "पहले टोकरी में कुछ डालें।", didi: "WRC दीदी", cat: { pickle: "अचार", jam: "जैम", squash: "स्क्वैश", cookie: "कुकीज़", festive: "त्योहार और उपहार" } },
  };
  const t = (k) => UI[lang][k];

  /* ---------- Products ---------- */
  const PRODUCTS = [
    { id: "lemon-pickle", cat: "pickle", art: ["jar", "#d9a521", "#c0322a"], en: ["Lemon Pickle", "Sun-cured hill lemons in mustard oil and spices."], hi: ["नींबू का अचार", "धूप में पके पहाड़ी नींबू, सरसों के तेल और मसालों में।"] },
    { id: "mango-pickle", cat: "pickle", art: ["jar", "#c47a17", "#2e8b3a"], en: ["Mango Pickle", "Raw mango, hand-cut and slow-matured the traditional way."], hi: ["आम का अचार", "कच्चा आम, हाथ से काटा और पारंपरिक तरीके से तैयार।"] },
    { id: "mixed-pickle", cat: "pickle", art: ["jar", "#a9561c", "#c0322a"], en: ["Mixed Seasonal Pickle", "Whatever the season brings — vegetables, chilli and spice."], hi: ["मिक्स मौसमी अचार", "मौसम की सब्ज़ियाँ, मिर्च और मसाले।"] },
    { id: "chilli-pickle", cat: "pickle", art: ["jar", "#6f7d2a", "#2e8b3a"], en: ["Green Chilli Pickle", "A fiery pahadi favourite for every thali."], hi: ["हरी मिर्च का अचार", "हर थाली का तीखा पहाड़ी साथी।"] },
    { id: "orange-marmalade", cat: "jam", art: ["jar", "#e3741c", "#c0322a"], en: ["Orange Marmalade", "Made from fresh hill oranges, peeled by hand at the centre."], hi: ["संतरे का मुरब्बा / मार्मलेड", "ताज़े पहाड़ी संतरों से, केंद्र में हाथ से छीले गए।"] },
    { id: "mixed-fruit-jam", cat: "jam", art: ["jar", "#9a1f2f", "#2e8b3a"], en: ["Mixed Fruit Jam", "No artificial colour — just fruit, sugar and patience."], hi: ["मिक्स फ्रूट जैम", "कोई कृत्रिम रंग नहीं — बस फल, चीनी और धैर्य।"] },
    { id: "fruit-squash", cat: "squash", art: ["bottle", "#7e1b1b", "#f2c230"], en: ["Seasonal Fruit Squash", "Concentrated summer cooler — just add chilled water."], hi: ["मौसमी फल स्क्वैश", "गर्मियों का ठंडा शरबत — बस ठंडा पानी मिलाएँ।"] },
    { id: "orange-squash", cat: "squash", art: ["bottle", "#e8861c", "#f2c230"], en: ["Orange Squash", "Bright, tangy and made from hand-pressed oranges."], hi: ["संतरा स्क्वैश", "हाथ से निकाले संतरे के रस से, खट्टा-मीठा।"] },
    { id: "cookies", cat: "cookie", art: ["cookie", "#a0703f"], en: ["Home-baked Cookies", "Wholesome tea-time cookies, shaped by hand."], hi: ["घर जैसी कुकीज़", "चाय के साथ पौष्टिक कुकीज़, हाथ से बनी।"] },
    { id: "holi", cat: "festive", art: ["img", "assets/img/holi-bags.webp"], en: ["Herbal Holi Colours", "Natural gulal in a reusable jute gift bag."], hi: ["हर्बल होली रंग", "जूट गिफ़्ट बैग में प्राकृतिक गुलाल।"] },
    { id: "diwali", cat: "festive", price: "₹650", art: ["img", "assets/img/aipan-thali.webp"], en: ["Aipan Diwali Thali Set", "Hand-painted Kumaoni Aipan thali, kalash, bowl & diyas."], hi: ["ऐपण दिवाली थाली सेट", "हाथ से पेंट की गई कुमाऊँनी ऐपण थाली, कलश, कटोरी और दीये।"] },
    { id: "wedding", cat: "festive", art: ["img", "assets/img/hamper.webp"], en: ["Wedding Return-Gift Hamper", "Custom hampers wrapped by hand for your guests."], hi: ["शादी रिटर्न-गिफ़्ट हैम्पर", "मेहमानों के लिए हाथ से सजाए कस्टम हैम्पर।"] },
  ];
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

  const jarSVG = (fill, lid) => `<svg viewBox="0 0 100 130" aria-hidden="true">
    <rect x="20" y="6" width="60" height="20" rx="6" fill="${lid}"/><path d="M26 10v12M34 10v12M42 10v12M50 10v12M58 10v12M66 10v12M74 10v12" stroke="#000" stroke-opacity=".15" stroke-width="2"/>
    <rect x="25" y="25" width="50" height="7" fill="#000" fill-opacity=".12"/>
    <path d="M16 40q0-9 10-9h48q10 0 10 9v72q0 14-14 14H30q-14 0-14-14z" fill="#fff" fill-opacity=".7" stroke="#2b1a12" stroke-opacity=".15"/>
    <path d="M19 50h62v62q0 11-11 11H30q-11 0-11-11z" fill="${fill}"/>
    <circle cx="34" cy="98" r="3" fill="#fff" fill-opacity=".25"/><circle cx="62" cy="108" r="4" fill="#fff" fill-opacity=".2"/><circle cx="48" cy="58" r="3" fill="#000" fill-opacity=".12"/>
    <rect x="22" y="64" width="56" height="34" rx="3" fill="#fbf6ec"/><rect x="22" y="64" width="56" height="7" fill="#7d2418"/><rect x="22" y="91" width="56" height="7" fill="#7d2418"/>
    <path d="M26 67.5h48M26 94.5h48" stroke="#fbf6ec" stroke-width="1" stroke-dasharray="1.5 2"/>
    <text x="50" y="85" text-anchor="middle" font-family="DM Serif Display, serif" font-size="11" fill="#7d2418">WRC</text>
    <rect x="22" y="38" width="5" height="70" rx="2.5" fill="#fff" fill-opacity=".45"/></svg>`;
  const bottleSVG = (fill, cap) => `<svg viewBox="0 0 100 140" aria-hidden="true">
    <rect x="38" y="3" width="24" height="14" rx="3" fill="${cap}"/><rect x="40" y="16" width="20" height="8" fill="#fff" fill-opacity=".7" stroke="#2b1a12" stroke-opacity=".15"/>
    <path d="M40 24h20v6q20 10 20 28v66q0 12-12 12H32q-12 0-12-12V58q0-18 20-28z" fill="#fff" fill-opacity=".7" stroke="#2b1a12" stroke-opacity=".15"/>
    <path d="M23 52h54v72q0 9-9 9H32q-9 0-9-9z" fill="${fill}"/>
    <rect x="23" y="70" width="54" height="36" fill="#f2c230"/><rect x="23" y="70" width="54" height="5" fill="#7d2418"/><rect x="23" y="101" width="54" height="5" fill="#7d2418"/>
    <circle cx="50" cy="88" r="9" fill="#fbf6ec"/><circle cx="50" cy="88" r="4" fill="#c0322a"/>
    <rect x="26" y="46" width="5" height="78" rx="2.5" fill="#fff" fill-opacity=".4"/></svg>`;
  const cookieSVG = (c) => `<svg viewBox="0 0 120 110" aria-hidden="true">
    <ellipse cx="60" cy="92" rx="48" ry="12" fill="#000" fill-opacity=".08"/>
    <ellipse cx="60" cy="80" rx="44" ry="14" fill="${c}" stroke="#5c3a1c" stroke-opacity=".3"/><ellipse cx="60" cy="68" rx="44" ry="14" fill="${c}" stroke="#5c3a1c" stroke-opacity=".3"/>
    <ellipse cx="60" cy="56" rx="44" ry="14" fill="${c}" stroke="#5c3a1c" stroke-opacity=".3"/>
    <g transform="rotate(-10 60 34)"><ellipse cx="60" cy="34" rx="40" ry="22" fill="#b98352" stroke="#5c3a1c" stroke-opacity=".35"/>
    <g fill="#5c3a1c" fill-opacity=".55"><circle cx="46" cy="30" r="2.4"/><circle cx="62" cy="26" r="2"/><circle cx="74" cy="36" r="2.4"/><circle cx="55" cy="41" r="2"/><circle cx="68" cy="45" r="1.6"/><circle cx="40" cy="40" r="1.6"/></g></g></svg>`;

  const artFor = (p) => {
    const [k, a, b] = p.art;
    if (k === "img") return `<img src="${a}" alt="" loading="lazy">`;
    if (k === "jar") return jarSVG(a, b);
    if (k === "bottle") return bottleSVG(a, b);
    return cookieSVG(a);
  };

  let filter = "all";
  const productsEl = $("#products");
  const renderProducts = () => {
    const list = PRODUCTS.filter((p) => filter === "all" || p.cat === filter);
    productsEl.innerHTML = list.map((p, i) => {
      const [name, desc] = p[lang];
      const inBasket = basket[p.id];
      return `<article class="product" style="animation-delay:${i * 45}ms">
        <div class="product__art">${artFor(p)}</div>
        <div class="product__body">
          <span class="product__cat">${t("cat")[p.cat]}</span>
          <h3>${name}</h3><p>${desc}</p>
          <div class="product__row">
            <span class="product__price">${p.price ? `${p.price} <small>/ set</small>` : `<small>${t("ask")}</small>`}</span>
            <button class="btn btn--red btn--sm${inBasket ? " is-added" : ""}" data-add="${p.id}" aria-label="${lang === "hi" ? HI["btn.add"] : "Add to basket"}: ${name}">${inBasket ? "✓ " + inBasket : "+"} ${lang === "hi" ? "टोकरी" : "Basket"}</button>
          </div>
        </div></article>`;
    }).join("");
  };

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-filter]");
    if (!b) return;
    filter = b.dataset.filter;
    $$("#filters button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    renderProducts();
  });

  /* ---------- Basket ---------- */
  let basket = {};
  try { basket = JSON.parse(localStorage.getItem("wrc-basket")) || {}; } catch { basket = {}; }
  Object.keys(basket).forEach((id) => { if (!byId[id]) delete basket[id]; });

  const drawer = $("#drawer");
  const saveBasket = () => {
    localStorage.setItem("wrc-basket", JSON.stringify(basket));
    const count = Object.values(basket).reduce((a, b) => a + b, 0);
    $("#basketCount").textContent = count;
    const list = $("#basketList");
    const ids = Object.keys(basket);
    $("#basketEmpty").hidden = ids.length > 0;
    list.innerHTML = ids.map((id) => {
      const p = byId[id];
      return `<li><div><b>${p[lang][0]}</b><small>${p.price || t("ask")}</small></div>
        <span class="qty"><button data-dec="${id}" aria-label="Decrease">−</button><output>${basket[id]}</output><button data-inc="${id}" aria-label="Increase">+</button></span>
        <button class="remove" data-rm="${id}" aria-label="Remove ${p.en[0]}">✕</button></li>`;
    }).join("");
  };

  let toastTimer;
  const toast = (msg) => {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2200);
  };

  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) {
      const id = add.dataset.add;
      basket[id] = (basket[id] || 0) + 1;
      saveBasket();
      renderProducts();
      const btn = $("#basketOpen");
      btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
      toast(`${t("added")} · ${byId[id][lang][0]}`);
      return;
    }
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rm = e.target.closest("[data-rm]");
    if (inc) basket[inc.dataset.inc]++;
    if (dec) { const id = dec.dataset.dec; if (--basket[id] <= 0) delete basket[id]; }
    if (rm) delete basket[rm.dataset.rm];
    if (inc || dec || rm) { saveBasket(); renderProducts(); }
  });

  let lastFocus;
  const openDrawer = () => {
    lastFocus = document.activeElement;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => $(".icon-btn", drawer).focus(), 50);
  };
  const closeDrawer = () => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };
  $("#basketOpen").addEventListener("click", openDrawer);
  $$("[data-close]", drawer).forEach((el) => el.addEventListener("click", closeDrawer));

  const wa = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  $("#basketSend").addEventListener("click", () => {
    const ids = Object.keys(basket);
    if (!ids.length) return toast(t("basketEmpty"));
    const lines = ids.map((id) => `• ${byId[id].en[0]} × ${basket[id]}`).join("\n");
    window.open(wa(`Namaste WRC! I'd like to enquire about:\n${lines}\n\nPlease share prices and availability.`), "_blank", "noopener");
  });

  /* ---------- Order form ---------- */
  $("#orderForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.currentTarget, msg = $("#formMsg");
    const name = f.name.value.trim(), phone = f.phone.value.trim();
    const okName = name.length > 1, okPhone = /^[0-9+\-\s]{8,}$/.test(phone);
    f.name.parentElement.classList.toggle("is-invalid", !okName);
    f.phone.parentElement.classList.toggle("is-invalid", !okPhone);
    if (!okName || !okPhone) {
      msg.textContent = t("fill"); msg.classList.add("is-error");
      (okName ? f.phone : f.name).focus();
      return;
    }
    msg.textContent = t("opening"); msg.classList.remove("is-error");
    const text = `Namaste WRC! Bulk enquiry\nName: ${name}\nPhone: ${phone}\nFor: ${f.type.value}\nQuantity: ${f.qty.value || "-"}\nNotes: ${f.msg.value || "-"}`;
    window.open(wa(text), "_blank", "noopener");
  });

  const hello = wa("Namaste WRC! I'd like to know more about your products.");
  $("#waVisit").href = hello;
  $("#waFooter").href = hello;
  $("#mailFooter").href = `mailto:${CONFIG.email}`;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Women grid ---------- */
  const womenGrid = $("#womenGrid");
  const renderWomen = () => {
    womenGrid.innerHTML = Array.from({ length: 9 }, (_, i) =>
      `<button class="didi reveal is-in" type="button" data-zoom="assets/img/woman-${i + 1}.webp" aria-label="${t("didi")} ${i + 1} — view photo"><img src="assets/img/woman-${i + 1}.webp" alt="" loading="lazy" width="400" height="550"><span>${t("didi")}</span></button>`
    ).join("");
  };

  /* ---------- Language ---------- */
  const EN = {};
  $$("[data-i18n]").forEach((el) => { EN[el.dataset.i18n] = el.textContent; });
  $$("[data-i18n-html]").forEach((el) => { EN[el.dataset.i18nHtml] = el.innerHTML; });
  const applyLang = () => {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { const k = el.dataset.i18n; el.textContent = lang === "hi" && HI[k] ? HI[k] : EN[k]; });
    $$("[data-i18n-html]").forEach((el) => { const k = el.dataset.i18nHtml; el.innerHTML = lang === "hi" && HI[k] ? HI[k] : EN[k]; });
    const btn = $("#langToggle");
    btn.textContent = lang === "hi" ? "English" : "हिंदी";
    btn.setAttribute("aria-label", lang === "hi" ? "Switch language to English" : "Switch language to Hindi");
    renderProducts(); renderWomen(); saveBasket();
  };
  $("#langToggle").addEventListener("click", () => {
    lang = lang === "hi" ? "en" : "hi";
    localStorage.setItem("wrc-lang", lang);
    applyLang();
  });

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lightboxImg");
  const openLb = (src, alt) => { lastFocus = document.activeElement; lbImg.src = src; lbImg.alt = alt || ""; lb.hidden = false; document.body.style.overflow = "hidden"; $(".lightbox__close").focus(); };
  const closeLb = () => { lb.hidden = true; lbImg.src = ""; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); };
  document.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom]");
    if (z) return openLb(z.dataset.zoom, z.getAttribute("aria-label"));
    const img = e.target.closest(".story__photo img, .process__steps img");
    if (img) openLb(img.currentSrc || img.src, img.alt);
  });
  lb.addEventListener("click", (e) => { if (e.target !== lbImg) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!lb.hidden) closeLb();
    else if (drawer.classList.contains("is-open")) closeDrawer();
    else if ($("#navLinks").classList.contains("is-open")) toggleMenu(false);
  });

  /* ---------- Nav ---------- */
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");
  const toggleMenu = (open) => {
    links.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => toggleMenu(!links.classList.contains("is-open")));
  links.addEventListener("click", (e) => { if (e.target.closest("a")) toggleMenu(false); });
  addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 10), { passive: true });

  const sections = $$("main section[id]");
  const navMap = Object.fromEntries($$("a", links).map((a) => [a.getAttribute("href").slice(1), a]));
  const activeObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      Object.values(navMap).forEach((a) => a.classList.remove("is-active"));
      if (navMap[en.target.id]) navMap[en.target.id].classList.add("is-active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => activeObs.observe(s));

  /* ---------- Mandala (decorative Aipan motif) ---------- */
  const ring = (r, n, shape) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${(360 / n) * i} 200 200)">${shape(r)}</g>`).join("");
  $("#mandala").innerHTML = `<svg viewBox="0 0 400 400" fill="none" stroke="#7d2418" stroke-width="2">
    <circle cx="200" cy="200" r="190"/><circle cx="200" cy="200" r="182" stroke-dasharray="2 6"/>
    ${ring(0, 24, () => `<path d="M200 18q12 22 0 44q-12-22 0-44z" fill="#7d2418"/>`)}
    <circle cx="200" cy="200" r="132"/>
    ${ring(0, 16, () => `<path d="M200 70q22 30 0 62q-22-32 0-62z"/><circle cx="200" cy="80" r="4" fill="#7d2418"/>`)}
    <circle cx="200" cy="200" r="64" stroke-dasharray="3 5"/>
    ${ring(0, 8, () => `<path d="M200 140q16 30 0 60q-16-30 0-60z" fill="#7d2418"/>`)}
    <circle cx="200" cy="200" r="16" fill="#7d2418"/></svg>`;

  /* ---------- Counters + reveal ---------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const countUp = (el) => {
    const end = +el.dataset.count;
    if (reduce) { el.textContent = end; return; }
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min((now - t0) / 1400, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      $$("[data-count]", en.target).forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  applyLang();
})();
