const dialog = document.querySelector(".router");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const destination = document.querySelector("#route");
const traces = [...document.querySelectorAll(".trace")];
const endpoints = [...document.querySelectorAll(".endpoints text")];
const packet = document.querySelector("#packet");
const receipt = document.querySelector("#receipt");
const mappings = [
  "candidate.id → applicantId",
  "vehicle.year → manufactureYear",
  "contact.email → emailAddress",
];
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
    endpoints[index].classList.toggle("active", index === destination.selectedIndex);
  });
  document.querySelector("#mapping").textContent = mappings[destination.selectedIndex];
  receipt.textContent = "Send a simulated request to trace its route.";
}
destination.addEventListener("change", resetTrace);
resetTrace();
document.querySelector("#send").addEventListener("click", () => {
  resetTrace();
  const index = destination.selectedIndex;
  const paths = [document.querySelector("#incoming"), traces[index]];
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

document.querySelectorAll(".assembly button").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.hasAttribute("data-route")) destination.selectedIndex = Number(button.dataset.route);
    resetTrace();
    dialog.showModal();
    destination.focus();
  });
});
dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", resetTrace);
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  )
    dialog.close();
});
