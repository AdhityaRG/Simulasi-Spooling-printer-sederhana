let queue = [];
let docCount = 0;
let printing = false;
let paused = false;

function addLog(msg) {
  const log = document.getElementById("log");
  log.innerHTML += `<div>🕒 ${new Date().toLocaleTimeString()} - ${msg}</div>`;
  log.scrollTop = log.scrollHeight;
}

function updateQueue() {
  const qDiv = document.getElementById("queue");
  qDiv.innerHTML = "";
  queue.forEach(doc => {
    const d = document.createElement("div");
    d.className = "doc";
    d.textContent = doc.name;
    qDiv.appendChild(d);
  });
}

function addDoc() {
  docCount++;
  const doc = { name: "Dokumen " + docCount };
  queue.push(doc);
  updateQueue();
  addLog(`${doc.name} ditambahkan ke antrian.`);
}

function startPrinting() {
  if (printing) return;
  printing = true;
  paused = false;
  printNext();
  addLog("Proses pencetakan dimulai.");
}

function pausePrinting() {
  paused = true;
  addLog("Proses pencetakan dijeda.");
}

function resetAll() {
  queue = [];
  docCount = 0;
  printing = false;
  paused = false;
  updateQueue();
  const printer = document.getElementById("printer");
  printer.className = "printer idle";
  printer.textContent = "Printer Status: Idle";
  document.getElementById("log").innerHTML = "";
  addLog("Simulasi direset.");
}

async function printNext() {
  if (!printing || paused) return;
  const printer = document.getElementById("printer");

  if (queue.length === 0) {
    printer.className = "printer idle";
    printer.textContent = "Printer Status: Idle";
    addLog("Tidak ada dokumen di antrian. Printer idle.");
    printing = false;
    return;
  }

  const doc = queue.shift();
  updateQueue();
  printer.className = "printer busy";
  printer.textContent = `Mencetak: ${doc.name}`;
  addLog(`${doc.name} sedang dicetak...`);

  // Simulasi waktu cetak 3 detik
  await new Promise(r => setTimeout(r, 3000));

  addLog(`${doc.name} selesai dicetak.`);
  printer.className = "printer idle";
  printer.textContent = "Printer Status: Idle";

  setTimeout(printNext, 1000); // lanjut cetak berikutnya
}
