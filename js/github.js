const scroller = document.querySelector('#githubScroller');
const list = document.querySelector('#githubRepoList');
const [previous, next] = document.querySelectorAll('[aria-controls="githubScroller"]');
const statusLine = document.querySelector('#repo-status');

function updateControls() {
  previous.disabled = scroller.scrollLeft <= 1;
  next.disabled = scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 1;
}

function moveCard(direction) {
  if (list.children.length < 2) return;
  const step = list.children[1].offsetLeft - list.children[0].offsetLeft;
  scroller.scrollBy({left: direction * step});
}

previous.addEventListener('click', () => moveCard(-1));
next.addEventListener('click', () => moveCard(1));
scroller.addEventListener('scroll', updateControls, {passive: true});
new ResizeObserver(updateControls).observe(scroller);
scroller.addEventListener('keydown', event => {
  if (event.target !== scroller || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  moveCard(event.key === 'ArrowRight' ? 1 : -1);
});

function repositoryCard(repo) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = 'https://github.com/KrishPAdmin/' + encodeURIComponent(repo.name);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  const name = document.createElement('h3');
  name.textContent = repo.name;
  const date = document.createElement('time');
  date.dateTime = repo.updated_at;
  date.textContent = 'Updated ' + new Date(repo.updated_at).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
  const description = document.createElement('p');
  description.textContent = repo.description || (repo.default_branch ? 'Default branch · ' + repo.default_branch : '');
  const stats = document.createElement('div');
  const language = document.createElement('span');
  language.textContent = repo.language || 'Repository';
  const stars = document.createElement('span');
  stars.textContent = '☆ ' + repo.stargazers_count;
  stars.setAttribute('aria-label', repo.stargazers_count + ' stars');
  stats.append(language, stars);
  link.append(date, name, description, stats);
  item.append(link);
  return item;
}

function displayRepos(repos, message = '') {
  list.replaceChildren(...repos.map(repositoryCard));
  scroller.parentElement.hidden = !repos.length;
  statusLine.textContent = message;
  updateControls();
}

async function loadRepositories() {
  const key = 'kp-public-repos-v2';
  let cached;
  try {
    const entry = JSON.parse(localStorage.getItem(key));
    if (entry?.repos?.length && Array.isArray(entry.repos)) {
      cached = entry;
      if (Date.now() - entry.saved < 15 * 60 * 1000) {
        displayRepos(entry.repos);
        return;
      }
    }
  } catch { /* The carousel also works without browser storage. */ }

  try {
    const response = await fetch('https://api.github.com/users/KrishPAdmin/repos?per_page=100&sort=updated', {
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) throw new Error('GitHub request failed');
    const data = await response.json();
    const repos = data.filter(repo => !repo.fork && !repo.archived).slice(0, 10)
      .map(({name, description, updated_at, language, default_branch, stargazers_count}) =>
        ({name, description, updated_at, language, default_branch, stargazers_count}));
    displayRepos(repos, repos.length ? '' : 'No public repositories to display.');
    try {
      localStorage.setItem(key, JSON.stringify({repos, saved: Date.now()}));
    } catch { /* Storage is optional. */ }
  } catch {
    if (cached) displayRepos(cached.repos, 'Showing saved repositories while GitHub is unavailable.');
    else displayRepos([], 'The live feed is unavailable. You can still browse my repositories below.');
  }
}

loadRepositories();
