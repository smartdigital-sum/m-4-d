/* ============================================================
   GREENBASKET — Fresh Indian Grocery
   script.js
   ============================================================ */

/* ================================================================
   PRODUCT DATA
   ================================================================ */
const PRODUCTS = [
  // Vegetables
  { id:1,  name:"Farm Tomatoes",      cat:"vegetables", price:30,  unit:"per kg",   desc:"Juicy, vine-ripened local tomatoes",        emoji:"🍅", tag:"Fresh",  origPrice:null },
  { id:2,  name:"Baby Spinach",       cat:"vegetables", price:25,  unit:"per bunch", desc:"Tender leafy greens, morning harvest",      emoji:"🥬", tag:"Organic",origPrice:null },
  { id:3,  name:"Green Peas",         cat:"vegetables", price:60,  unit:"per kg",   desc:"Fresh shelled peas, seasonal variety",       emoji:"🫛", tag:"Seasonal",origPrice:null },
  { id:4,  name:"Onions",             cat:"vegetables", price:35,  unit:"per kg",   desc:"Nashik red onions, essential kitchen staple",emoji:"🧅", tag:"Daily",  origPrice:null },
  { id:5,  name:"Potatoes",           cat:"vegetables", price:28,  unit:"per kg",   desc:"Agra white potatoes, clean and fresh",       emoji:"🥔", tag:"Daily",  origPrice:null },
  // Fruits
  { id:6,  name:"Alphonso Mango",     cat:"fruits",     price:180, unit:"per dozen",desc:"Ratnagiri GI-tagged Hapus mangoes",          emoji:"🥭", tag:"Premium",origPrice:220 },
  { id:7,  name:"Bananas",            cat:"fruits",     price:45,  unit:"per dozen",desc:"Kerala Nendran, ripe and sweet",             emoji:"🍌", tag:"Daily",  origPrice:null },
  { id:8,  name:"Pomegranate",        cat:"fruits",     price:90,  unit:"per kg",   desc:"Solapur seedless, ruby red",                 emoji:"🍎", tag:"Fresh",  origPrice:null },
  // Dal
  { id:9,  name:"Masoor Dal",         cat:"dal",        price:90,  unit:"per kg",   desc:"Red lentils, whole & split available",       emoji:"🫘", tag:"Staple", origPrice:null },
  { id:10, name:"Moong Dal",          cat:"dal",        price:110, unit:"per kg",   desc:"Yellow split mung beans, premium quality",   emoji:"🫘", tag:"Protein",OrigPrice:null },
  { id:11, name:"Chana Dal",          cat:"dal",        price:85,  unit:"per kg",   desc:"Bengal gram dal, rich in fibre",             emoji:"🟡", tag:"Staple", OrigPrice:null },
  { id:12, name:"Toor Dal",           cat:"dal",        price:120, unit:"per kg",   desc:"Arhar dal, ideal for sambhar & dal tadka",   emoji:"🫘", tag:"Best",   OrigPrice:130 },
  // Rice & Atta
  { id:13, name:"Basmati Rice",       cat:"rice",       price:120, unit:"per kg",   desc:"Dehradun long-grain, aged 2 years",          emoji:"🌾", tag:"Premium",OrigPrice:140 },
  { id:14, name:"Chakki Atta",        cat:"rice",       price:55,  unit:"per kg",   desc:"Stone-ground whole wheat, fresh chakki",     emoji:"🌾", tag:"Fresh",  OrigPrice:null },
  { id:15, name:"Idli Rice",          cat:"rice",       price:65,  unit:"per kg",   desc:"Short-grain boiled rice for idli & dosa",   emoji:"🍚", tag:"South",  OrigPrice:null },
  { id:16, name:"Jowar Flour",        cat:"rice",       price:70,  unit:"per kg",   desc:"Sorghum flour, gluten-free & nutritious",    emoji:"🌾", tag:"Healthy",OrigPrice:null },
  // Spices
  { id:17, name:"Turmeric Powder",    cat:"spices",     price:80,  unit:"per 200g", desc:"Erode haldi, deep yellow & aromatic",        emoji:"🟡", tag:"Pure",   OrigPrice:null },
  { id:18, name:"Red Chilli Powder",  cat:"spices",     price:90,  unit:"per 200g", desc:"Byadgi variety, bright colour & mild heat",  emoji:"🌶️",tag:"Hot",    OrigPrice:null },
  { id:19, name:"Garam Masala",       cat:"spices",     price:65,  unit:"per 100g", desc:"12-spice blend, freshly ground",             emoji:"🫙", tag:"Blend",  OrigPrice:null },
  { id:20, name:"Mustard Seeds",      cat:"spices",     price:40,  unit:"per 200g", desc:"Black mustard seeds for tempering",          emoji:"🌰", tag:"Staple", OrigPrice:null },
  { id:21, name:"Kashmiri Mirch",     cat:"spices",     price:120, unit:"per 100g", desc:"Deep red colour, mild spice, premium grade", emoji:"🌶️",tag:"Premium",OrigPrice:null },
  // Dairy
  { id:22, name:"Amul Full Cream",    cat:"dairy",      price:30,  unit:"per 500ml",desc:"Pasteurised toned milk, daily fresh",        emoji:"🥛", tag:"Daily",  OrigPrice:null },
  { id:23, name:"Dahi / Curd",        cat:"dairy",      price:45,  unit:"per 400g", desc:"Thick set dahi, probiotic-rich",             emoji:"🫙", tag:"Fresh",  OrigPrice:null },
  { id:24, name:"Paneer",             cat:"dairy",      price:85,  unit:"per 200g", desc:"Fresh farm paneer, soft & high protein",     emoji:"🧀", tag:"Fresh",  OrigPrice:null },
  { id:25, name:"Desi Ghee",          cat:"dairy",      price:550, unit:"per 500ml",desc:"A2 cow ghee, slow-churned & aromatic",       emoji:"🫙", tag:"Premium",OrigPrice:null },
  // Snacks
  { id:26, name:"Bikaneri Bhujia",    cat:"snacks",     price:55,  unit:"per 400g", desc:"Classic crispy namkeen from Bikaner",        emoji:"🍪", tag:"Classic",OrigPrice:null },
  { id:27, name:"Roasted Chana",      cat:"snacks",     price:40,  unit:"per 250g", desc:"Salted roasted chickpeas, healthy munch",    emoji:"🫘", tag:"Healthy",OrigPrice:null },
  { id:28, name:"Rice Papad",         cat:"snacks",     price:35,  unit:"per pack", desc:"Sun-dried rice papads, ready to fry/roast",  emoji:"🫓", tag:"South",  OrigPrice:null },
  // Pickles
  { id:29, name:"Raw Mango Achaar",   cat:"pickles",    price:80,  unit:"per 400g", desc:"Traditional kachchi keri with mustard oil",  emoji:"🫙", tag:"Homemade",OrigPrice:null },
  { id:30, name:"Garlic Chutney",     cat:"pickles",    price:60,  unit:"per 300g", desc:"Spicy Maharashtrian lehsun chutney",         emoji:"🫙", tag:"Spicy",  OrigPrice:null },
];

