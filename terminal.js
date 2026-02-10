const lines = [
  "Booting Claw Strike AI Core...",
  "Connecting to distributed market nodes...",
  "Syncing blockchain data streams...",
  "Scanning BTC order book anomalies...",
  "ETH volatility spike detected...",
  "Filtering fake breakouts...",
  "Momentum cluster forming...",
  "Signal confidence level: 92%",
  "Preparing strike execution model...",
  "Monitoring cross-market correlations..."
];

let i = 0;
let j = 0;
const speed = 25;
const output = document.getElementById("terminalOutput");

function type() {
  if (i < lines.length) {
    if (j < lines[i].length) {
      output.innerHTML += lines[i].charAt(j);
      j++;
      setTimeout(type, speed);
    } else {
      output.innerHTML += "<br/>";
      i++;
      j = 0;
      setTimeout(type, 400);
    }
  } else {
    setTimeout(() => {
      output.innerHTML = "";
      i = 0;
      type();
    }, 3000);
  }
}

type();