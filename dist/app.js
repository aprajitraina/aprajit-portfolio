const milestones = [
  { year: 2026, chapter: '05', category: 'THE PRESENT', range: 'JUL 2026 — NOW', title: 'Building at enterprise scale.', description: 'Engineering an ATS integration platform at Aon, connecting enterprise clients through reliable routing, authentication, and observability.', stat: '2M+ MONTHLY REQUESTS' },
  { year: 2024, chapter: '04', category: 'INTEGRATION ERA', range: 'DEC 2024 — JUL 2026', title: 'One platform. Many partners.', description: 'A reusable ASP.NET Core and React integration layer for more than 25 insurance partners, replacing 40+ point-to-point links.', stat: '25+ INSURANCE PARTNERS' },
  { year: 2023, chapter: '03', category: 'THE FULL STACK', range: 'MAR 2023 — NOV 2024', title: 'Modernizing what matters.', description: 'Rebuilding legacy CRM workflows with .NET 8, React, and clean architecture—creating better tools for 200+ internal users.', stat: '200+ DAILY USERS' },
  { year: 2022, chapter: '02', category: 'FIRST PRINCIPLES', range: 'SEP 2022 — FEB 2023', title: 'Where the code began.', description: 'My first engineering role at Ebix: integrating insurer APIs for real-world quotes, premiums, and proposal workflows.', stat: 'FIRST PRODUCTION INTEGRATIONS' },
  { year: 2019, chapter: '01', category: 'THE FOUNDATION', range: '2019 — 2023', title: 'Curiosity into craft.', description: 'Studied Computer Science & Engineering at ITS Engineering College, building the foundations for a career in software.', stat: 'B.TECH · COMPUTER SCIENCE' }
];
const projects = {
  aon: { period: 'AON · JUL 2026 — PRESENT', title: 'ATS Integration Platform', description: 'Making enterprise integrations work reliably, at scale.', challenge: 'A platform connecting 1,000+ applicant-tracking systems and enterprise clients requires flexible routing, consistent authentication, reliable operations, and the observability to diagnose complex integration issues.', work: 'Improved proxy routing and payload mapping, built CI/CD automation for MapAuth, developed React onboarding features, introduced correlation-ID tracing, and applied Claude-based automation to engineering workflows.', impact: '2M+ requests/month · 99.9% uptime · ~45% faster diagnosis', stack: ['C#', 'ASP.NET Core', 'React', 'Azure DevOps', 'REST APIs', 'Claude'] },
  ebix: { period: 'EBIX · DEC 2024 — JUL 2026', title: 'Insurance Integration Portal', description: 'One reusable platform connecting dozens of insurance partners.', challenge: 'Disconnected insurer integrations created slow onboarding, duplicated logic, and a difficult-to-maintain web of point-to-point connections.', work: 'Built a unified integration layer with ASP.NET Core and React, developed shared API components and reusable insurer frameworks, and optimized high-volume quote endpoints with Redis caching and database tuning.', impact: '25+ partners · 40+ links replaced · 30% lower API latency', stack: ['ASP.NET Core', 'React', 'Redis', 'MySQL', 'Docker', 'Azure DevOps'] },
  crm: { period: 'EBIX · SEP 2023 — NOV 2024', title: 'CRM Modernization', description: 'A new foundation for a legacy business-critical system.', challenge: 'The legacy PHP CRM had grown into tightly coupled modules that slowed delivery and made evolution harder.', work: 'Migrated the application to .NET 8 and React, refactored 15+ modules into clean architecture services, and developed REST APIs, reusable UI components, and operational dashboards.', impact: '15+ modules modernized · 30+ components · 200+ daily users', stack: ['.NET 8', 'React', 'REST APIs', 'Clean Architecture', 'SQL'] }
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

// Follow the reference's narrative: personal hello → interactive doors → time travel → work.
const page = $('main');
page.insertBefore($('.transition-strip'), $('#timeline'));
page.insertBefore($('#work'), $('#timeline'));
const roleTitles = ['Full Stack Engineer', 'Integration Engineer', 'AI-Focused Developer'];
let roleIndex = 0;
const roleLabel = $('#rotating-role');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roleTitles.length;
    roleLabel.classList.remove('swap');
    void roleLabel.offsetWidth;
    roleLabel.textContent = roleTitles[roleIndex];
    roleLabel.classList.add('swap');
  }, 3200);
}
$('#intro-theme-toggle').addEventListener('click', () => {
  const dark = document.body.classList.toggle('intro-dark');
  $('#intro-theme-toggle').setAttribute('aria-label', dark ? 'Switch intro to light theme' : 'Switch intro to dark theme');
});
let currentMilestone = 0;
function setMilestone(index) {
  currentMilestone = Math.max(0, Math.min(milestones.length - 1, index));
  const m = milestones[currentMilestone];
  const year = $('#hero-year');
  year.classList.remove('animate');
  void year.offsetWidth;
  year.textContent = m.year;
  year.classList.add('animate');
  $('#year-category').textContent = m.category;
  $('#year-range').textContent = m.range;
  $('#milestone-index').textContent = `CHAPTER ${m.chapter} / 05`;
  $('#milestone-heading').textContent = m.title;
  $('#milestone-description').textContent = m.description;
  $('#milestone-stat').textContent = m.stat;
  $('#prev-year').disabled = currentMilestone === 0;
  $('#next-year').disabled = currentMilestone === milestones.length - 1;
  $$('.year-select').forEach((b) => { const selected = +b.dataset.year === m.year; b.classList.toggle('active', selected); b.setAttribute('aria-pressed', selected ? 'true' : 'false'); });
}
$$('.year-select').forEach((button) => button.addEventListener('click', () => setMilestone(milestones.findIndex((m) => m.year === +button.dataset.year))));
$('#prev-year').addEventListener('click', () => setMilestone(currentMilestone - 1));
$('#next-year').addEventListener('click', () => setMilestone(currentMilestone + 1));
setMilestone(0);

