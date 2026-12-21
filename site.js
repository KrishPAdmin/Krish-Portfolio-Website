const menu = document.querySelector('button[aria-controls="nav"]');
const nav = document.querySelector('#nav');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
nav.addEventListener('focusout', event => {
  if (event.relatedTarget && !nav.contains(event.relatedTarget) && event.relatedTarget !== menu) setMenu(false);
});
document.documentElement.classList.add('js');

async function loadRepos() {
  const list = document.querySelector('#repos');
  try {
    const response = await fetch('https://api.github.com/users/KrishPAdmin/repos?per_page=100&sort=updated',
      { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error('GitHub unavailable');
    const repos = await response.json();
    for (const repo of repos.filter(r => !r.fork && !r.archived).slice(0, 6)) {
      const link = document.createElement('a');
      link.href = 'https://github.com/KrishPAdmin/' + encodeURIComponent(repo.name);
      const title = document.createElement('h3');
      title.textContent = repo.name;
      const description = document.createElement('p');
      description.textContent = repo.description || repo.language || 'View on GitHub ↗';
      link.append(title, description);
      list.append(link);
    }
  } catch {
    list.textContent = 'The live feed is unavailable. View all repositories on GitHub above.';
  }
}

loadRepos();
