(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const R = RESTAURANT;
  const fmt = (n) => n.toLocaleString("en-US");

  /* ---------- روابط التواصل ---------- */
  $$("[data-social]").forEach((a) => (a.href = R.social[a.dataset.social]));
  $("#hsLink").href = R.social.hungerstation;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- الشريط العلوي ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("nav--solid", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  $("#burger").onclick = () => nav.classList.toggle("nav--open");
  $$("#navLinks a").forEach((a) => (a.onclick = () => nav.classList.remove("nav--open")));

  /* ---------- مفتوح / مغلق (بتوقيت السعودية) ---------- */
  function riyadhNow() {
    const p = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Riyadh", hour: "numeric", minute: "numeric", weekday: "short", hour12: false,
    }).formatToParts(new Date());
    const g = (t) => p.find((x) => x.type === t).value;
    const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { h: +g("hour") % 24, m: +g("minute"), d: days[g("weekday")] };
  }
  function isOpen() {
    const { h } = riyadhNow();
    return R.closeHour < R.openHour ? h >= R.openHour || h < R.closeHour : h >= R.openHour && h < R.closeHour;
  }
  function renderStatus() {
    const open = isOpen();
    const pill = $("#statusPill");
    pill.classList.toggle("closed", !open);
    $("#statusText").textContent = open ? "مفتوح الآن · يغلق 1:00 ص" : "مغلق الآن · يفتح 12:00 ظهراً";
  }
  renderStatus();
  setInterval(renderStatus, 60000);

  const dayNames = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  const today = riyadhNow().d;
  $("#hoursList").innerHTML = [6, 0, 1, 2, 3, 4, 5]
    .map((d) => `<li class="${d === today ? "today" : ""}"><span>${dayNames[d]}${d === today ? ' <em>اليوم</em>' : ""}</span><span dir="ltr">12:00 PM – 1:00 AM</span></li>`)
    .join("");

  /* ---------- المنيو ---------- */
  let activeCat = "all";
  let query = "";
  const tabs = $("#tabs");
  tabs.innerHTML =
    `<button class="tab active" data-cat="all">⭐ الكل</button>` +
    CATEGORIES.map((c) => `<button class="tab" data-cat="${c.id}">${c.icon} ${c.ar}</button>`).join("");
  tabs.onclick = (e) => {
    const b = e.target.closest(".tab");
    if (!b) return;
    $$(".tab", tabs).forEach((t) => t.classList.remove("active"));
    b.classList.add("active");
    activeCat = b.dataset.cat;
    renderMenu();
  };
  $("#search").oninput = (e) => { query = e.target.value.trim().toLowerCase(); renderMenu(); };

  const catIcon = (id) => (CATEGORIES.find((c) => c.id === id) || {}).icon || "🍽️";

  function card(item) {
    const qty = cart[item.id] || 0;
    const media = item.img
      ? `<img src="${item.img}" alt="${item.ar}" loading="lazy" class="${item.poster ? "poster" : ""}" data-zoom />`
      : `<div class="placeholder">${catIcon(item.cat)}</div>`;
    return `<article class="dish">
      <div class="dish__media">${media}${item.tag ? `<span class="dish__tag">${item.tag}</span>` : ""}</div>
      <div class="dish__body">
        <div class="dish__title"><h3>${item.ar}</h3><span class="dish__en">${item.en}</span></div>
        ${item.desc ? `<p>${item.desc}</p>` : ""}
        <div class="dish__foot">
          <span class="price">${fmt(item.price)} <small>ر.س</small></span>
          ${qty
            ? `<div class="qty"><button data-dec="${item.id}" aria-label="نقص">−</button><b>${qty}</b><button data-inc="${item.id}" aria-label="زيادة">+</button></div>`
            : `<button class="add" data-inc="${item.id}">+ أضف</button>`}
        </div>
      </div>
    </article>`;
  }

  function renderMenu() {
    const list = MENU.filter(
      (i) => (activeCat === "all" || i.cat === activeCat) &&
        (!query || (i.ar + i.en + i.desc).toLowerCase().includes(query))
    );
    $("#menuGrid").innerHTML = list.length ? list.map(card).join("") : `<p class="empty">ما لقينا طبق بهذا الاسم 🐠</p>`;
  }

  /* ---------- السلة ---------- */
  const cart = JSON.parse(localStorage.getItem("sb_cart") || "{}");
  const save = () => localStorage.setItem("sb_cart", JSON.stringify(cart));
  const byId = (id) => MENU.find((m) => m.id === +id);

  function change(id, d) {
    cart[id] = (cart[id] || 0) + d;
    if (cart[id] <= 0) delete cart[id];
    save();
    renderMenu();
    renderCart();
    if (d > 0) toast(`✅ تمت إضافة ${byId(id).ar}`);
  }

  document.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    if (inc) change(inc.dataset.inc, 1);
    if (dec) change(dec.dataset.dec, -1);
    const z = e.target.closest("[data-zoom], .gallery img, .ig-card img");
    if (z && !e.target.closest(".ig-card a")) openLightbox(z.src);
  });

  const total = () => Object.entries(cart).reduce((s, [id, q]) => s + byId(id).price * q, 0);
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const orderType = () => $("input[name=type]:checked").value;

  function renderCart() {
    const ids = Object.keys(cart);
    $("#cartItems").innerHTML = ids
      .map((id) => {
        const it = byId(id);
        return `<div class="ci">
          <div class="ci__info"><b>${it.ar}</b><small>${fmt(it.price)} ر.س × ${cart[id]}</small></div>
          <div class="qty qty--sm"><button data-dec="${id}">−</button><b>${cart[id]}</b><button data-inc="${id}">+</button></div>
          <span class="ci__sum">${fmt(it.price * cart[id])}</span>
        </div>`;
      })
      .join("");
    $("#cartEmpty").style.display = ids.length ? "none" : "block";
    $("#orderForm").style.display = ids.length ? "block" : "none";
    const t = total(), c = count();
    $("#subtotal").textContent = fmt(t);
    $("#cartCount").textContent = c;
    $("#cartCount").classList.toggle("show", c > 0);
    $("#cartBarCount").textContent = c;
    $("#cartBarTotal").textContent = fmt(t);
    $("#cartBar").classList.toggle("show", c > 0);
    const short = orderType() === "delivery" && t > 0 && t < R.delivery.minOrder;
    $("#minWarn").textContent = short ? `الحد الأدنى للتوصيل ${R.delivery.minOrder} ر.س – باقي ${R.delivery.minOrder - t} ر.س` : "";
    $("#sendOrder").disabled = !c || short;
  }

  function toggleFields() {
    const t = orderType();
    $$("[data-show]").forEach((f) => (f.style.display = f.dataset.show.split(" ").includes(t) ? "" : "none"));
    renderCart();
  }
  $("#orderType").onchange = toggleFields;

  const drawer = $("#drawer"), overlay = $("#overlay");
  const openDrawer = () => { drawer.classList.add("open"); overlay.classList.add("show"); };
  const closeDrawer = () => { drawer.classList.remove("open"); overlay.classList.remove("show"); };
  $("#cartBtn").onclick = openDrawer;
  $("#cartBar").onclick = openDrawer;
  $("#closeDrawer").onclick = closeDrawer;
  overlay.onclick = closeDrawer;
  $("#clearCart").onclick = () => { Object.keys(cart).forEach((k) => delete cart[k]); save(); renderMenu(); renderCart(); };

  $("#sendOrder").onclick = () => {
    const f = $("#orderForm");
    const v = Object.fromEntries(new FormData(f));
    const t = orderType();
    const missing = [];
    if (!v.name.trim()) missing.push("name");
    if (!/^0?5\d{8}$|^\+?9665\d{8}$/.test(v.phone.replace(/\s/g, ""))) missing.push("phone");
    if (t === "delivery" && !v.address.trim()) missing.push("address");
    $$(".field input", f).forEach((i) => i.classList.toggle("invalid", missing.includes(i.name)));
    if (missing.length) return toast("⚠️ فضلاً أكمل البيانات المطلوبة بشكل صحيح");

    const typeTxt = { delivery: "🛵 توصيل", pickup: "🥡 استلام من المطعم", dinein: "🍽️ حجز / أكل في المطعم" }[t];
    const lines = Object.entries(cart).map(([id, q]) => `• ${byId(id).ar} × ${q} = ${byId(id).price * q} ر.س`);
    const msg = [
      "*طلب جديد – SEA BREEZE* 🦐",
      "",
      `*نوع الطلب:* ${typeTxt}`,
      `*الاسم:* ${v.name}`,
      `*الجوال:* ${v.phone}`,
      t === "delivery" ? `*العنوان:* ${v.address}` : "",
      t === "dinein" ? `*عدد الأشخاص:* ${v.guests}` : "",
      t !== "delivery" && v.time ? `*وقت الوصول:* ${v.time}` : "",
      `*الدفع:* ${v.pay}`,
      "",
      "*الطلبات:*",
      ...lines,
      "",
      `*المجموع:* ${total()} ر.س`,
      v.notes ? `\n*ملاحظات:* ${v.notes}` : "",
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");

    const a = document.createElement("a");
    a.href = `https://wa.me/${R.phoneIntl}?text=${encodeURIComponent(msg)}`;
    a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  };

  /* ---------- انستقرام ---------- */
  const ig = [
    ["ig-prawn-bolichat", "https://www.instagram.com/reel/DcOCHw1oR6h/"],
    ["ig-shrimp-thermidor", "https://www.instagram.com/seabreeze.resto/reel/De6vrLNoqBT/"],
    ["ig-fish-majboos", "https://www.instagram.com/seabreeze.resto/reel/DgFmcwfobHt/"],
    ["ig-seafood-bucket", "https://www.instagram.com/seabreeze.resto/reel/DehJKddI6c7/"],
    ["ig-baked-mussels", "https://www.instagram.com/seabreeze.resto/reel/DgsQ4mtKqUX/"],
    ["ig-cream-soup", "https://www.instagram.com/seabreeze.resto/reel/DfpPVjYoiL0/"],
    ["ig-shrimp-sayadiyah", "https://www.instagram.com/seabreeze.resto/reel/DePTwGbIouV/"],
    ["ig-family", "https://www.instagram.com/reel/DbLYlPHIc27/"],
  ];
  $("#igStrip").innerHTML = ig
    .map(([img, url]) => `<div class="ig-card"><a href="${url}" target="_blank" rel="noopener" aria-label="شاهد على انستقرام"><img src="assets/img/${img}.jpg" alt="" loading="lazy" /></a></div>`)
    .join("");

  /* ---------- عارض الصور ---------- */
  const lb = $("#lightbox");
  function openLightbox(src) { $("img", lb).src = src; lb.classList.add("show"); }
  lb.onclick = () => lb.classList.remove("show");
  addEventListener("keydown", (e) => { if (e.key === "Escape") { lb.classList.remove("show"); closeDrawer(); } });

  /* ---------- تنبيه ---------- */
  let tt;
  function toast(t) {
    const el = $("#toast");
    el.textContent = t;
    el.classList.add("show");
    clearTimeout(tt);
    tt = setTimeout(() => el.classList.remove("show"), 1800);
  }

  renderMenu();
  toggleFields();
})();
