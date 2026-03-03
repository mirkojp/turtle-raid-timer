import './style.css'


const raids = [
  // --- 3-DAY CYCLE RAIDS ---
  {
    name: "Zul'Gurub", interval: 3, anchor: "2026-02-19T04:00:00Z"
  },
  { name: "AQ20", interval: 3, anchor: "2026-02-19T04:00:00Z" },

  // --- 5-DAY CYCLE RAIDS ---
  { name: "Lower Karazhan Halls", interval: 5, anchor: "2026-02-18T04:00:00Z" },
  { name: "Onyxia", interval: 5, anchor: "2026-02-18T04:00:00Z" },

  // WEEKLY FRIDAY RAIDS (7-DAY)
  { name: "Molten Core", interval: 7, anchor: "2026-02-20T04:00:00Z" },
  { name: "Blackwing Lair", interval: 7, anchor: "2026-02-20T04:00:00Z" },
  { name: "AQ40", interval: 7, anchor: "2026-02-20T04:00:00Z" },
  { name: "Naxxramas", interval: 7, anchor: "2026-02-20T04:00:00Z" },
  { name: "K40", interval: 7, anchor: "2026-02-20T04:00:00Z" }
];

function updateTimers() {
  const container = document.querySelector('#raid-container');
  const now = Date.now();

  // Create the HTML for each raid
  const html = raids.map(raid => {
    const anchor = new Date(raid.anchor).getTime();
    const intervalMs = raid.interval * 24 * 60 * 60 * 1000;

    const msSinceAnchor = now - anchor;
    const msUntilNext = intervalMs - (msSinceAnchor % intervalMs);

    const days = Math.floor(msUntilNext / (24 * 60 * 60 * 1000));
    const hours = Math.floor((msUntilNext % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    const mins = Math.floor((msUntilNext % (60 * 60 * 1000)) / (60 * 1000));

    return `
      <div class="card">
        <h2>${raid.name}</h2>
        <p class="timer">${days}d ${hours}h ${mins}m</p>
        <p class="subtitle">Resets every ${raid.interval} days</p>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

// Update the UI every minute
setInterval(updateTimers, 60000);
updateTimers();