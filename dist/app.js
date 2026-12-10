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
  if (
    reduced.matches ||
    document.hidden ||
    role.getBoundingClientRect().bottom < 0
  )
    return;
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

const plate = select(".plate");
plate.addEventListener("pointermove", (event) => {
  if (reduced.matches || !fine.matches) return;
  const rect = plate.getBoundingClientRect();
  plate.style.setProperty(
    "--px",
    ((event.clientX - rect.left) / rect.width - 0.5) * 9 + "px",
  );
  plate.style.setProperty(
    "--py",
    ((event.clientY - rect.top) / rect.height - 0.5) * 7 + "px",
  );
});
plate.addEventListener("pointerleave", () => {
  plate.style.removeProperty("--px");
  plate.style.removeProperty("--py");
});
select("#inspect").addEventListener("click", (event) => {
  const labels = select(".callouts");
  labels.hidden = !labels.hidden;
  const button = event.currentTarget;
  button.textContent = labels.hidden ? "+" : "−";
  button.setAttribute("aria-pressed", String(!labels.hidden));
  button.setAttribute(
    "aria-label",
    labels.hidden ? "Show part labels" : "Hide part labels",
  );
  button.title = button.getAttribute("aria-label");
});
const menu = select(".menu");
const nav = select("header nav");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.classList.toggle("open", open);
}
menu.addEventListener("click", () =>
  toggleMenu(!nav.classList.contains("open")),
);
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
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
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
const chapters = [...document.querySelectorAll(".chapter")];
const yearLinks = [...document.querySelectorAll(".journey-title nav a")];
const year = select("#big-year");
function updateChapter() {
  const chapter =
    chapters
      .filter(
        (item) =>
          item.getBoundingClientRect().top <= Math.max(36, innerHeight * 0.08),
      )
      .at(-1) || chapters[0];
  yearLinks.forEach((link) => {
    if (link.hash === "#" + chapter.id)
      link.setAttribute("aria-current", "date");
    else link.removeAttribute("aria-current");
  });
  if (year.textContent === chapter.dataset.year) return;
  year.textContent = chapter.dataset.year;
  if (!reduced.matches) year.animate([{ opacity: 0.3 }, { opacity: 1 }], 350);
}
let scheduled = false;
addEventListener(
  "scroll",
  () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      updateChapter();
      scheduled = false;
    });
  },
  { passive: true },
);
updateChapter();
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
select("#theme").addEventListener("click", () =>
  document.body.classList.toggle("night"),
);

const workButton = select(".btn");
workButton.addEventListener("pointermove", (event) => {
  if (!fine.matches || reduced.matches) return;
  const bounds = workButton.getBoundingClientRect();
  const x = (event.clientX - bounds.left - bounds.width / 2) * 0.075;
  const y = (event.clientY - bounds.top - bounds.height / 2) * 0.075;
  workButton.style.transform = `translate(${x}px, ${y}px)`;
});
workButton.addEventListener("pointerleave", () =>
  workButton.style.removeProperty("transform"),
);
if (!reduced.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }) => {
          if (!reduced.matches)
            target.animate(
              [
                { opacity: 0.6, transform: "translateY(9px)" },
                { opacity: 1, transform: "none" },
              ],
              { duration: 420, easing: "ease-out" },
            );
          observer.unobserve(target);
        });
    },
    { threshold: 0.15 },
  );
  document
    .querySelectorAll(".flow")
    .forEach((figure) => observer.observe(figure));
}