const PROMO_CODES = {
  "FRESH10": { type:"percent", value:10, label:"10% off", cats:"all" },
  "SPICE20": { type:"percent", value:20, label:"20% off spices", cats:["spices"] },
  "GRAIN15": { type:"percent", value:15, label:"15% off grains/dal", cats:["rice","dal"] },
};

/* ================================================================
   CART
   ================================================================ */
let cart         = [];
let appliedCode  = null;
let showCount    = 12;
let activeFilter = "all";

const cartDrawer   = document.getElementById("cartDrawer");
const cartOverlay  = document.getElementById("cartOverlay");
const cartItemsEl  = document.getElementById("cartItems");
const cartEmptyEl  = document.getElementById("cartEmpty");
const cartFootEl   = document.getElementById("cartFoot");
const cartTotalEl  = document.getElementById("cartTotal");
const cartBadgeEl  = document.getElementById("cartBadge");
const cartCountEl  = document.getElementById("cartCount");
const discRowEl    = document.getElementById("discountRow");
const discValEl    = document.getElementById("discountVal");

function openCart()  { cartDrawer.classList.add("open"); cartOverlay.classList.add("active"); document.body.style.overflow = "hidden"; }
function closeCart() { cartDrawer.classList.remove("open"); cartOverlay.classList.remove("active"); document.body.style.overflow = ""; }

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("cartCloseBtn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(i => i.id === id);
  if (ex) ex.qty++;
  else cart.push({ id:p.id, name:p.name, price:p.price, emoji:p.emoji, cat:p.cat, qty:1, unit:p.unit });
  renderCart();
  showToast(`🛒 "${p.name}" added to basket!`);
  // Button flash
  const btn = document.querySelector(`.add-btn[data-id="${id}"]`);
  if (btn) {
    btn.textContent = "✓"; btn.style.background = "var(--harvest)";
    setTimeout(() => { btn.textContent = "+"; btn.style.background = ""; }, 900);
  }
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((s,i) => s + i.qty, 0);
  cartBadgeEl.textContent = totalQty;
  if (totalQty > 0) { cartCountEl.textContent = totalQty; cartCountEl.classList.add("show"); }
  else { cartCountEl.classList.remove("show"); }

  if (cart.length === 0) {
    cartItemsEl.innerHTML = "";
    cartItemsEl.appendChild(cartEmptyEl);
    cartEmptyEl.style.display = "";
    cartFootEl.style.display = "none";
    appliedCode = null;
    return;
  }
  cartEmptyEl.style.display = "none";
  cartFootEl.style.display = "";
  cartItemsEl.innerHTML = "";

  cart.forEach(item => {
    const el = document.createElement("div");
    el.className = "cart-item-row";
    el.innerHTML = `
      <div class="ci-emoji-box">${item.emoji}</div>
      <div class="ci-details">
        <h4>${item.name}</h4>
        <span>₹${item.price} ${item.unit}</span>
      </div>
      <div class="ci-qty">
        <button class="q-btn" data-id="${item.id}" data-d="-1">−</button>
        <span class="q-val">${item.qty}</span>
        <button class="q-btn" data-id="${item.id}" data-d="1">+</button>
      </div>
      <div class="ci-price">₹${(item.price * item.qty).toFixed(0)}</div>
    `;
    cartItemsEl.appendChild(el);
  });

  let sub = cart.reduce((s,i) => s + i.price * i.qty, 0);
  let disc = 0;
  if (appliedCode) {
    const promo = PROMO_CODES[appliedCode];
    const eligible = promo.cats === "all"
      ? sub
      : cart.filter(i => promo.cats.includes(i.cat)).reduce((s,i) => s + i.price * i.qty, 0);
    disc = Math.round((eligible * promo.value) / 100);
    if (disc > 0) { discRowEl.style.display = ""; discValEl.textContent = `−₹${disc}`; }
    else discRowEl.style.display = "none";
  } else discRowEl.style.display = "none";

  cartTotalEl.textContent = `₹${sub - disc}`;
}

