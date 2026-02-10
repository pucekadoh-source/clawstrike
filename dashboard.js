function rand(base, varr) {
  return (base + (Math.random() - 0.5) * varr).toFixed(2);
}

function randSignal() {
  const s = ["BUY", "SELL", "WAIT"];
  return s[Math.floor(Math.random() * s.length)];
}

function updateDash(idPrice, idSignal, base) {
  const priceEl = document.getElementById(idPrice);
  const signalEl = document.getElementById(idSignal);

  priceEl.textContent = rand(base, base * 0.03);
  const sig = randSignal();

  signalEl.textContent = sig;
  signalEl.className = "badge " + sig.toLowerCase();
}

setInterval(() => {
  updateDash("btcDashPrice", "btcDashSignal", 43000);
  updateDash("ethDashPrice", "ethDashSignal", 2300);
  document.getElementById("volatility").textContent =
    ["LOW", "MEDIUM", "HIGH"][Math.floor(Math.random()*3)];
}, 2000);

// Chart
const ctx = document.getElementById('dashChart').getContext('2d');
let data = Array.from({length: 20}, () => 40000 + Math.random()*1000);

const dashChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: Array(20).fill(""),
    datasets: [{
      data: data,
      borderColor: '#ff2e63',
      backgroundColor: 'rgba(255,46,99,0.1)',
      tension: 0.4,
      fill: true,
      pointRadius: 0
    }]
  },
  options: {
    plugins: { legend: { display: false }},
    scales: {
      x: { display: false },
      y: { grid: { color: '#111' }}
    }
  }
});

setInterval(() => {
  data.shift();
  data.push(data[data.length-1] + (Math.random()-0.5)*200);
  dashChart.update();
}, 2000);
function logout(e) {
  e.preventDefault();
  const overlay = document.getElementById("logoutOverlay");
  overlay.style.display = "flex";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 2500);
}
function updateClock() {
  const now = new Date();
  const time = now.toUTCString().split(" ")[4]; // HH:MM:SS
  document.getElementById("liveClock").textContent = time + " UTC";
}

setInterval(updateClock, 1000);
updateClock();
const nodes = ["SINGAPORE", "FRANKFURT", "NEW YORK", "TOKYO", "LONDON"];
const connections = ["STABLE", "SYNCING", "SLOW"];

function updateSystemStatus() {
  const nodeEl = document.getElementById("serverNode");
  const connEl = document.getElementById("connectionStatus");

  const node = nodes[Math.floor(Math.random() * nodes.length)];
  const conn = connections[Math.floor(Math.random() * connections.length)];

  nodeEl.textContent = "🌐 NODE: " + node;
  connEl.textContent = "📡 CONNECTION: " + conn;

  connEl.className = "connection-status " + conn.toLowerCase();
}

setInterval(updateSystemStatus, 4000);
updateSystemStatus();
function showAlert() {
  const box = document.getElementById("alertBox");

  const pairs = ["BTC", "ETH", "SOL", "BNB"];
  const pair = pairs[Math.floor(Math.random() * pairs.length)];
  const confidence = Math.floor(85 + Math.random() * 10);

  box.innerHTML = `
    <div class="alert-title">🚨 HIGH VOLATILITY DETECTED</div>
    <div class="alert-signal">📈 ${pair} BUY Signal • Confidence ${confidence}%</div>
  `;

  box.style.display = "block";

  setTimeout(() => {
    box.style.display = "none";
  }, 5000);
}

// Muncul acak tiap 10–18 detik
setInterval(() => {
  if (Math.random() > 0.5) showAlert();
}, 12000);