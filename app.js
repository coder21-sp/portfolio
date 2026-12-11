const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let preference;
try {
  preference = localStorage.getItem("theme");
} catch {
  // The switch still works when storage is unavailable.
}
function applyTheme() {
  const dark = preference ? preference === "dark" : systemTheme.matches;
  root.dataset.theme = dark ? "dark" : "light";
  themeToggle.textContent = dark ? "Light mode" : "Dark mode";
}
applyTheme();
themeToggle.hidden = false;
themeToggle.addEventListener("click", () => {
  preference = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme();
  try {
    localStorage.setItem("theme", preference);
  } catch {
    // Use the in-memory preference.
  }
});
systemTheme.addEventListener("change", applyTheme);

const menu = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
const mobile = window.matchMedia("(max-width: 45rem)");
function setMenu(open) {
  navigation.hidden = mobile.matches && !open;
  menu.hidden = !mobile.matches;
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
}
setMenu(false);
mobile.addEventListener("change", () => setMenu(false));
menu.addEventListener("click", () => setMenu(navigation.hidden));
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobile.matches && !navigation.hidden) {
    setMenu(false);
    menu.focus();
  }
});
document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const status = document.getElementById("formStatus");
  let submitting = false;
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submitting || !contactForm.reportValidity()) return;
    submitting = true;
    submitButton.disabled = true;
    contactForm.setAttribute("aria-busy", "true");
    status.textContent = "Sending your message…";
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!response.ok) {
        status.textContent =
          response.status === 429
            ? "Too many attempts. Please wait a little before trying again, or email me directly."
            : "Your message could not be sent. Please try again, or email me directly.";
        return;
      }
      status.textContent = "Message sent. Taking you to the confirmation page…";
      window.location.assign(
        new URL("thank-you.html", window.location.href).href,
      );
    } catch {
      status.textContent =
        "We couldn’t confirm delivery. Please check your connection and try again, or email me directly.";
    } finally {
      window.clearTimeout(timeout);
      submitting = false;
      submitButton.disabled = false;
      contactForm.removeAttribute("aria-busy");
    }
  });
}

const motionToggle = document.querySelector(".motion-toggle");
const techTrack = document.querySelector(".tech-track");
motionToggle?.addEventListener("click", () => {
  const paused = techTrack.classList.toggle("paused");
  motionToggle.setAttribute("aria-pressed", String(paused));
  motionToggle.textContent = paused ? "Resume motion" : "Pause motion";
});