// Qty delegation
cartItemsEl.addEventListener("click", e => {
  const btn = e.target.closest(".q-btn");
  if (!btn) return;
  changeQty(parseInt(btn.dataset.id), parseInt(btn.dataset.d));
});

// Clear
document.getElementById("clearCartBtn").addEventListener("click", () => {
  cart = []; appliedCode = null;
  document.getElementById("promoFeedback").textContent = "";
  document.getElementById("promoInput").value = "";
  renderCart();
});

// Promo
document.getElementById("promoApply").addEventListener("click", () => {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  const fb   = document.getElementById("promoFeedback");
  if (PROMO_CODES[code]) {
    appliedCode = code;
    fb.textContent = `✓ ${PROMO_CODES[code].label} applied!`;
    fb.className = "promo-feedback ok";
    renderCart();
  } else {
    fb.textContent = "✕ Invalid promo code. Try FRESH10, SPICE20 or GRAIN15.";
    fb.className = "promo-feedback err";
  }
});

/* ================================================================
   PRODUCTS RENDER
   ================================================================ */
const prodGrid = document.getElementById("prodGrid");

function getFiltered() {
  return activeFilter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeFilter);
}

function renderProducts() {
  const list   = getFiltered().slice(0, showCount);
  prodGrid.innerHTML = "";
  list.forEach((p, i) => {
    const el = document.createElement("div");
    el.className = "prod-card";
    el.style.animationDelay = `${i * 0.05}s`;
    const tagCls = p.tag === "Premium" ? "prod-tag sale" : p.tag === "Hot" || p.tag === "Spicy" ? "prod-tag hot" : "prod-tag";
    const origHtml = p.OrigPrice ? `<s>₹${p.OrigPrice}</s>` : "";
    el.innerHTML = `
      <span class="${tagCls}">${p.tag}</span>
      <div class="prod-visual">${p.emoji}</div>
      <div class="prod-body">
        <p class="prod-unit">${p.unit}</p>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="prod-foot">
          <span class="prod-price">${origHtml}₹${p.price}</span>
          <button class="add-btn" data-id="${p.id}" aria-label="Add to basket">+</button>
        </div>
      </div>
    `;
    prodGrid.appendChild(el);
  });
  const lb = document.getElementById("loadMoreBtn");
  lb.style.display = getFiltered().length > showCount ? "" : "none";
  initReveal();
}

