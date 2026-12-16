/* ===== Everything Mide: shared behaviour (all pages) ===== */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const naira = n => "₦" + n.toLocaleString("en-NG");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const KEY = "everything-mide-cart";
  const page = document.body.dataset.page;

  /* ---------- Components ---------- */
  const NAV = [["home", "index.html", "Home"], ["collections", "collections.html", "Collections"], ["about", "about.html", "About"], ["contact", "contact.html", "Contact"]];

  const header = () => `
    <a class="skip" href="#main">Skip to content</a>
    <header><div class="wrap bar">
      <a class="logo" href="index.html" aria-label="Everything Mide, home">Everything <b>Mide</b></a>
      <nav id="nav" aria-label="Main"><ul>${NAV.map(([k, h, l]) => `<li><a href="${h}"${k === page ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}</ul></nav>
      <div class="tools">
        <button class="icon-btn" id="cartBtn" aria-label="Open cart, 0 items" aria-controls="cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span id="count">0</span></button>
        <button class="icon-btn" id="menuBtn" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      </div></div></header>`;

  const footer = () => `
    <footer><div class="wrap">
      <div class="foot">
        <div><div class="logo" style="margin-bottom:14px">Everything <b>Mide</b></div><p>Fashion for men and women who dress with confidence.</p></div>
        <div><h4>Explore</h4><ul>${NAV.map(([, h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
        <div><h4>Follow</h4><ul>
          <li><a href="https://www.instagram.com" target="_blank" rel="noopener">Instagram</a></li>
          <li><a href="https://www.tiktok.com" target="_blank" rel="noopener">TikTok</a></li>
          <li><a href="https://www.facebook.com" target="_blank" rel="noopener">Facebook</a></li>
          <li><a href="https://x.com" target="_blank" rel="noopener">X</a></li></ul></div>
        <div><h4>Contact</h4><p>Email, phone and studio address will be added once confirmed.</p><p><a href="contact.html">Send us a message →</a></p><p>Lagos, Nigeria</p></div>
      </div>
      <div class="copy">© ${new Date().getFullYear()} Everything Mide. All rights reserved. Photography via Unsplash.</div>
    </div></footer>
    <div id="veil"></div>
    <aside id="cart" aria-label="Shopping cart" aria-hidden="true">
      <div class="c-head"><h2>Your Cart</h2><button class="icon-btn" id="closeCart" aria-label="Close cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
      <ul id="items"></ul>
      <div class="c-foot"><div class="total"><span>Total</span><span id="total">₦0</span></div><small>Checkout isn’t part of this demo.</small><button class="btn ghost" id="clear" style="width:100%">Clear cart</button></div>
    </aside>
    <div id="toast" role="status"></div>`;

  const photo = (id, alt, w, cls, extra = "") =>
    `<div class="ph ${cls}"><img src="${IMG(id, w)}" srcset="${IMG(id, 480)} 480w, ${IMG(id, 800)} 800w" sizes="(max-width:520px) 50vw,(max-width:1000px) 33vw,280px" alt="${esc(alt)}" loading="lazy" decoding="async" width="640" height="800">${extra}</div>`;

  const productCard = p => `
    <article class="card rv">
      ${photo(p.img, p.alt, 640, "thumb", p.isNew ? '<span class="badge">New</span>' : "")}
      <div class="info"><small>${p.cat === "women" ? "Women’s" : "Men’s"}</small><h3>${esc(p.name)}</h3><div class="price">${naira(p.price)}</div>
      <button class="btn" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">Add to Cart</button></div>
    </article>`;

  /* ---------- Mount shared parts ---------- */
  $("#site-header").innerHTML = header();
  $("#site-footer").innerHTML = footer();

  /* ---------- Product grids ---------- */
  const pick = key => PRODUCTS.filter(p => key === "featured" ? p.featured : key === "new" ? p.isNew : p.cat === key);
  $$("[data-grid]").forEach(g => { g.innerHTML = pick(g.dataset.grid).map(productCard).join(""); });

  /* ---------- Cart (saved in localStorage so it follows you between pages) ---------- */
  let cart = new Map(), toastT;
  try { cart = new Map(JSON.parse(localStorage.getItem(KEY) || "[]").filter(([id]) => PRODUCTS.some(p => p.id === id))); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...cart])); } catch (e) {} };
  const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 1800); };

  function renderCart() {
    let n = 0, sum = 0;
    const rows = [...cart].map(([id, q]) => {
      const p = PRODUCTS.find(x => x.id === id); n += q; sum += q * p.price;
      return `<li class="line"><div class="ph mini"><img src="${IMG(p.img, 200)}" alt="${esc(p.alt)}" width="64" height="80"></div>
        <div><h3>${esc(p.name)}</h3><small>${naira(p.price)}</small>
        <div class="qty"><button data-q="${id}" data-d="-1" aria-label="Decrease quantity">−</button><span aria-label="Quantity">${q}</span><button data-q="${id}" data-d="1" aria-label="Increase quantity">+</button></div></div>
        <div style="text-align:right"><strong>${naira(q * p.price)}</strong><br><button class="rm" data-rm="${id}">Remove</button></div></li>`;
    }).join("");
    $("#items").innerHTML = rows || `<li class="empty">Your cart is empty.<br>Add something you love.</li>`;
    $("#count").textContent = n; $("#total").textContent = naira(sum);
    $("#cartBtn").setAttribute("aria-label", `Open cart, ${n} item${n === 1 ? "" : "s"}`);
    $("#clear").disabled = !n;
    save();
  }
  function openCart(open) {
    $("#cart").classList.toggle("on", open); $("#veil").classList.toggle("on", open); $("#cart").setAttribute("aria-hidden", !open);
    (open ? $("#closeCart") : $("#cartBtn")).focus();
  }
  function addToCart(id) {
    const p = PRODUCTS.find(x => x.id === id); if (!p) return;
    cart.set(id, (cart.get(id) || 0) + 1); renderCart(); toast(`${p.name} added to cart`);
    const c = $("#count"); c.classList.add("bump"); setTimeout(() => c.classList.remove("bump"), 250);
  }
  function changeQty(id, d) { const q = (cart.get(id) || 0) + d; q <= 0 ? cart.delete(id) : cart.set(id, q); renderCart(); }

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-add],[data-q],[data-rm]"); if (!t) return;
    if (t.dataset.add) addToCart(+t.dataset.add);
    else if (t.dataset.q) changeQty(+t.dataset.q, +t.dataset.d);
    else if (t.dataset.rm) { cart.delete(+t.dataset.rm); renderCart(); }
  });
  $("#cartBtn").onclick = () => openCart(true);
  $("#closeCart").onclick = () => openCart(false);
  $("#veil").onclick = () => openCart(false);
  $("#clear").onclick = () => { cart.clear(); renderCart(); toast("Cart cleared"); };

  /* ---------- Mobile menu ---------- */
  const nav = $("#nav"), mb = $("#menuBtn");
  const closeMenu = () => { nav.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); };
  mb.onclick = () => mb.setAttribute("aria-expanded", nav.classList.toggle("open"));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { openCart(false); closeMenu(); } });

  /* ---------- Image fallback: if a photo ever fails, show a tidy branded tile ---------- */
  document.addEventListener("error", e => {
    if (e.target.tagName === "IMG") { const box = e.target.closest(".ph"); if (box) box.classList.add("broken"); console.warn("Image failed to load:", e.target.src); }
  }, true);

  /* ---------- Newsletter (frontend only) ---------- */
  const nl = $("#nl");
  if (nl) nl.addEventListener("submit", e => {
    e.preventDefault(); const v = $("#email").value.trim(), m = $("#msg");
    if (!v) { m.className = "msg err"; m.textContent = "Please enter your email address."; return; }
    if (!EMAIL.test(v)) { m.className = "msg err"; m.textContent = "That doesn’t look like a valid email. Please check and try again."; return; }
    m.className = "msg ok"; m.textContent = "Thanks for subscribing! (Demo only: your email was not sent or saved.)"; $("#email").value = "";
  });

  /* ---------- Contact form (frontend only) ---------- */
  const cf = $("#contactForm");
  if (cf) cf.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(cf), name = f.get("name").trim(), email = f.get("email").trim(), msg = f.get("message").trim();
    const errs = {
      name: name.length < 2 ? "Please enter your name." : "",
      email: !email ? "Please enter your email address." : !EMAIL.test(email) ? "That doesn’t look like a valid email." : "",
      message: msg.length < 10 ? "Please write at least 10 characters." : ""
    };
    Object.keys(errs).forEach(k => { $(`[data-err="${k}"]`).textContent = errs[k]; });
    const out = $("#cmsg");
    if (Object.values(errs).some(Boolean)) { out.className = "msg err"; out.textContent = "Please fix the highlighted fields."; return; }
    out.className = "msg ok"; out.textContent = `Thanks, ${name}! Your message looks good. (Demo only: nothing was sent, so connect a form service before launch.)`; cf.reset();
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .1 });
  $$(".rv").forEach(el => io.observe(el));

  renderCart();
})();
