// One step per diagram node, in the order that a request reaches each system.
const walkthroughs = {
  aon: [
    "The client starts a hiring request. A correlation ID ties the events together.",
    "The proxy maps fields to the destination schema and routes the payload.",
    "The applicant tracking system responds. The same ID helps locate a failed handoff.",
  ],
  ebix: [
    "A customer requests an insurance quote.",
    "The shared API accepts a common set of fields and selects the insurer.",
    "The chosen adapter maps those fields into the insurer’s format.",
  ],
  crm: [
    "A sales or operations user submits a change in React.",
    "An ASP.NET Core endpoint passes the request to the relevant service.",
    "The service applies the CRM rules independently of the user interface.",
  ],
  qa: [
    "FastAPI starts a browser test run.",
    "Pytest coordinates the selected tests.",
    "Selenium runs the browser interactions.",
    "The platform collects evidence, prepares a report, and sends a notification.",
  ],
};

for (const figure of document.querySelectorAll(".flow")) {
  const project = figure.closest(".case");
  const steps = walkthroughs[project.id];
  const button = figure.querySelector(".step-through");
  const description = figure.querySelector(".step-description");
  const nodes = [...figure.querySelectorAll("svg rect")];
  let current = -1;
  button.addEventListener("click", () => {
    current = current === steps.length - 1 ? -1 : current + 1;
    nodes.forEach((node, index) => {
      // Parallel adapters and outputs share the final stage.
      node.classList.toggle("highlight", Math.min(index, steps.length - 1) === current);
    });
    description.textContent =
      current < 0 ? "" : `${current + 1} / ${steps.length} · ${steps[current]}`;
    let label = "Next step";
    if (current < 0) label = "Walk through";
    if (current === steps.length - 1) label = "Finish";
    button.firstChild.textContent = label + " ";
  });
}