// Filter
document.getElementById("filterRow").addEventListener("click", e => {
  const btn = e.target.closest(".f-btn");
  if (!btn) return;
  document.querySelectorAll(".f-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.dataset.cat;
  showCount = 12;
  renderProducts();
});

// Add btn delegation
prodGrid.addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (btn) addToCart(parseInt(btn.dataset.id));
});

// Load more
document.getElementById("loadMoreBtn").addEventListener("click", () => {
  showCount += 8;
  renderProducts();
});

// Category card → filter
document.querySelectorAll(".cat-card[data-cat]").forEach(card => {
  card.addEventListener("click", () => {
    const cat = card.dataset.cat;
    document.getElementById("products").scrollIntoView({ behavior:"smooth" });
    setTimeout(() => {
      document.querySelectorAll(".f-btn").forEach(b => b.classList.remove("active"));
      const match = document.querySelector(`.f-btn[data-cat="${cat}"]`);
      if (match) match.classList.add("active");
      activeFilter = cat; showCount = 12;
      renderProducts();
    }, 500);
  });
});

/* ================================================================
   SEARCH OVERLAY
   ================================================================ */
const searchOverlay = document.getElementById("searchOverlay");
const searchInput   = document.getElementById("searchInput");
const searchGrid    = document.getElementById("searchGrid");
const searchHint    = document.getElementById("searchHint");

function openSearch(q="") {
  searchOverlay.classList.add("active");
  searchInput.focus();
  document.body.style.overflow = "hidden";
  if (q) { searchInput.value = q; searchInput.dispatchEvent(new Event("input")); }
}
function closeSearch() {
  searchOverlay.classList.remove("active");
  searchInput.value = ""; searchGrid.innerHTML = "";
  searchHint.style.display = "";
  document.body.style.overflow = "";
}

document.getElementById("searchBtn").addEventListener("click", () => openSearch());
document.getElementById("searchClose").addEventListener("click", closeSearch);
searchOverlay.addEventListener("click", e => { if (e.target === searchOverlay) closeSearch(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeSearch(); closeCart(); }
});

searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  searchGrid.innerHTML = "";
  if (!q) { searchHint.style.display = ""; return; }
  searchHint.style.display = "none";
  const res = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.desc.toLowerCase().includes(q) ||
    p.cat.toLowerCase().includes(q)
  );
  if (!res.length) {
    searchGrid.innerHTML = '<p class="no-sr">No products found. Try "dal", "rice", or "masala".</p>';
    return;
  }
  res.forEach(p => {
    const el = document.createElement("div");
    el.className = "sr-card";
    el.innerHTML = `
      <span class="sr-emoji">${p.emoji}</span>
      <div class="sr-info"><h4>${p.name}</h4><span>${p.unit} · ${p.cat}</span></div>
      <span class="sr-price">₹${p.price}</span>
    `;
    el.addEventListener("click", () => { addToCart(p.id); closeSearch(); openCart(); });
    searchGrid.appendChild(el);
  });
});

