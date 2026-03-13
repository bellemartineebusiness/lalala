// ── Types ────────────────────────────────────────────────────
interface Service {
  icon: string;
  title: string;
  description: string;
}

// ── Data ─────────────────────────────────────────────────────
const services: Service[] = [
  {
    icon: "🎨",
    title: "Webbdesign",
    description:
      "Moderna, responsiva gränssnitt som ser fantastiska ut på alla enheter.",
  },
  {
    icon: "⚡",
    title: "Webbutveckling",
    description:
      "Snabb och skalbar kod byggd med de senaste teknikerna, inklusive TypeScript.",
  },
  {
    icon: "🔍",
    title: "SEO & Prestanda",
    description:
      "Optimerade sidor som rankar högt och laddas blixtsnabbt.",
  },
];

// ── Helpers ───────────────────────────────────────────────────
function getElement<T extends Element>(selector: string): T {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`Element "${selector}" not found`);
  return el;
}

function createCard({ icon, title, description }: Service): HTMLElement {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <div class="card-icon" aria-hidden="true">${icon}</div>
    <h3>${title}</h3>
    <p>${description}</p>
  `;
  return card;
}

// ── Animate hero on load ──────────────────────────────────────
function animateHero(): void {
  const title = document.getElementById("hero-title");
  const tagline = document.querySelector<HTMLElement>(".tagline");
  const btn = document.getElementById("cta-btn");

  requestAnimationFrame(() => {
    title?.classList.add("visible");
    tagline?.classList.add("visible");
    setTimeout(() => btn?.classList.add("visible"), 300);
  });
}

// ── Render service cards ──────────────────────────────────────
function renderCards(): void {
  const container = getElement<HTMLDivElement>("#cards-container");
  services.forEach((s) => container.appendChild(createCard(s)));
}

// ── Footer year ───────────────────────────────────────────────
function setFooter(): void {
  const el = document.getElementById("footer-text");
  if (el) el.textContent = `© ${new Date().getFullYear()} lalala. Alla rättigheter förbehållna.`;
}

// ── CTA scroll ────────────────────────────────────────────────
function setupCTA(): void {
  const btn = document.getElementById("cta-btn");
  btn?.addEventListener("click", () => {
    document.getElementById("tjanster")?.scrollIntoView({ behavior: "smooth" });
  });
}

// ── Contact form ──────────────────────────────────────────────
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: HTMLInputElement | HTMLTextAreaElement): boolean {
  const value = field.value.trim();
  let valid = value.length > 0;
  if (valid && field instanceof HTMLInputElement && field.type === "email") {
    valid = EMAIL_RE.test(value);
  }
  field.classList.toggle("error", !valid);
  return valid;
}

function setupContactForm(): void {
  const form = getElement<HTMLFormElement>("#contact-form");
  const statusEl = getElement<HTMLParagraphElement>("#form-status");

  form.addEventListener("submit", (e: Event) => {
    e.preventDefault();

    const nameField = getElement<HTMLInputElement>("#name");
    const emailField = getElement<HTMLInputElement>("#email");
    const messageField = getElement<HTMLTextAreaElement>("#message");

    const allValid = [
      validateField(nameField),
      validateField(emailField),
      validateField(messageField),
    ].every(Boolean);

    if (!allValid) {
      statusEl.textContent = "Vänligen fyll i alla fält.";
      statusEl.className = "form-status error";
      return;
    }

    // Simulate sending
    statusEl.textContent = "Skickar…";
    statusEl.className = "form-status";

    setTimeout(() => {
      form.reset();
      statusEl.textContent = "Tack! Vi återkommer snart. 🎉";
      statusEl.className = "form-status success";
    }, 800);
  });
}

// ── Init ──────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  animateHero();
  renderCards();
  setFooter();
  setupCTA();
  setupContactForm();
});
