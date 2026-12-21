window.views.commands = function (view) {
  view.innerHTML = hero('Commands', 'Documented commands for Duo Bot. Some commands are still being developed.') + `
    <section class="commands-controls">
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
    c('!ping', 'info', A, "Replies with Pong! to show the bot is online."),
    c('!coords', 'info', A, "Says the bot's current coordinates and dimension in chat."),
    c('!leave', 'admin', A, "Makes the bot say goodbye and disconnect from the server."),

    // Info / utility
    c('!dox', 'info', P, "Returns collected information on the current player (concept/debug use only)."),
    c('!health', 'info', P, "Shows the current health of Duo Bot."),
    c('!inventory', 'info', P, "Lists the items Duo Bot is carrying."),
    c('!nearby', 'info', P, "Lists nearby players and entities around the bot."),
    c('!lookat <player>', 'info', P, "Turns Duo Bot to look at the specified player."),
    c('!time', 'info', P, "Shows the current in-game time."),
    c('!whereami', 'info', P, "Displays the bot's current coordinates."),
    c('!serverinfo', 'info', P, "Basic info about the connected server."),
    c('!locate <player>', 'info', P, "Attempts to locate a player's last known position."),
    c('!track <player>', 'info', P, "Tracks a player's movement for a short time."),
    c('!seen <player>', 'info', P, "Shows when Duo Bot last saw the player."),
    c('!afk', 'info', P, "Marks Duo Bot as AFK and sends an auto-response."),

    // Fun / social
    c('!joke', 'fun', P, "Sends a random joke into chat."),
    c('!meme', 'fun', P, "Sends a random meme-style message."),
    c('!magic8', 'fun', P, "Ask a question and get a Magic 8-Ball style answer."),
    c('!kidnap <player>', 'fun', P, "Teleports the target player to a nearby location (concept/roleplay only)."),
    c('!roast <player>', 'fun', P, "Drops a random roast on the targeted player."),
    c('!compliment <player>', 'fun', P, "Sends a wholesome compliment."),
    c('!coinflip', 'fun', P, "Coin flip: heads or tails."),
    c('!roll', 'fun', P, "Rolls a random number."),
    c('!quote', 'fun', P, "Sends a random quote."),
    c('!fact', 'fun', P, "Sends a random fact."),
    c('!gif', 'fun', P, "Suggests a GIF-style reaction text."),
    c('!dance', 'fun', P, "Makes Duo Bot move in a dance pattern."),
    c('!pose', 'fun', P, "Positions Duo Bot in a screenshot pose."),
    c('!song', 'fun', P, "Prints lyrics or song lines."),

    // Movement
    c('!stop', 'movement', P, "Stops the current movement or task."),
    c('!path <x> <y> <z>', 'movement', P, "Pathfinds to the given coordinates."),
    c('!return', 'movement', P, "Returns to the last saved safe position."),
    c('!follow <player>', 'movement', P, "Follows a player around the world."),
    c('!guard <player>', 'movement', P, "Stays near and protects a player."),
    c('!circle <player>', 'movement', P, "Circles around the player at a small radius."),
    c('!goto <player>', 'movement', P, "Pathfinds to the player's location."),
    c('!patrol', 'movement', P, "Walks a predefined patrol route."),
    c('!mine', 'movement', P, "Mines a region or ore vein."),
    c('!farm', 'movement', P, "Harvests and replants crops in an area."),
    c('!bridge', 'movement', P, "Builds a simple bridge in front of the bot."),
    c('!tower', 'movement', P, "Builds a quick tower upward."),
    c('!descend', 'movement', P, "Safely moves downward."),

    // Admin
    c('!shutdown', 'admin', P, "Safely disconnects Duo Bot from the server."),
    c('!restart', 'admin', P, "Restarts the bot process."),
    c('!reload', 'admin', P, "Reloads configuration and scripts."),
    c('!saveconfig', 'admin', P, "Saves current settings to config."),
    c('!sethome', 'admin', P, "Sets the current position as home."),
    c('!delhome', 'admin', P, "Removes the saved home position."),
    c('!tp <player>', 'admin', P, "Teleports a player to Duo Bot or a set location."),
    c('!mute <player>', 'admin', P, "Marks a player as muted for Duo Bot responses."),
    c('!ban <player>', 'admin', P, "Adds a player to an internal ban list."),
    c('!kick <player>', 'admin', P, "Requests a kick for the target player.")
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
      .filter(cmd => currentFilter === 'all' || cmd.category === currentFilter)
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
            <div class="command-name">${cmd.name}</div>
            <div class="command-desc">${cmd.desc}</div>
            <div class="command-category">${formatCategory(cmd.category)}</div>
            <div><span class="command-status-badge ${statusClass}">${statusLabel}</span></div>
          </div>
        `;
      })
      .join('');
  }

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
