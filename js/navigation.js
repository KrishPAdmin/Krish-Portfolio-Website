const rail = document.querySelector('.page-scroll');
const slider = rail.querySelector('input');
const percent = rail.querySelector('span');

function scrollDistance() {
  return document.documentElement.scrollHeight - window.innerHeight;
}

function updateRail() {
  const distance = scrollDistance();
  highlightSection();
  rail.hidden = distance <= 0;
  const progress = Math.min(100, Math.max(0, 100 * window.scrollY / (distance || 1)));
  slider.value = progress;
  rail.style.setProperty('--progress', progress + '%');
  percent.textContent = Math.round(progress) + '%';
  slider.setAttribute('aria-valuetext', percent.textContent);
}

slider.addEventListener('input', () => {
  window.scrollTo({top: scrollDistance() * slider.valueAsNumber / 100, behavior: 'instant'});
});
slider.addEventListener('keydown', event => {
  const steps = {ArrowDown: 48, ArrowUp: -48, PageDown: innerHeight * .9, PageUp: -innerHeight * .9};
  if (Object.hasOwn(steps, event.key)) {
    event.preventDefault();
    window.scrollBy({top: steps[event.key], behavior: 'instant'});
  }
});
window.addEventListener('scroll', updateRail, {passive: true});
window.addEventListener('resize', updateRail);
new ResizeObserver(updateRail).observe(document.body);

document.querySelector('#yearNow').textContent = new Date().getFullYear();

const menu = document.querySelector('#mobileMenu');
const toggle = document.querySelector('[aria-controls="mobileMenu"]');
const picker = rail.querySelector('.section-picker');
const sections = menu.querySelector('.sections');
// The phone menu groups About Me and Projects. The scroll picker follows document order.
const sectionList = sections.cloneNode(true);
const sectionLinks = Array.from(sectionList.querySelectorAll('a'));
const portfolio = document.body.dataset.site === "portfolio";
const targets = !portfolio ? sectionLinks.map(link => document.querySelector(link.hash)) : Array.from(document.querySelectorAll('main section[id], footer[id]'))
  .filter(target => sectionLinks.some(link => link.hash === '#' + target.id));
for (const target of targets) {
  sectionList.append(sectionLinks.find(link => link.hash === '#' + target.id));
}
picker.append(sectionList);

toggle.addEventListener('click', () => {
  menu.showModal();
  toggle.setAttribute('aria-expanded', 'true');
});
menu.addEventListener('close', () => toggle.setAttribute('aria-expanded', 'false'));
menu.addEventListener('click', event => {
  if (event.target === menu || event.target.closest('a')) menu.close();
});
matchMedia('(max-width: 64em)').addEventListener('change', () => menu.close());

const shortcuts = document.querySelectorAll('.sections a');
const headerSections = !portfolio ? [] : document.querySelectorAll('.header__link[href^="#"]');
let currentSection;
function highlightSection() {
  const atEnd = window.scrollY >= scrollDistance() - 2;
  const active = atEnd ? targets.at(-1) :
    targets.filter(section => section.getBoundingClientRect().top <= Math.max(portfolio ? 110 : 0, innerHeight * .38)).at(-1);
  if (currentSection === active) return;
  currentSection = active;
  // The GitHub feed and the project gallery share the Projects navigation link.
  const heading = ['github-projects', 'contact'].includes(active?.id) ? 'projects' : active?.id;
  for (const link of headerSections) {
    if (link.hash === '#' + heading) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  for (const link of shortcuts) {
    if (link.hash === '#' + active?.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

rail.addEventListener('pointerenter', () => rail.classList.remove('dismissed'));
slider.addEventListener('focus', () => rail.classList.remove('dismissed'));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (picker.contains(document.activeElement)) slider.focus();
  rail.classList.add('dismissed');
});
picker.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const target = document.querySelector(link.hash);
  rail.classList.add('dismissed');
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  target.focus({preventScroll: true});
  target.scrollIntoView({behavior: 'instant', block: 'start'});
});

if (portfolio && location.hash === '#about-2') {
  history.replaceState(null, '', '#about');
  document.querySelector('#about').scrollIntoView({behavior: 'instant'});
}
updateRail();

const motionButton = document.querySelector('.motion-control');
const circuit = document.querySelector('.circuit');
function setMotionPaused(paused) {
  circuit.classList.toggle('paused', paused);
  motionButton.textContent = paused ? 'Resume animations' : 'Pause animations';
}
try {
  setMotionPaused(localStorage.getItem('background-paused') === 'true');
} catch { /* Storage is optional. */ }
motionButton.hidden = false;
motionButton.addEventListener('click', () => {
  const paused = !circuit.classList.contains('paused');
  setMotionPaused(paused);
  try {
    localStorage.setItem('background-paused', String(paused));
  } catch { /* Keep the preference for this page only. */ }
});

// Observe the title text itself so a subtitle never sits above the light.
const headingObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    entry.target.classList.toggle('in-view', entry.isIntersecting);
  }
}, {rootMargin: '-90px 0px 0px'});
const headings = document.querySelectorAll(
  'main h1, main h2:not(.heading-sec), main .heading-sec__main'
);
// Measure the text, including nested spans and the widest line of a wrapped title.
function sizeHeadingLight(heading) {
  const range = document.createRange();
  range.selectNodeContents(heading);
  const text = range.getBoundingClientRect();
  const box = heading.getBoundingClientRect();
  heading.style.setProperty('--rule-start', (text.left - box.left) + 'px');
  heading.style.setProperty('--rule-width', text.width + 'px');
}

const headingSizes = new ResizeObserver(entries => {
  for (const entry of entries) sizeHeadingLight(entry.target);
});
document.fonts.ready.then(() => headings.forEach(sizeHeadingLight));

for (const heading of headings) {
  // Sample once per heading so each sweep retains its phase on re-entry.
  const duration = 5 + Math.random() * 2;
  heading.style.setProperty('--sweep-time', duration + 's');
  heading.style.setProperty('--sweep-delay', -Math.random() * duration * 2 + 's');
  heading.classList.add('title-signal');
  headingSizes.observe(heading);
  headingObserver.observe(heading);
}