const dialog = $('#project-dialog');
const cardButtons = $$('.door-card');
let activeProject = 'aon';
let returnFocus = null;
function openProject(key) {
  const p = projects[key]; if (!p) return;
  activeProject = key;
  if (dialog.hidden) returnFocus = document.activeElement;
  $('#dialog-overline').textContent = p.period;
  $('#dialog-title').textContent = p.title;
  $('#dialog-description').textContent = p.description;
  $('#dialog-challenge').textContent = p.challenge;
  $('#dialog-work').textContent = p.work;
  $('#dialog-impact').textContent = p.impact;
  $('#dialog-stack').replaceChildren(...p.stack.map((skill) => { const tag = document.createElement('span'); tag.textContent = skill; return tag; }));
  dialog.hidden = false;
  document.body.classList.add('dialog-open');
  $('#dialog-close').focus();
}
function closeProject() {
  dialog.hidden = true;
  document.body.classList.remove('dialog-open');
  if (returnFocus?.focus) returnFocus.focus();
}
cardButtons.forEach((button) => button.addEventListener('click', () => openProject(button.dataset.project)));
$$('.showcase-button').forEach((button) => button.addEventListener('click', () => openProject(button.dataset.project)));
$('#dialog-close').addEventListener('click', closeProject);
dialog.querySelector('[data-close]').addEventListener('click', closeProject);
$('#dialog-next').addEventListener('click', () => { const keys = Object.keys(projects); openProject(keys[(keys.indexOf(activeProject) + 1) % keys.length]); });
document.addEventListener('keydown', (event) => {
  if (dialog.hidden) return;
  if (event.key === 'Escape') closeProject();
  if (event.key === 'Tab') { const focusable = $$('button, a[href]').filter((el) => dialog.contains(el)); const first = focusable[0]; const last = focusable[focusable.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); } }
});

const mobileToggle = $('#mobile-menu-toggle');
mobileToggle.addEventListener('click', () => { const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true'; mobileToggle.setAttribute('aria-expanded', String(!isOpen)); mobileToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu'); $('#mobile-menu').hidden = isOpen; });
$$('#mobile-menu a').forEach((a) => a.addEventListener('click', () => { $('#mobile-menu').hidden = true; mobileToggle.setAttribute('aria-expanded','false'); mobileToggle.setAttribute('aria-label','Open menu'); }));
$('#current-year').textContent = new Date().getFullYear();
if (matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.addEventListener('pointermove', (e) => { document.documentElement.style.setProperty('--pointer-x', `${e.clientX}px`); document.documentElement.style.setProperty('--pointer-y', `${e.clientY}px`); }, { passive: true });

