import { movePointer, rollYear } from "./year-dial.js";

const archive = document.querySelector("#timeline");
const controls = archive.querySelector(".journey-title");
const rail = archive.querySelector(".chapters");
const chapters = [...rail.querySelectorAll(".chapter")];
const markers = chapters.map((chapter) => chapter.querySelector("small"));
const yearLinks = [...controls.querySelectorAll("nav a")];
const scrubber = document.querySelector("#career-scrubber");
const counter = document.querySelector("#career-stop");
const last = chapters.length - 1;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let activeIndex = -1;
let previewing = false;
let lastPosition;

function showStop(index, instant = false) {
  const chapter = chapters[index];
  const title = chapter.querySelector("h3").textContent;
  const year = chapter.dataset.year;
  scrubber.value = index;
  scrubber.setAttribute("aria-valuetext", `${year}: ${title}`);
  scrubber.style.setProperty("--progress", `${(index / last) * 100}%`);
  counter.textContent = `${index + 1} / ${chapters.length}`;
  rollYear(Number(year), instant);
}

function selectChapter(index) {
  if (index === activeIndex) return;
  const initial = activeIndex === -1;
  chapters[activeIndex]?.removeAttribute("data-active");
  yearLinks[activeIndex]?.removeAttribute("aria-current");
  activeIndex = index;
  chapters[index].setAttribute("data-active", "");
  yearLinks[index].setAttribute("aria-current", "date");
  showStop(index, initial);
}

// Use the same offsets as native fragment links, accounting for the sticky mobile controls.
export function updateChapter() {
  if (previewing) return;
  const bounds = archive.getBoundingClientRect();
  if (bounds.top > innerHeight || bounds.bottom < 0) return;

  const readingLine =
    parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) +
    parseFloat(getComputedStyle(chapters[0]).scrollMarginTop);
  const offsets = chapters.map((chapter) => chapter.getBoundingClientRect().top - readingLine);
  const start = Math.max(
    0,
    offsets.findLastIndex((offset) => offset <= 0),
  );
  const fraction =
    start === last ? 0 : Math.max(0, -offsets[start] / (offsets[start + 1] - offsets[start]));
  const position = start + fraction;
  const index = Math.round(position);
  const progress = reduced.matches ? index : position;
  if (progress === lastPosition) return;
  lastPosition = progress;
  const current = chapters[start];
  const marker = markers[start];
  const next = markers[start + 1];
  const markerY = current.offsetTop + marker.offsetTop + marker.offsetHeight / 2;
  const nextY = next
    ? chapters[start + 1].offsetTop + next.offsetTop + next.offsetHeight / 2
    : markerY;
  const y = markerY + (nextY - markerY) * (progress - start);

  selectChapter(index);
  movePointer(progress / last);
  rail.style.setProperty("--rail-height", `${y}px`);
}

scrubber.max = last;
showStop(0, true);
controls.querySelector(".timeline-scrubber").hidden = false;
scrubber.addEventListener("input", () => {
  previewing = true;
  lastPosition = undefined;
  const index = scrubber.valueAsNumber;
  showStop(index);
  movePointer(index / last);
});

scrubber.addEventListener("change", () => {
  previewing = false;
  const index = scrubber.valueAsNumber;
  const chapter = chapters[index];
  const hash = `#${chapter.id}`;
  if (location.hash !== hash) history.pushState(null, "", hash);
  selectChapter(index);
  chapter.scrollIntoView({ behavior: "instant" });
  updateChapter();
});

function cancelPreview() {
  if (!previewing) return;
  previewing = false;
  showStop(activeIndex);
  updateChapter();
}

scrubber.addEventListener("pointercancel", cancelPreview);
scrubber.addEventListener("blur", cancelPreview);
scrubber.addEventListener("pointerup", () => requestAnimationFrame(cancelPreview));

function resizeArchive() {
  archive.style.setProperty("--archive-controls-height", `${controls.offsetHeight}px`);
  lastPosition = undefined;
  updateChapter();
}

const archiveObserver = new ResizeObserver(resizeArchive);
archiveObserver.observe(controls);
archiveObserver.observe(rail);
reduced.addEventListener("change", updateChapter);
resizeArchive();

const educationTrigger = archive.querySelector(".education-trigger");
const educationDialog = document.querySelector("#education-dialog");
educationTrigger.hidden = false;
educationTrigger.addEventListener("click", () => educationDialog.showModal());
