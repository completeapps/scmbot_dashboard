window.views = {};

window.hero = function (title, subtitle) {
  return `
    <section class="hero">
      <h1 class="hero-title">${title}</h1>
      <p class="hero-subtitle">${subtitle}</p>
    </section>
  `;
};

const menuToggle = document.getElementById('menuToggle');
const sideNav = document.getElementById('sideNav');
const sideNavClose = document.getElementById('sideNavClose');
const sideNavBackdrop = document.getElementById('sideNavBackdrop');

function openNav() {
  sideNav.classList.add('open');
  sideNavBackdrop.classList.add('visible');
  menuToggle.classList.add('open');
}

function closeNav() {
  sideNav.classList.remove('open');
  sideNavBackdrop.classList.remove('visible');
  menuToggle.classList.remove('open');
}

menuToggle.addEventListener('click', () => {
  sideNav.classList.contains('open') ? closeNav() : openNav();
});
sideNavClose.addEventListener('click', closeNav);
sideNavBackdrop.addEventListener('click', closeNav);

const groupToggle = document.querySelector('.nav-group-toggle');
const groupMenu = document.querySelector('.nav-group-menu');
groupToggle.addEventListener('click', () => groupMenu.classList.toggle('open'));

window.views.home = function (view) {
  view.innerHTML = hero('Duo Bot Dashboard', 'Welcome to the Duo Bot Dashboard!') + `
    <section class="grid">
      <article class="card card-emphasis">
        <h2 class="card-title">Bot Overview</h2>
        <ul class="meta-list">
          <li><span class="meta-label">Creator:</span> <span class="meta-value">DouOiledUp</span></li>
          <li><span class="meta-label">Version:</span> <span class="meta-value">v2.1</span></li>
          <li>
            <span class="meta-label">Status:</span>
            <span class="meta-value status-badge status-offline">Not Functioning</span>
          </li>
          <li><span class="meta-label">Active Since:</span> <span class="meta-value">October 30, 2025</span></li>
        </ul>
      </article>
    </section>
  `;
};

window.views.groups = function (view) {
  view.innerHTML = hero('Groups', 'Overview of bot-related groups.') + `
    <section class="grid two-column">
      <a href="#tsc" class="card card-emphasis" style="text-decoration:none; color:inherit;">
        <h2 class="card-title">TSC</h2>
        <p class="hero-subtitle" style="margin-top:0.35rem;">Primary group associated with Duo Bot.</p>
      </a>
      <article class="card">
        <h2 class="card-title">Reserved Slot</h2>
        <p class="hero-subtitle" style="margin-top:0.35rem;">Space for another group when you are ready.</p>
      </article>
    </section>
  `;
};

window.views.tsc = function (view) {
  view.innerHTML = hero('TSC', 'Details for the TSC group.') + `
    <section class="grid two-column">
      <article class="card card-emphasis">
        <h2 class="card-title">Members</h2>
        <p class="hero-subtitle" style="margin-top:0.35rem;">Add member details here when you are ready.</p>
      </article>
      <article class="card card-emphasis">
        <h2 class="card-title">Creation Date</h2>
        <p class="hero-subtitle" style="margin-top:0.35rem;">Specify when TSC was created and any relevant notes.</p>
      </article>
    </section>
  `;
};