// Hero search
document.getElementById("heroSearchBtn").addEventListener("click", () => {
  const q = document.getElementById("heroSearch").value.trim();
  openSearch(q);
});
document.getElementById("heroSearch").addEventListener("keydown", e => {
  if (e.key === "Enter") openSearch(e.target.value.trim());
});

function triggerSearch(q) { openSearch(q); }

/* ================================================================
   DARK MODE
   ================================================================ */
const html = document.documentElement;
const saved = localStorage.getItem("gb-theme") || "light";
html.setAttribute("data-theme", saved);

document.getElementById("themeBtn").addEventListener("click", () => {
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("gb-theme", next);
});

/* ================================================================
   PROMO BANNER
   ================================================================ */
document.getElementById("promoClose").addEventListener("click", () => {
  document.getElementById("promoBanner").classList.add("hidden");
  document.getElementById("header").classList.add("no-banner");
});

/* ================================================================
   HEADER SCROLL
   ================================================================ */
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
}, { passive:true });

/* ================================================================
   MOBILE MENU
   ================================================================ */
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("open");
});
mobileMenu.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    hamburger.classList.remove("open");
    mobileMenu.classList.remove("open");
  });
});

/* ================================================================
   COUNTDOWN TIMER
   ================================================================ */
function tick() {
  const now = new Date(), end = new Date(now);
  end.setHours(23,59,59,999);
  const d = end - now;
  const h = Math.floor(d/3600000), m = Math.floor((d%3600000)/60000), s = Math.floor((d%60000)/1000);
  const p = n => String(n).padStart(2,"0");
  const el = document.getElementById("countdown");
  if (el) el.textContent = `${p(h)}:${p(m)}:${p(s)}`;
}
tick(); setInterval(tick, 1000);

/* ================================================================
   DEAL BUTTONS
   ================================================================ */
document.querySelectorAll(".deal-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const { name, price, emoji } = btn.dataset;
    const ex = cart.find(i => i.name === name);
    if (ex) ex.qty++;
    else cart.push({ id: Date.now(), name, price:parseInt(price), emoji, cat:"deals", qty:1, unit:"1 deal" });
    renderCart();
    showToast(`🎉 "${name}" claimed!`);
    btn.textContent = "✓ Claimed!";
    btn.style.background = "var(--harvest)";
    btn.disabled = true;
  });
});

/* ================================================================
   DELIVERY TRACKER
   ================================================================ */
const VALID_ORDERS = {
  "GB-2024-001": { step: 3 },
  "GB-2024-002": { step: 4 },
  "GB-2024-003": { step: 2 },
};

document.getElementById("trackBtn").addEventListener("click", doTrack);
document.getElementById("orderIdInput").addEventListener("keydown", e => {
  if (e.key === "Enter") doTrack();
});
document.getElementById("sampleId").addEventListener("click", () => {
  document.getElementById("orderIdInput").value = "GB-2024-001";
  doTrack();
});

function doTrack() {
  const id = document.getElementById("orderIdInput").value.trim().toUpperCase();
  const demo = document.getElementById("trackDemo");
  if (!id) { showToast("⚠️ Please enter an order ID"); return; }

  const order = VALID_ORDERS[id] || { step: 3 };
  document.getElementById("tOrderId").textContent = id;
  demo.style.display = "";

  for (let i = 1; i <= 4; i++) {
    const s = document.getElementById(`step${i}`);
    s.classList.remove("done","active");
    const line = s.nextElementSibling;
    if (line && line.classList.contains("step-line")) {
      line.classList.remove("done","active");
    }
    if (i < order.step)  s.classList.add("done");
    if (i === order.step) s.classList.add("active");
    if (line && line.classList.contains("step-line")) {
      if (i < order.step)    line.classList.add("done");
      if (i === order.step)  line.classList.add("active");
    }
  }
  showToast(`📦 Order ${id} found!`);
}

/* ================================================================
   PROMO COPY BUTTONS
   ================================================================ */
document.querySelectorAll(".copy-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const code = btn.dataset.code;
    navigator.clipboard?.writeText(code).catch(() => {});
    const orig = btn.textContent;
    btn.textContent = "✓ Copied!";
    btn.style.background = "var(--leaf)";
    btn.style.color = "#fff";
    setTimeout(() => { btn.textContent = orig; btn.style.background = ""; btn.style.color = ""; }, 1800);
    showToast(`✅ Code "${code}" copied!`);
  });
});

