const viewEl = document.getElementById('view');
const navLinks = document.querySelectorAll('.side-nav-links a[data-nav]');

function route() {
  let key = location.hash.slice(1) || 'home';
  if (!window.views[key]) key = 'home';

  viewEl.innerHTML = '';
  window.views[key](viewEl);

  document.body.dataset.page = key;
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.nav === key));

  if (key === 'groups' || key === 'tsc') groupMenu.classList.add('open');

  closeNav();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
