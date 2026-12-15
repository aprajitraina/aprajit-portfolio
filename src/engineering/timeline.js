const chapters = [...document.querySelectorAll(".chapter")];
const yearLinks = [...document.querySelectorAll(".journey-title nav a")];
const year = document.querySelector("#big-year");
// Each digit has its own vertical reel, so unchanged digits stay still.
let currentYear = year.textContent;
const reels = Array.from(currentYear, (digit) => {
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
const archive = document.querySelector("#timeline");
const archiveControls = document.querySelector(".journey-title");
const scrubber = document.querySelector("#career-scrubber");
const stop = document.querySelector("#career-stop");
const compactArchive = matchMedia("(max-width: 760px)");
let activeIndex = -1;

function showStop(index) {
  const { year: chapterYear } = chapters[index].dataset;
  const title = chapters[index].querySelector("h3").textContent;
  scrubber.value = index;
  scrubber.setAttribute("aria-valuetext", `${chapterYear}: ${title}`);
  scrubber.style.setProperty("--progress", `${(index / (chapters.length - 1)) * 100}%`);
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

export function updateChapter() {
  const stickyTop = parseFloat(getComputedStyle(archiveControls).top);
  const readingLine = stickyTop + (compactArchive.matches ? archiveControls.offsetHeight : 0) + 24;
  const index = chapters.findLastIndex(
    (chapter) => chapter.getBoundingClientRect().top <= readingLine,
  );
  selectChapter(Math.max(0, index));
}

scrubber.max = chapters.length - 1;
document.querySelector(".timeline-scrubber").hidden = false;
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

new ResizeObserver(resizeArchive).observe(archiveControls);
resizeArchive();
