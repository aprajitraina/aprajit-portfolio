import { updateChapter } from "./timeline.js";
import "./demo.js";
import "./diagrams.js";

const select = (selector) => document.querySelector(selector);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const fine = matchMedia("(hover: hover) and (pointer: fine)");
const role = select("#role");
const titles = [
  "Senior Software Engineer",
  "Integration Engineer",
  "Full Stack Developer",
  "AI & Automation Enthusiast",
];
let titleIndex = 0;
setInterval(() => {
  if (reduced.matches || document.hidden || role.getBoundingClientRect().bottom < 0) return;
  titleIndex = (titleIndex + 1) % titles.length;
  role.textContent = titles[titleIndex];
  role.animate(
    [
      { opacity: 0, transform: "translateY(3px)" },
      { opacity: 1, transform: "none" },
    ],
    350,
  );
}, 5500);

const menu = select(".menu");
const nav = select("header nav");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.classList.toggle("open", open);
}
menu.addEventListener("click", () => {
  const open = !nav.classList.contains("open");
  toggleMenu(open);
  if (open) nav.querySelector("a").focus({ preventScroll: true });
});
document.addEventListener("focusin", (event) => {
  if (nav.classList.contains("open") && !event.target.closest("header")) toggleMenu(false);
});
nav.addEventListener("click", () => toggleMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
let doorTimer;
document.querySelectorAll(".door").forEach((door) => {
  door.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    clearTimeout(doorTimer);
    document.querySelector(".door.open")?.classList.remove("open");
    door.classList.add("open");
    doorTimer = setTimeout(
      () => {
        const target = select(door.hash);
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        location.hash = door.hash;
        target.scrollIntoView();
        setTimeout(() => door.classList.remove("open"), 650);
      },
      reduced.matches ? 0 : 450,
    );
  });
});

const navLinks = [...nav.querySelectorAll("a")];
const sections = [...document.querySelectorAll("main > section, footer")];
let activeSection;
function updateNavigation() {
  const marker = innerHeight * 0.32;
  const visible = sections.findLast((section) => section.getBoundingClientRect().top <= marker);
  const sectionId = visible?.id || "home";
  if (activeSection === sectionId) return;
  activeSection = sectionId;
  const destinations = { showcase: "work", certifications: "about" };
  const current = destinations[sectionId] || sectionId;
  for (const link of navLinks) {
    if (link.hash === "#" + current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
document.addEventListener("click", (event) => {
  if (nav.classList.contains("open") && !event.target.closest("header")) toggleMenu(false);
});
matchMedia("(max-width: 760px)").addEventListener("change", () => toggleMenu(false));
let scheduled = false;
function syncScroll() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    updateNavigation();
    updateChapter();
    scheduled = false;
  });
}
addEventListener("scroll", syncScroll, { passive: true });
addEventListener("resize", syncScroll);
syncScroll();
const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});
function showTime() {
  select("#clock").textContent = formatter.format(new Date()) + " IST";
}
showTime();
setInterval(showTime, 30000);
const themeButton = select("#theme");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
let explicitTheme = false;
try {
  explicitTheme = ["light", "dark"].includes(localStorage.getItem("engineering-theme"));
} catch {}
function applyTheme(dark) {
  document.documentElement.classList.toggle("night", dark);
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.title = dark ? "Switch to light mode" : "Switch to dark mode";
  select('meta[name="theme-color"]').content = dark ? "#101216" : "#fafaf8";
}
applyTheme(document.documentElement.classList.contains("night"));
themeButton.addEventListener("click", () => {
  const dark = !document.documentElement.classList.contains("night");
  explicitTheme = true;
  applyTheme(dark);
  try {
    localStorage.setItem("engineering-theme", dark ? "dark" : "light");
  } catch {}
});
systemTheme.addEventListener("change", (event) => {
  if (!explicitTheme) applyTheme(event.matches);
});

function addMagneticHover(button, strength) {
  function reset() {
    button.style.removeProperty("transform");
  }

  button.addEventListener("pointermove", (event) => {
    if (!fine.matches || reduced.matches || event.pointerType !== "mouse") return;
    const bounds = button.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * strength;
    const y = (event.clientY - bounds.top - bounds.height / 2) * strength;
    button.style.transform = `translate(${x}px, ${y}px)`;
  }, { passive: true });
  button.addEventListener("pointerleave", reset);
  button.addEventListener("pointercancel", reset);
  fine.addEventListener("change", reset);
  reduced.addEventListener("change", reset);
}

addMagneticHover(select(".btn"), 0.075);
addMagneticHover(select(".main-site-link"), 0.15);
const assembly = select(".assembly");
const pointerLight = document.createElement("span");
pointerLight.className = "pointer-light";
pointerLight.setAttribute("aria-hidden", "true");
document.body.append(pointerLight);
function clearLight() {
  pointerLight.hidden = true;
  assembly.style.removeProperty("transform");
}
clearLight();
document.addEventListener(
  "pointermove",
  (event) => {
    if (reduced.matches || !fine.matches || event.pointerType !== "mouse") return clearLight();
    pointerLight.hidden = false;
    pointerLight.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
    if (!event.target.closest(".assembly")) {
      assembly.style.removeProperty("transform");
      return;
    }
    const rect = assembly.parentElement.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    assembly.style.transform = `perspective(1100px) rotateY(${x * 9}deg) rotateX(${-y * 7}deg)`;
  },
  { passive: true },
);
document.documentElement.addEventListener("pointerleave", clearLight);
window.addEventListener("blur", clearLight);
reduced.addEventListener("change", clearLight);

// Keep all content visible when motion or observation is unavailable.
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target;
        reveal.unobserve(target);
        if (reduced.matches) continue;
        target.animate(
          [
            { opacity: 0.4, transform: "translateY(18px)" },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: 550,
            easing: "cubic-bezier(.22,.7,.28,1)",
            delay: target.classList.contains("door")
              ? [...target.parentElement.children].indexOf(target) * 65
              : 0,
            fill: "backwards",
          },
        );
        if (target.classList.contains("flow")) target.classList.add("traced");
      }
    },
    { threshold: 0.12 },
  );
  document
    .querySelectorAll(".door,.section-head,.flow,.about-lead,.mail")
    .forEach((el) => reveal.observe(el));
}
