const viewer = document.querySelector('#image-viewer');
const preview = viewer.querySelector('img');
document.querySelectorAll('[aria-haspopup="dialog"][aria-controls="image-viewer"]').forEach(button => {
  button.addEventListener('click', () => {
    const project = button.closest('article');
    const source = project.querySelector('img');
    const title = project.querySelector('h3').textContent;
    preview.src = source.src;
    preview.alt = source.closest('.site-preview') ? 'Landing page of ' + title : source.alt;
    viewer.querySelector('h3').textContent = title;
    viewer.showModal();
  });
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
