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

window.views.home = function (view) {
  const row = (label, id, text) => `<li><span class="meta-label">${label}:</span> <span class="meta-value" id="${id}">${text}</span></li>`;
  view.innerHTML = hero('SCMBot Dashboard', 'Welcome to the SCMBot Dashboard!') + `
    <section class="grid">
      <article class="card card-emphasis">
        <h2 class="card-title">SCMBot</h2>
        <ul class="meta-list">
          ${row('Status', 'botState', 'Checking…')}
          ${row('Health', 'botHealth', '–')}
          ${row('Food', 'botFood', '–')}
          ${row('Online for', 'botUptime', '–')}
          ${row('Creator', 'creator', 'DouOiledUp')}
          ${row('Version', 'version', 'v2.3')}
          ${row('Active since', 'since', 'October 30, 2025')}
        </ul>
      </article>
      <article class="card">
        <h2 class="card-title">nobnot.org</h2>
        <ul class="meta-list">
          ${row('Server', 'srvState', 'Checking…')}
          ${row('Players', 'srvPlayers', '–')}
          ${row('Game version', 'srvVersion', '–')}
          ${row('Message', 'srvMotd', '–')}
        </ul>
      </article>
    </section>
  `;

  const set = (id, text) => { view.querySelector('#' + id).textContent = text; };
  const badge = (id, text, online) => {
    set(id, text);
    view.querySelector('#' + id).className = 'meta-value status-badge ' + (online ? 'status-online' : 'status-offline');
  };

  async function loadServer() {
    try {
      const res = await fetch('https://api.mcsrvstat.us/3/nobnot.org');
      if (!res.ok) throw new Error(res.status);
      const d = await res.json();
      badge('srvState', d.online ? 'Online' : 'Offline', d.online);
      set('srvPlayers', d.online && d.players ? `${d.players.online} / ${d.players.max}` : '–');
      set('srvVersion', (d.online && d.version) || '–');
      set('srvMotd', (d.online && d.motd && d.motd.clean.join(' ').trim()) || '–');
    } catch (e) {
      set('srvState', 'Could not load');
    }
  }

  async function loadBot() {
    const { supabaseUrl, supabaseKey } = window.SCM_CONFIG;
    if (!supabaseUrl || !supabaseKey) return set('botState', 'Not set up yet');
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/bot_status?id=eq.1&select=*`, { headers: { apikey: supabaseKey } });
      if (!res.ok) throw new Error(res.status);
      const [b] = await res.json();
      const online = !!b && b.online && Date.now() - new Date(b.updated_at) < 90000;
      badge('botState', online ? 'Online' : 'Offline', online);
      set('botHealth', online ? `${Math.ceil(b.health)} / 20` : '–');
      set('botFood', online ? `${b.food} / 20` : '–');
      const mins = online ? Math.floor((Date.now() - new Date(b.online_since)) / 60000) : 0;
      set('botUptime', online ? `${Math.floor(mins / 60)}h ${mins % 60}m` : '–');
    } catch (e) {
      set('botState', 'Could not load');
    }
  }

  const refresh = () => { loadServer(); loadBot(); };
  refresh();
  window.statusTimer = setInterval(refresh, 60000);
};
