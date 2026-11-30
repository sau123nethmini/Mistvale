/* =========================================
   Mistvale — interactions & animations
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  /* ---------- Header: hide on scroll down, show on scroll up ---------- */
  const header = $("#header");
  let lastY = 0;
  const dots = $$(".dots a");
  const sections = ["home", "drinks", "story", "find", "gallery"].map(id => document.getElementById(id));
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (!header.classList.contains("menu-open")) header.classList.toggle("hide", y > lastY && y > 200);
    lastY = y;
    let idx = 0;
    sections.forEach((s, i) => { if (y >= s.offsetTop - window.innerHeight / 2) idx = i; });
    dots.forEach((d, i) => d.classList.toggle("active", i === idx));
  }, { passive: true });

  /* ---------- Mobile menu ---------- */
  const navBtn = $("#navBtn");
  navBtn.addEventListener("click", () => {
    const open = header.classList.toggle("menu-open");
    navBtn.classList.toggle("open", open);
    navBtn.setAttribute("aria-expanded", open);
  });
  $$(".nav-side a").forEach(a => a.addEventListener("click", () => {
    header.classList.remove("menu-open");
    navBtn.classList.remove("open");
  }));

  /* ---------- Falling leaves in the hero ---------- */
  const leaves = $("#leaves");
  function dropLeaf() {
    const l = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    l.setAttribute("viewBox", "0 0 40 24");
    l.classList.add("leaf");
    l.innerHTML = '<use href="#leaf"/>';
    l.style.left = Math.random() * 100 + "%";
    l.style.setProperty("--dx", (Math.random() * 200 - 100) + "px");
    l.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
    l.style.animationDuration = 6 + Math.random() * 5 + "s";
    leaves.appendChild(l);
    l.addEventListener("animationend", () => l.remove());
  }
  if (!reduce) { for (let i = 0; i < 3; i++) setTimeout(dropLeaf, i * 700); setInterval(dropLeaf, 1600); }

  /* ---------- Hero slider (auto-rotating) ---------- */
  const heroSlides = [
    { title: "IT'S TIME! BOBA TIME!", sub: "Sip · Chew · Smile", desc: "One sip and you can't stop. Soft pearls, fresh milk and real tea, shaken just for you.", tea: "#FFD6E2", straw: "#A8DDB0", foam: "#FFFFFF" },
    { title: "FRESH MATCHA MOMENTS", sub: "Green · Calm · Cosy", desc: "Smooth stone-ground matcha with fresh milk and a little strawberry love on the bottom.", tea: "#BFE6C4", straw: "#F7A8C2", foam: "#FFFFFF" },
    { title: "CLOUD FOAM IS HERE", sub: "Soft · Fluffy · Misty", desc: "Oolong milk tea under a cloud of salted cheese foam. Misty's very favourite.", tea: "#EBCDB0", straw: "#F7A8C2", foam: "#FFF7EC" }
  ];
  let heroI = 0;
  const heroCup = $("#heroCup");
  function showHero(i) {
    const s = heroSlides[i];
    $("#heroNum").textContent = String(i + 1).padStart(2, "0");
    $("#heroTitle").textContent = s.title;
    $("#heroSub").textContent = s.sub;
    $("#heroDesc").textContent = s.desc;
    heroCup.style.setProperty("--tea", s.tea);
    heroCup.style.setProperty("--straw", s.straw);
    heroCup.style.setProperty("--foam", s.foam);
    ["#heroTitle", "#heroSub", "#heroDesc"].forEach(sel => restart($(sel), "fade-swap"));
    restart(heroCup, "fade-swap");
  }
  setInterval(() => { heroI = (heroI + 1) % heroSlides.length; showHero(heroI); }, 5000);

  /* ---------- Featured drink + carousel ---------- */
  const drinks = [
    { name: "Brown Sugar Boba", en: "Brown sugar syrup · fresh milk · warm pearls", desc: "Caramel-y brown sugar swirls down the cup over fresh milk and pearls cooked every 3 hours.", price: "Rs. 950", tag: "Best seller", tea: "#EBCDB0" },
    { name: "Strawberry Matcha", en: "Matcha latte · strawberry purée", desc: "Smooth matcha latte layered over fresh strawberry. Pretty in pink and green, just like Misty.", price: "Rs. 1,050", tag: "Misty's pick", tea: "#BFE6C4", straw: "#F7A8C2" },
    { name: "Taro Milk Tea", en: "Taro · black tea · fresh milk", desc: "Sweet, nutty taro blended into creamy milk tea with chewy pearls.", price: "Rs. 900", tag: "Creamy", tea: "#E3D6F5" },
    { name: "Mango Passion", en: "Green tea · mango · passion fruit", desc: "A sunny fruit tea shaken with mango and passion fruit, topped with popping boba.", price: "Rs. 850", tag: "Fruity", tea: "#FFE9A8", pearl: "#F5A25D", straw: "#A8DDB0" },
    { name: "Lychee Rose", en: "Jasmine tea · lychee · rose", desc: "Light jasmine tea with lychee, a hint of rose and soft lychee jelly.", price: "Rs. 900", tag: "Refreshing", tea: "#FFD6E2", pearl: "#FFFFFF", straw: "#A8DDB0" },
    { name: "Misty Cloud Latte", en: "Oolong milk tea · cheese foam", desc: "Roasty oolong milk tea under a fluffy salted cheese foam cloud.", price: "Rs. 1,100", tag: "Cloud-soft", tea: "#F5E6D3", foam: "#FFF7EC", straw: "#A8DDB0" }
  ];

  const track = $("#drinkTrack");
  const featCup = $("#featCup");
  track.innerHTML = drinks.map((d, i) => `
    <button class="mini${i === 0 ? " active" : ""}" data-i="${i}" aria-label="Show ${d.name}"
      style="--tea:${d.tea};--pearl:${d.pearl || "#4A2C22"};--straw:${d.straw || "#F7A8C2"};--foam:${d.foam || "#FFF7EC"}">
      <svg viewBox="0 0 140 260" aria-hidden="true"><use href="#tallcup"/></svg>
      <b>${d.name}</b><small>${d.price}</small>
    </button>`).join("");

  function showDrink(i) {
    const d = drinks[i];
    $("#featName").innerHTML = `${d.name} <small>(M / L)</small>`;
    $("#featEn").textContent = d.en;
    $("#featDesc").textContent = d.desc;
    $("#featPrice").textContent = d.price;
    $("#featTag").textContent = d.tag;
    featCup.style.setProperty("--tea", d.tea);
    featCup.style.setProperty("--pearl", d.pearl || "#4A2C22");
    featCup.style.setProperty("--straw", d.straw || "#F7A8C2");
    featCup.style.setProperty("--foam", d.foam || "#FFF7EC");
    restart(featCup, "swap");
    $$(".mini").forEach((m, j) => m.classList.toggle("active", j === i));
  }
  track.addEventListener("click", e => {
    const m = e.target.closest(".mini");
    if (m) showDrink(+m.dataset.i);
  });

  let page = 0;
  const perView = () => (window.innerWidth <= 760 ? 2 : 4);
  function slideTrack() {
    const max = Math.max(0, drinks.length - perView());
    page = Math.min(Math.max(page, 0), max);
    track.style.transform = `translateX(-${page * (100 / perView())}%)`;
  }
  $("#nextDrink").addEventListener("click", () => { page = page >= drinks.length - perView() ? 0 : page + 1; slideTrack(); });
  $("#prevDrink").addEventListener("click", () => { page = page <= 0 ? drinks.length - perView() : page - 1; slideTrack(); });
  window.addEventListener("resize", slideTrack);

  /* ---------- Shop finder slider + map pin ---------- */
  const shops = [
    { name: "Mistvale Colombo 07", area: "Colombo", phone: "[Phone number]", addr: "[Shop address]", pin: [96, 268] },
    { name: "Mistvale Kandy", area: "Kandy", phone: "[Phone number]", addr: "[Shop address]", pin: [170, 170] },
    { name: "Mistvale Galle", area: "Galle", phone: "[Phone number]", addr: "[Shop address]", pin: [120, 320] }
  ];
  let shopI = 0;
  const pin = $("#mapPin");
  function showShop(i) {
    const s = shops[i];
    $("#shopNum").textContent = String(i + 1).padStart(2, "0");
    $("#shopName").textContent = s.name;
    $("#shopArea").textContent = s.area;
    $("#shopPhone").textContent = s.phone;
    $("#shopAddr").textContent = s.addr;
    $("#mapLabel").textContent = s.area;
    pin.setAttribute("transform", `translate(${s.pin[0]} ${s.pin[1]})`);
    restart($("#shopCard"), "fade-swap");
  }
  $("#nextShop").addEventListener("click", () => { shopI = (shopI + 1) % shops.length; showShop(shopI); });
  $("#prevShop").addEventListener("click", () => { shopI = (shopI - 1 + shops.length) % shops.length; showShop(shopI); });

  /* ---------- Scroll reveal ---------- */
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); } });
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el, i) => {
    if (el.closest(".mosaic")) el.style.transitionDelay = (i % 5) * 0.08 + "s";
    obs.observe(el);
  });

  /* ---------- Parallax on the hero stage ---------- */
  const stage = document.querySelector(".hero-stage");
  if (!reduce) {
    document.querySelector(".hero").addEventListener("mousemove", e => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      stage.style.transform = `translate(${x}px, ${y}px)`;
    });
  }
});