/* ================================================================
   NEWSLETTER
   ================================================================ */
document.getElementById("nlSubmit").addEventListener("click", () => {
  const name  = document.getElementById("nlName").value.trim();
  const email = document.getElementById("nlEmail").value.trim();
  if (!name || !email || !email.includes("@")) {
    const form = document.getElementById("nlForm");
    form.style.animation = "none"; form.offsetHeight;
    form.style.animation = "shake .4s ease";
    return;
  }
  document.getElementById("nlForm").style.display = "none";
  document.getElementById("nlSuccess").style.display = "";
  document.querySelector(".nl-note").style.display = "none";
  showToast("🌿 Welcome to the GreenBasket family!");
});

// Shake keyframe
const shakeStyle = document.createElement("style");
shakeStyle.textContent = `@keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(5px)} }`;
document.head.appendChild(shakeStyle);

/* ================================================================
   CATEGORY RIPPLE
   ================================================================ */
document.querySelectorAll(".cat-card").forEach(card => {
  card.addEventListener("click", e => {
    const ripple = document.createElement("span");
    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.8;
    ripple.style.cssText = `position:absolute;width:${size}px;height:${size}px;top:${e.clientY-rect.top-size/2}px;left:${e.clientX-rect.left-size/2}px;background:rgba(58,107,53,.12);border-radius:50%;transform:scale(0);animation:ripple-out .55s ease-out forwards;pointer-events:none;`;
    card.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

/* ================================================================
   PARALLAX
   ================================================================ */
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const rings = document.querySelectorAll(".circle-ring");
  rings.forEach((r, i) => { r.style.transform = `rotate(${y * (i%2===0 ? 0.05 : -0.04)}deg)`; });
}, { passive:true });

/* ================================================================
   SCROLL REVEAL
   ================================================================ */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -36px 0px" });
  document.querySelectorAll(".reveal:not(.visible)").forEach(el => obs.observe(el));
}
initReveal();

/* ================================================================
   TOAST
   ================================================================ */
const toastEl  = document.getElementById("toast");
const toastMsg = document.getElementById("toastMsg");
let toastTimer;
function showToast(msg) {
  toastMsg.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
}

/* ================================================================
   SMOOTH SCROLL
   ================================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior:"smooth" }); }
  });
});

/* ================================================================
   WISHLIST
   ================================================================ */
let wishlist = JSON.parse(localStorage.getItem('gb-wishlist') || '[]');

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(i => i !== id);
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    showToast('Added to wishlist ♥');
  }
  localStorage.setItem('gb-wishlist', JSON.stringify(wishlist));
  // Update wishlist button state in DOM
  document.querySelectorAll(`.wish-btn[data-wid="${id}"]`).forEach(btn => {
    btn.textContent = wishlist.includes(id) ? '♥' : '♡';
    btn.style.color = wishlist.includes(id) ? '#e05252' : '';
  });
}

// Add wishlist buttons to products via delegation on prodGrid
prodGrid.addEventListener("click", e => {
  const btn = e.target.closest(".wish-btn");
  if (btn) {
    e.stopPropagation();
    toggleWishlist(parseInt(btn.dataset.wid));
  }
});

/* Override renderProducts to inject wishlist buttons */
const _origRenderProducts = renderProducts;

/* ================================================================
   RECENTLY VIEWED
   ================================================================ */
let recentlyViewed = JSON.parse(sessionStorage.getItem('gb-recent') || '[]');

function trackView(id) {
  recentlyViewed = [id, ...recentlyViewed.filter(i => i !== id)].slice(0, 6);
  sessionStorage.setItem('gb-recent', JSON.stringify(recentlyViewed));
  renderRecentlyViewed();
}

