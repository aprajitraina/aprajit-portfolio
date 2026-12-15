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
// Each digit has its own vertical reel, so unchanged digits stay still.
let currentYear = year.textContent;
const reels = Array.from(currentYear, digit => {
  const window = document.createElement("span");
  window.className = "digit-window";
  const reel = document.createElement("span");
  reel.className = "digit-reel";
  for (let n = 0; n <= 9; n++) {
    const value = document.createElement("span");
    value.textContent = String(n);
    reel.append(value);
  }
  reel.style.transform = `translateY(-${digit}em)`;
  window.append(reel);
  return window;
});
year.replaceChildren(...reels);
function setYear(value) {
  if (value === currentYear) return;
  currentYear = value;
  reels.forEach((window, i) => {
    window.firstChild.style.transform = `translateY(-${value[i]}em)`;
  });
}
const archive = select("#timeline");
const archiveControls = select(".journey-title");
const scrubber = select("#career-scrubber");
const stop = select("#career-stop");
const compactArchive = matchMedia("(max-width: 760px)");
let activeIndex = -1;

function showStop(index) {
  const { year: chapterYear } = chapters[index].dataset;
  const title = chapters[index].querySelector("h3").textContent;
  scrubber.value = index;
  scrubber.setAttribute("aria-valuetext", `${chapterYear}: ${title}`);
  scrubber.style.setProperty("--progress", `${index / (chapters.length - 1) * 100}%`);
  stop.textContent = `${index + 1} / ${chapters.length}`;
  setYear(chapterYear);
}

function selectChapter(index) {
  if (index === activeIndex) return;
  chapters[activeIndex]?.removeAttribute("data-active");
  yearLinks[activeIndex]?.removeAttribute("aria-current");
  activeIndex = index;
  chapters[index].setAttribute("data-active", "");
  yearLinks[index].setAttribute("aria-current", "date");
  showStop(index);
}

function updateChapter() {
  const readingLine = compactArchive.matches ? 60 + archiveControls.offsetHeight + 20 : 110;
  const index = chapters.findLastIndex(
    (chapter) => chapter.getBoundingClientRect().top <= readingLine,
  );
  selectChapter(Math.max(0, index));
}

scrubber.max = chapters.length - 1;
select(".timeline-scrubber").hidden = false;
scrubber.addEventListener("input", () => showStop(scrubber.valueAsNumber));
scrubber.addEventListener("change", () => {
  const index = scrubber.valueAsNumber;
  const chapter = chapters[index];
  const hash = `#${chapter.id}`;
  if (location.hash !== hash) history.pushState(null, "", hash);
  selectChapter(index);
  chapter.scrollIntoView({ behavior: "instant" });
});

function resizeArchive() {
  archive.style.setProperty("--archive-controls-height", `${archiveControls.offsetHeight}px`);
  updateChapter();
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
new ResizeObserver(resizeArchive).observe(archiveControls);
resizeArchive();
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
try { explicitTheme = ["light", "dark"].includes(localStorage.getItem("engineering-theme")); } catch {}
function applyTheme(dark) {
  document.documentElement.classList.toggle("night", dark);
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.title = dark ? "Switch to light mode" : "Switch to dark mode";
  select('meta[name="theme-color"]').content = dark ? "#282c27" : "#f8f6f1";
}
applyTheme(document.documentElement.classList.contains("night"));
themeButton.addEventListener("click", () => {
  const dark = !document.documentElement.classList.contains("night");
  explicitTheme = true;
  applyTheme(dark);
  try { localStorage.setItem("engineering-theme", dark ? "dark" : "light"); } catch {}
});
systemTheme.addEventListener("change", event => {
  if (!explicitTheme) applyTheme(event.matches);
});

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

const destination = select("#route");
const traces = [...document.querySelectorAll(".trace")];
const endpoints = [...document.querySelectorAll(".endpoints text")];
const packet = select("#packet");
const receipt = select("#receipt");
const messages = [
  "Candidate record mapped and delivered to ATS.",
  "Quote payload mapped and delivered to the insurer.",
  "Contact update mapped and delivered to CRM.",
];
let traceFrame = 0;
function resetTrace() {
  cancelAnimationFrame(traceFrame);
  packet.setAttribute("opacity", "0");
  traces.forEach((line, index) => {
    line.classList.toggle("active", index === destination.selectedIndex);
    endpoints[index].classList.toggle(
      "active",
      index === destination.selectedIndex,
    );
  });
  receipt.textContent = "Choose a destination to trace a sample request.";
}
destination.addEventListener("change", resetTrace);
resetTrace();
select("#send").addEventListener("click", () => {
  resetTrace();
  const index = destination.selectedIndex;
  const paths = [select("#incoming"), traces[index]];
  const lengths = paths.map((path) => path.getTotalLength());
  const start = performance.now();
  function draw(now) {
    const phase = (now - start) / 580;
    if (phase >= 2 || reduced.matches) {
      packet.setAttribute("opacity", "0");
      receipt.textContent = "200 OK · " + messages[index];
      return;
    }
    const step = Math.floor(Math.max(0, phase));
    const point = paths[step].getPointAtLength((phase - step) * lengths[step]);
    packet.setAttribute("cx", point.x);
    packet.setAttribute("cy", point.y);
    packet.setAttribute("opacity", "1");
    traceFrame = requestAnimationFrame(draw);
  }
  receipt.textContent = "Mapping and routing sample payload…";
  draw(start);
});
const shade = document.createElement("span");
shade.className = "pointer-shade";
shade.setAttribute("aria-hidden", "true");
let shadeHost;
function clearShade() {
  shade.remove();
  shadeHost = null;
}
document.addEventListener(
  "pointermove",
  (event) => {
    if (event.pointerType !== "mouse" || reduced.matches || !fine.matches)
      return clearShade();
    const host = event.target.closest(
      ".router, header, #home, .statusbar, .gallery, .journey, .cases, .about, footer",
    );
    if (!host) return clearShade();
    if (host !== shadeHost) {
      shadeHost = host;
      host.classList.add("shade-host");
      host.append(shade);
    }
    const bounds = host.getBoundingClientRect();
    shade.style.transform =
      "translate(" +
      (event.clientX - bounds.left) +
      "px," +
      (event.clientY - bounds.top) +
      "px)";
  },
  { passive: true },
);
document.documentElement.addEventListener("pointerleave", clearShade);
window.addEventListener("blur", clearShade);
