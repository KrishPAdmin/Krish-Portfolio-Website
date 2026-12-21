// Share the skill list while keeping each section's open state independent.
const journeySkills = document.querySelector('.toolkit').cloneNode(true);
journeySkills.querySelectorAll('details').forEach(group => {
  group.open = group === journeySkills.lastElementChild;
});
document.querySelector('#journey-skills').replaceWith(journeySkills);

const rail = document.querySelector('.page-scroll');
const slider = rail.querySelector('input');
const percent = rail.querySelector('span');

function scrollDistance() {
  return document.documentElement.scrollHeight - window.innerHeight;
}

function updateRail() {
  const distance = scrollDistance();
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
updateRail();
