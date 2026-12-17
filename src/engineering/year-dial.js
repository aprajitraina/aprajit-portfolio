// The same arc positions the scale, pointer and progress stroke.
const dial = document.querySelector(".year-dial");
const scale = dial.querySelector(".dial-ticks");
const arc = dial.querySelector("#dial-arc");
const arcLength = arc.getTotalLength();
const center = { x: 250, y: 240 };
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const year = document.querySelector("#big-year");
const digits = [...year.textContent];
const ticksPerMilestone = 20;
const milestones = dial.closest(".journey-title").querySelectorAll("nav a").length;
const divisions = (milestones - 1) * ticksPerMilestone;

for (let tick = 0; tick <= divisions; tick++) {
  const point = arc.getPointAtLength((tick * arcLength) / divisions);
  const inset = tick % ticksPerMilestone === 0 ? 0.19 : tick % 5 === 0 ? 0.14 : 0.096;
  const line = document.createElementNS(arc.namespaceURI, "line");
  for (const axis of ["x", "y"]) {
    const radius = point[axis] - center[axis];
    line.setAttribute(axis + "1", center[axis] + radius * 0.94);
    line.setAttribute(axis + "2", center[axis] + radius * (1 - inset));
  }
  line.style.animationDelay = `${tick * 5}ms`;
  scale.append(line);
}

let lastProgress;
export function movePointer(progress) {
  if (progress === lastProgress) return;
  lastProgress = progress;
  const point = arc.getPointAtLength(arcLength * progress);
  const angle = Math.atan2(point.x - center.x, center.y - point.y);
  dial.style.setProperty("--angle", `${angle}rad`);
  dial.style.setProperty("--remaining", 1 - progress);
}

function createReel(digit, index) {
  const viewport = document.createElement("span");
  viewport.className = "digit-window";
  viewport.style.animationDelay = `${index * 65}ms`;
  const reel = document.createElement("span");
  reel.className = "digit-reel";
  // Repeat zero at the end so crossing a decade continues in the same direction.
  for (const number of "01234567890") {
    const glyph = document.createElement("span");
    glyph.textContent = number;
    reel.append(glyph);
  }
  reel.style.transform = `translateY(-${digit}em)`;
  viewport.append(reel);
  return viewport;
}

const windows = digits.map(createReel);
year.replaceChildren(...windows);
// At a slow scroll the scale enters first, followed by the numbers.
if ("IntersectionObserver" in window && !reduced.matches) {
  const entrance = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      entrance.unobserve(target);
      target.classList.remove("waiting");
      if (!reduced.matches) target.classList.add("entered");
    }
  });
  for (const element of [dial, year]) {
    element.classList.add("waiting");
    entrance.observe(element);
  }
}

let displayed = Number(digits.join(""));
let destination = displayed;
let frame;

function paintYear(value) {
  displayed = value;
  const whole = Math.floor(value);
  const fraction = value - whole;

  windows.forEach((viewport, index) => {
    const place = 10 ** (windows.length - index - 1);
    const digit = Math.floor(whole / place) % 10;
    // Higher places only turn on the last step before a carry (e.g. 19 → 20).
    const phase = (whole + 1) % place === 0 ? fraction : 0;
    const position = digit + phase;
    const reel = viewport.firstChild;
    const transform = `translateY(-${position}em)`;
    if (reel.style.transform === transform) return;
    reel.style.transform = transform;
    viewport.classList.toggle("rolling", phase > 0);
    if (phase) {
      reel.children[digit].style.transform = `rotateX(${phase * 70}deg)`;
      reel.children[digit + 1].style.transform = `rotateX(${(phase - 1) * 70}deg)`;
    } else {
      reel.children[digit].style.removeProperty("transform");
    }
  });
}

export function rollYear(target, instant = false) {
  if (target === destination && !instant) return;
  cancelAnimationFrame(frame);
  destination = target;
  if (instant || reduced.matches || target === displayed) {
    paintYear(target);
    return;
  }
  // Retarget from the visible position, including when the user reverses mid-roll.
  const from = displayed;
  const duration = Math.min(780, 460 + 76 * Math.abs(target - from));
  const start = performance.now();
  function roll(now) {
    const time = Math.max(0, (now - start) / duration);
    if (time >= 1 || reduced.matches) {
      paintYear(target);
      return;
    }
    const eased = 1 - (1 - time) ** 3 * (1 + 2 * time);
    paintYear(from + (target - from) * eased);
    frame = requestAnimationFrame(roll);
  }
  frame = requestAnimationFrame(roll);
}
