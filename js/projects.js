const viewer = document.querySelector('#image-viewer');
const preview = viewer.querySelector('img');
document.querySelectorAll('.project-image').forEach(button => {
  button.addEventListener('click', () => {
    const source = button.querySelector('img');
    preview.src = source.src;
    preview.alt = source.alt;
    viewer.querySelector('h3').textContent = button.parentElement.querySelector('h3').textContent;
    viewer.showModal();
  });
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});

const examples = document.querySelectorAll('.bot-examples button');
const conversations = document.querySelectorAll('.bot-messages > div');
examples.forEach((button, index) => {
  button.addEventListener('click', () => {
    examples.forEach((option, i) => {
      option.setAttribute('aria-pressed', String(i === index));
      conversations[i].hidden = i !== index;
    });
  });
});

const infrastructure = document.querySelector('#server-infrastructure');
function openInfrastructure() {
  infrastructure.open = true;
}
document.querySelector('#discord-bot a').addEventListener('click', openInfrastructure);
if (location.hash === '#server-infrastructure') openInfrastructure();
