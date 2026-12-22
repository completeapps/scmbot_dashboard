window.views.commands = function (view) {
  view.innerHTML = hero('Commands', 'Documented commands for SCMBot. Some commands are still being developed.') + `
    <section class="commands-controls">
      <input type="search" id="commandSearch" class="command-search" placeholder="Search commands" aria-label="Search commands">
      <p class="hero-subtitle" id="commandNote">Click a command to copy it.</p>
      <div class="command-filters">
        <button class="command-filter active" data-filter="all">All</button>
        <button class="command-filter" data-filter="info">Info / Utility</button>
        <button class="command-filter" data-filter="fun">Fun / Social</button>
        <button class="command-filter" data-filter="movement">Movement</button>
        <button class="command-filter" data-filter="admin">Admin</button>
      </div>
    </section>
    <section class="commands-table-wrapper">
      <div class="commands-table-header">
        <div>Command</div>
        <div>Description</div>
        <div>Category</div>
        <div>Status</div>
      </div>
      <div class="commands-table-body" id="commandsTableBody"></div>
    </section>
  `;

  const tableBody = view.querySelector('#commandsTableBody');
  const filterButtons = view.querySelectorAll('.command-filter');

  const A = 'available';
  const P = 'planned';
  const c = (name, category, status, desc) => ({ name, category, status, desc });

  const commands = [
    // Available (in the bot code)
    c('.ping', 'info', A, "Replies with Pong! to show the bot is online."),
    c('.coords', 'info', A, "Says the bot's current coordinates and dimension in chat."),
    c('.leave', 'admin', A, "Makes the bot say goodbye and disconnect from the server (admin only)."),

    c('.repo', 'info', A, "Sends the link to the SCMBot dashboard."),

    // Info / utility
    c('.dox', 'info', P, "Returns collected information on the current player (concept/debug use only)."),
    c('.health', 'info', A, "Shows the current health of SCMBot."),
    c('.inventory', 'info', A, "Lists the items SCMBot is carrying."),
    c('.nearby', 'info', A, "Lists nearby players and entities around the bot."),
    c('.lookat <player>', 'info', P, "Turns SCMBot to look at the specified player."),
    c('.time', 'info', A, "Shows the current in-game time."),
    c('.serverinfo', 'info', P, "Basic info about the connected server."),
    c('.locate <player>', 'info', P, "Attempts to locate a player's last known position."),
    c('.track <player>', 'info', P, "Tracks a player's movement for a short time."),
    c('.afk', 'info', P, "Marks SCMBot as AFK and sends an auto-response."),

    // Fun / social
    c('.magic8', 'fun', A, "Ask a question and get a Magic 8-Ball style answer."),
    c('.kidnap <player>', 'fun', P, "Teleports the target player to a nearby location (concept/roleplay only)."),
    c('.coinflip', 'fun', A, "Coin flip: heads or tails."),
    c('.roll', 'fun', A, "Rolls a random number."),
    c('.dance', 'fun', P, "Makes SCMBot move in a dance pattern."),
    c('.pose', 'fun', P, "Positions SCMBot in a screenshot pose."),
    c('.song', 'fun', P, "Prints lyrics or song lines."),

    // Movement
    c('.stop', 'movement', P, "Stops the current movement or task."),
    c('.path <x> <y> <z>', 'movement', P, "Pathfinds to the given coordinates."),
    c('.return', 'movement', P, "Returns to the last saved safe position."),
    c('.follow <player>', 'movement', P, "Follows a player around the world."),
    c('.guard <player>', 'movement', P, "Stays near and protects a player."),
    c('.circle <player>', 'movement', P, "Circles around the player at a small radius."),
    c('.goto <player>', 'movement', P, "Pathfinds to the player's location."),
    c('.patrol', 'movement', P, "Walks a predefined patrol route."),
    c('.mine', 'movement', P, "Mines a region or ore vein."),
    c('.farm', 'movement', P, "Harvests and replants crops in an area."),
    c('.bridge', 'movement', P, "Builds a simple bridge in front of the bot."),
    c('.tower', 'movement', P, "Builds a quick tower upward."),
    c('.descend', 'movement', P, "Safely moves downward."),

    // Admin
    c('.shutdown', 'admin', A, "Safely disconnects SCMBot from the server."),
    c('.restart', 'admin', A, "Restarts the bot process."),
    c('.reload', 'admin', P, "Reloads configuration and scripts."),
    c('.saveconfig', 'admin', P, "Saves current settings to config."),
    c('.sethome', 'admin', P, "Sets the current position as home."),
    c('.delhome', 'admin', P, "Removes the saved home position."),
    c('.tp <player>', 'admin', P, "Teleports a player to SCMBot or a set location."),
    c('.mute <player>', 'admin', A, "Marks a player as muted for SCMBot responses."),
    c('.unmute <player>', 'admin', A, "Stops ignoring a muted player."),
    c('.ban <player>', 'admin', P, "Adds a player to an internal ban list."),
    c('.kick <player>', 'admin', P, "Requests a kick for the target player.")
  ];

  let currentFilter = 'all';

  function formatCategory(cat) {
    if (cat === 'info') return 'Info / Utility';
    if (cat === 'fun') return 'Fun / Social';
    if (cat === 'movement') return 'Movement';
    if (cat === 'admin') return 'Admin';
    return cat;
  }

  function renderCommands() {
    tableBody.innerHTML = commands
      .filter(cmd => (currentFilter === 'all' || cmd.category === currentFilter) &&
        `${cmd.name} ${cmd.desc}`.toLowerCase().includes(search.value.trim().toLowerCase()))
      .map(cmd => {
        let statusClass = 'command-status-planned';
        let statusLabel = 'Planned';
        if (cmd.status === 'available') {
          statusClass = 'command-status-available';
          statusLabel = 'Available';
        } else if (cmd.category === 'admin') {
          statusClass = 'command-status-admin';
          statusLabel = 'Admin / Planned';
        }
        return `
          <div class="command-row">
            <button type="button" class="command-name" data-copy="${cmd.name.split(' ')[0]}">${cmd.name.replace(/</g, '&lt;')}</button>
            <div class="command-desc">${cmd.desc}</div>
            <div class="command-category">${formatCategory(cmd.category)}</div>
            <div><span class="command-status-badge ${statusClass}">${statusLabel}</span></div>
          </div>
        `;
      })
      .join('') || '<div class="command-row">No commands match your search.</div>';
  }

  const search = view.querySelector('#commandSearch');
  const note = view.querySelector('#commandNote');
  search.addEventListener('input', renderCommands);
  tableBody.addEventListener('click', async e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      note.textContent = `Copied ${btn.dataset.copy}`;
    } catch (err) {
      note.textContent = 'Could not copy. Select the text instead.';
    }
  });

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter || 'all';
      renderCommands();
    });
  });

  renderCommands();
};
