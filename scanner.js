const pairs = [
  "BTC/USDT","ETH/USDT","SOL/USDT","BNB/USDT",
  "ARB/USDT","OP/USDT","AVAX/USDT","MATIC/USDT",
  "LINK/USDT","INJ/USDT","ATOM/USDT","FTM/USDT"
];

function randomStatus() {
  return ["bull", "bear", "side"][Math.floor(Math.random() * 3)];
}

function loadScanner() {
  const grid = document.getElementById("scannerGrid");
  grid.innerHTML = "";

  pairs.forEach(pair => {
    const status = randomStatus();
    const box = document.createElement("div");
    box.className = "pair-box " + status;
    box.innerHTML = `<h3>${pair}</h3><p>${status.toUpperCase()}</p>`;
    grid.appendChild(box);
  });
}

setInterval(loadScanner, 4000);
loadScanner();