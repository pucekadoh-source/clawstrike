const pairs = ["BTC/USDT", "ETH/USDT", "SOL/USDT", "BNB/USDT", "ARB/USDT", "OP/USDT"];

function randomSignal() {
  return ["BUY", "SELL", "WAIT"][Math.floor(Math.random() * 3)];
}

function randomConfidence() {
  return Math.floor(60 + Math.random() * 40) + "%";
}

function randomTime() {
  const now = new Date();
  return now.toLocaleTimeString();
}

function addRow() {
  const tbody = document.getElementById("signalBody");
  tbody.innerHTML = "";

  pairs.forEach(pair => {
    const signal = randomSignal();
    const conf = randomConfidence();
    const time = randomTime();

    const row = `<tr>
      <td>${pair}</td>
      <td class="${signal.toLowerCase()}">${signal}</td>
      <td>${conf}</td>
      <td>${time}</td>
    </tr>`;

    tbody.innerHTML += row;
  });
}

setInterval(addRow, 3000);
addRow();