function renderRecentlyViewed() {
  const section = document.getElementById('recentlyViewed');
  const grid = document.getElementById('recentGrid');
  if (!recentlyViewed.length) { section.style.display = 'none'; return; }
  section.style.display = '';
  grid.innerHTML = '';
  recentlyViewed.forEach(id => {
    const p = PRODUCTS.find(pr => pr.id === id);
    if (!p) return;
    const el = document.createElement('div');
    el.className = 'prod-card';
    el.innerHTML = `
      <span class="prod-tag">${p.tag}</span>
      <div class="prod-visual">${p.emoji}</div>
      <div class="prod-body">
        <p class="prod-unit">${p.unit}</p>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="prod-foot">
          <span class="prod-price">₹${p.price}</span>
          <button class="add-btn" data-id="${p.id}" aria-label="Add to basket">+</button>
        </div>
      </div>
    `;
    el.addEventListener('click', e => {
      const btn = e.target.closest('.add-btn');
      if (btn) addToCart(parseInt(btn.dataset.id));
    });
    grid.appendChild(el);
  });
}

// Track product views on add-to-cart
prodGrid.addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (btn) trackView(parseInt(btn.dataset.id));
});

/* ================================================================
   PINCODE AVAILABILITY CHECK
   ================================================================ */
const DELIVERABLE_PINCODES = {
  '782001': 'Nagaon', '782002': 'Nagaon', '782101': 'Kampur',
  '781001': 'Guwahati', '781003': 'Guwahati', '781005': 'Guwahati',
  '785001': 'Jorhat', '784001': 'Tezpur'
};

const pincodeBtn = document.getElementById('pincodeBtn');
const pincodeResult = document.getElementById('pincodeResult');
if (pincodeBtn) {
  pincodeBtn.addEventListener('click', () => {
    const pin = document.getElementById('pincodeInput').value.trim();
    if (pin.length !== 6 || isNaN(pin)) {
      pincodeResult.textContent = '✗ Please enter a valid 6-digit pincode';
      pincodeResult.style.color = '#ffb3b3';
      pincodeResult.style.display = 'inline';
      return;
    }
    if (DELIVERABLE_PINCODES[pin]) {
      pincodeResult.textContent = `✓ We deliver to ${DELIVERABLE_PINCODES[pin]} (${pin})!`;
      pincodeResult.style.color = '#b3ffb3';
    } else {
      pincodeResult.textContent = '✗ Sorry, we don\'t deliver to this pincode yet.';
      pincodeResult.style.color = '#ffb3b3';
    }
    pincodeResult.style.display = 'inline';
  });
  document.getElementById('pincodeInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') pincodeBtn.click();
  });
}

/* ================================================================
   LANGUAGE TOGGLE (Assamese / English)
   ================================================================ */
const langToggle = document.getElementById('langToggle');
const langLabel  = document.getElementById('langLabel');
let currentLang  = 'en';

const translations = {
  'en': {
    heroH1: 'Your <em>Desi</em> Grocery,<br>Fresh Every Day.',
    heroP: 'From farm-fresh sabzi to premium masalas, whole dals to artisan pickles — everything your kitchen needs, delivered straight to your door.',
    langBtn: 'অস',
  },
  'as': {
    heroH1: 'আপোনাৰ <em>দেশী</em> গেলামেল,<br>প্ৰতিদিন টাজা।',
    heroP: 'পথাৰৰ পেজাৰ পৰা প্ৰিমিয়াম মছলালৈ, সম্পূৰ্ণ দাল পৰা আচাৰলৈ — আপোনাৰ ৰন্ধনঘৰৰ সকলো প্ৰয়োজন, আপোনাৰ দুৱাৰত পৰিবেশন।',
    langBtn: 'EN',
  }
};

if (langToggle) {
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'as' : 'en';
    document.documentElement.setAttribute('data-lang', currentLang === 'as' ? 'as' : '');
    langLabel.textContent = translations[currentLang].langBtn;

    const heroH1 = document.querySelector('.hero-text h1');
    const heroP  = document.querySelector('.hero-text p');
    if (heroH1) heroH1.innerHTML = translations[currentLang].heroH1;
    if (heroP)  heroP.textContent = translations[currentLang].heroP;

    showToast(currentLang === 'as' ? 'ভাষা সলনি হ\'ল: অসমীয়া' : 'Language: English');
  });
}

/* ================================================================
   INIT
   ================================================================ */
renderProducts();
renderCart();
renderRecentlyViewed();
