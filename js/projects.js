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
