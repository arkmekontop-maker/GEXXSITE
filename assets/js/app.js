/* GEXX ONLINE — storefront interactions. Vanilla JS, no dependencies. */

const DISCORD_URL = "https://discord.gg/eu5KZppqDN";

const PRODUCTS = {
  roblox: {
    name: "GEXX Roblox",
    tag: "External",
    blurb: "External ESP and aimbot for Roblox. No injection, no executor, no game files touched — the overlay reads the client from outside and draws on top of it.",
    features: ["Aimbot", "Player ESP", "Skeleton", "Tracers", "Stream-proof", "Auto-update"],
    plans: [
      { id: "7d", label: "7 days", note: "Trial run", price: 7.99 },
      { id: "30d", label: "30 days", note: "Full access", price: 14.99, popular: true },
      { id: "lifetime", label: "Lifetime", note: "Pay once", price: 39.99 },
    ],
  },
  cs2: {
    name: "GEXX CS2",
    tag: "Internal",
    blurb: "Internal CS2 cheat with a DX11 overlay. Humanized aimbot, full ESP suite, bomb timer and radar — rebuilt for every game build.",
    features: ["Aimbot + RCS", "Skeleton ESP", "Bomb timer", "Radar", "Stream-proof", "Cloud configs"],
    plans: [
      { id: "30d", label: "30 days", note: "Full access", price: 24.99 },
      { id: "90d", label: "90 days", note: "Best value", price: 59.99, popular: true },
      { id: "lifetime", label: "Lifetime", note: "Pay once", price: 119.99 },
    ],
  },
  ark: {
    name: "GEXX ARK: SA",
    tag: "External + scripts",
    blurb: "ARK: Survival Ascended with aimbot, full ESP, a desync suite and a script engine. Works on Steam, Epic and the Windows Store / WinGDK build.",
    features: ["Aimbot", "Tame & player ESP", "Desync", "Script engine", "WinGDK", "Stream-proof"],
    plans: [
      { id: "30d", label: "30 days", note: "Full access", price: 19.99 },
      { id: "90d", label: "90 days", note: "Best value", price: 44.99, popular: true },
      { id: "lifetime", label: "Lifetime", note: "Pay once", price: 79.99 },
    ],
  },
};

const dialog = document.getElementById("productDialog");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalBlurb = document.getElementById("modalBlurb");
const modalFeatures = document.getElementById("modalFeatures");
const planList = document.getElementById("planList");
const modalTotal = document.getElementById("modalTotal");
const modalBuy = document.getElementById("modalBuy");

const money = (value) => `$${value.toFixed(2)}`;

function updateTotal() {
  const selected = planList.querySelector("input:checked");
  if (!selected) return;
  modalTotal.textContent = money(Number(selected.dataset.price));
  const product = dialog.dataset.product;
  const plan = selected.value;
  modalBuy.href = `${DISCORD_URL}?product=${encodeURIComponent(product)}&plan=${encodeURIComponent(plan)}`;
}

function openProduct(key) {
  const product = PRODUCTS[key];
  if (!product) return;

  dialog.dataset.product = key;
  modalTag.textContent = product.tag;
  modalTitle.textContent = product.name;
  modalBlurb.textContent = product.blurb;
  modalFeatures.innerHTML = product.features.map((feature) => `<span>${feature}</span>`).join("");

  planList.innerHTML = product.plans
    .map(
      (plan, index) => `
        <label class="plan">
          <input type="radio" name="plan" value="${plan.id}" data-price="${plan.price}" ${index === 0 ? "checked" : ""}>
          <span class="plan-info">
            <span class="plan-radio"></span>
            <span>
              <b>${plan.label}</b>
              <small>${plan.note}</small>
            </span>
          </span>
          <span class="plan-price">${money(plan.price)}</span>
          ${plan.popular ? '<span class="plan-badge">Popular</span>' : ""}
        </label>`,
    )
    .join("");

  updateTotal();
  dialog.showModal();
  document.body.classList.add("modal-open");
}

document.querySelectorAll("[data-open-product]").forEach((button) => {
  button.addEventListener("click", () => openProduct(button.dataset.openProduct));
});

planList.addEventListener("change", updateTotal);

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => dialog.close());
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
});

/* ---------- mobile nav ---------- */

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

menuToggle.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

/* ---------- header state ---------- */

const header = document.getElementById("siteHeader");
const setHeaderState = () => header.classList.toggle("scrolled", window.scrollY > 6);
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

/* ---------- reveal on scroll ---------- */

const revealTargets = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("in-view"));
}

/* ---------- live clock ---------- */

const clock = document.getElementById("utcClock");

function tickClock() {
  const time = new Date().toLocaleTimeString("en-GB", {
    timeZone: "UTC",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  clock.textContent = `${time} UTC`;
}

tickClock();
setInterval(tickClock, 1000);

/* ---------- footer year ---------- */

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- cursor glow ---------- */

if (window.matchMedia("(pointer: fine)").matches) {
  const glow = document.getElementById("cursorGlow");
  let frame = 0;

  window.addEventListener(
    "pointermove",
    (event) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
        frame = 0;
      });
    },
    { passive: true },
  );
} else {
  document.getElementById("cursorGlow").remove();
}

/* ---------- product card spotlight ---------- */

document.querySelectorAll(".product-card").forEach((card) => {
  card.addEventListener(
    "pointermove",
    (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    },
    { passive: true },
  );
});

/* ---------- faq accordion ---------- */

document.querySelectorAll(".faq-item").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll(".faq-item[open]").forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});
