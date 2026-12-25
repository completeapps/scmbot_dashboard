window.views.changelog = function (view) {
  view.innerHTML = hero('Changelog', 'History of SMBot and dashboard updates.') + `
    <section class="changelog-grid">
      <div class="changelog-column">
        <div class="changelog-column-header">
          <h2>SMBot</h2>
          <button class="order-toggle" data-target="bot">Order: Newest → Oldest</button>
        </div>
        <div class="changelog-column-list" id="botList"></div>
      </div>
      <div class="changelog-divider"></div>
      <div class="changelog-column">
        <div class="changelog-column-header">
          <h2>Dashboard</h2>
          <button class="order-toggle" data-target="dash">Order: Newest → Oldest</button>
        </div>
        <div class="changelog-column-list" id="dashList"></div>
      </div>
    </section>
  `;

  const botList = view.querySelector('#botList');
  const dashList = view.querySelector('#dashList');

  const botEntries = [
    {
      version: 'SMBot – v2.4 (SabrinaMommyBot)',
      date: 'December 24, 2026',
      points: [
        'Changed the in-game name to SabrinaMommyBot.',
        'Added .online to list the players on the server.',
        'Commands like .online can now be run from the terminal.'
      ],
      emphasis: true
    },
    {
      version: 'SMBot – v2.3 (Name Change)',
      date: 'December 22, 2026',
      points: [
        'Changed the name from Duo Bot to SMBot.',
        'Everything changes in the next version of the website.'
      ],
      emphasis: false
    },
    {
      version: 'Duo Bot – v2.2 (New Commands)',
      date: 'December 21, 2026',
      points: [
        'Added more commands.',
        'Added admin commands.',
        'Made .leave admin only.',
        'Changed the command prefix from ! to . (for example, .ping).',
        'Added a short cooldown to the new commands.',
        'Removed auto-reconnect and auto-register.'
      ],
      emphasis: false
    },
    {
      version: 'Duo Bot – v2.1 (Code Recovered)',
      date: 'December 21, 2026',
      points: [
        'Recovered parts of the original Duo_Bot code and reused only what was needed.',
        'Added terminal control: type in the console to chat or run commands without opening Minecraft.',
        'Added color-coded console output: server messages in blue, bot messages in green.',
        'Fixed text disappearing while typing in the console.',
        'Added the !coords command.',
        'Login password moved to a private .env file.',
        'Source code is now stored in a private GitHub repo.'
      ],
      emphasis: false
    },
    {
      version: 'Duo Bot – v2.0 (Fresh Start)',
      date: 'December 21, 2026',
      points: [
        'Original Duo_Bot code was lost, so the bot was rebuilt from scratch.',
        'Rewrote the script with a cleaner structure.'
      ],
      emphasis: false
    },
    {
      version: 'Duo Bot – v1.1',
      date: 'October 31, 2025',
      points: [
        'Updated bot commands.',
        'Added new commands.',
        'Started integrating reading of /msg commands.',
        'Began adding playtime tracking.',
        'Created website.'
      ],
      emphasis: false
    },
    {
      version: 'Duo Bot – v1.0',
      date: 'October 30, 2025',
      points: [
        'Initial creation of Duo_Bot script and Google Site.',
        'Bot can join server and register/login.',
        'Responds to basic commands.',
        'Tracks registration progress.'
      ],
      emphasis: false
    }
  ];

  const dashEntries = [
    {
      version: 'Dashboard – v1.2 (SMBot Name)',
      date: 'December 24, 2026',
      points: [
        'Shortened the bot name to SMBot across the dashboard.',
        'Updated the changelog heading to mention SMBot.'
      ],
      emphasis: true
    },
    {
      version: 'Dashboard – v1.1 (Live Status)',
      date: 'December 22, 2026',
      points: [
        'Added live nobnot.org server stats.',
        'Added live bot status.',
        'Added command search and click to copy.',
        'Removed the Groups pages.'
      ],
      emphasis: false
    },
    {
      version: 'Dashboard – v1.0 (Site Transferred)',
      date: 'December 21, 2026',
      points: [
        'Restarting the project after the original code was lost.',
        'Dashboard files are now kept in the duobotdashboard GitHub repo.',
        'Merged all pages into a single-page site.',
        'Removed the logo and the admin password feature.',
        'Added bullet points to the changelog.'
      ],
      emphasis: false
    },
    {
      version: 'Dashboard – v0.2',
      date: 'November 4, 2025',
      points: [
        'Created logo.',
        'Changed Home page.',
        'Added Groups page.',
        'Added Changelog page.',
        'Added Dashboard Updates page.',
        'Added Commands page.',
        'Added Stats page.'
      ],
      emphasis: false
    },
    {
      version: 'Dashboard – v0.1',
      date: 'October 31, 2025',
      points: [
        'Created the Duo Bot dashboard website.',
        'Initial setup and layout completed.',
        'Ready for future update tracking.'
      ],
      emphasis: false
    }
  ];

  function renderEntry(entry) {
    const emphasisClass = entry.emphasis ? ' card-emphasis' : '';
    const pointsHtml = entry.points.map(p => `<li>${p}</li>`).join('');

    return `
      <article class="card${emphasisClass}">
        <h2 class="card-title">${entry.version}</h2>
        <p class="hero-subtitle" style="margin-top:0.35rem;">${entry.date}</p>
        <ul class="changelog-points">${pointsHtml}</ul>
      </article>
    `;
  }

  let botOrderNewestFirst = true;
  let dashOrderNewestFirst = true;

  function renderBotColumn() {
    const entries = botOrderNewestFirst ? [...botEntries] : [...botEntries].reverse();
    botList.innerHTML = entries.map(renderEntry).join('');
  }

  function renderDashColumn() {
    const entries = dashOrderNewestFirst ? [...dashEntries] : [...dashEntries].reverse();
    dashList.innerHTML =
      entries.map(renderEntry).join('');
  }

  renderBotColumn();
  renderDashColumn();

  view.querySelectorAll('.order-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      if (target === 'bot') {
        botOrderNewestFirst = !botOrderNewestFirst;
        btn.textContent = botOrderNewestFirst ? 'Order: Newest → Oldest' : 'Order: Oldest → Newest';
        renderBotColumn();
      } else if (target === 'dash') {
        dashOrderNewestFirst = !dashOrderNewestFirst;
        btn.textContent = dashOrderNewestFirst ? 'Order: Newest → Oldest' : 'Order: Oldest → Newest';
        renderDashColumn();
      }
    });
  });
};
