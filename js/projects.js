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
document.querySelector('#discord-bot a[href="#server-infrastructure"]').addEventListener('click', openInfrastructure);
if (location.hash === '#server-infrastructure') openInfrastructure();
