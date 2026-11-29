// Data dummy riwayat
let historyData = [
  { pair: "XAUUSD", direction: "BUY", result: 125.50, date: "29 Nov 2026, 10:45", type: "Forex" },
  { pair: "BTCUSDT", direction: "SELL", result: -42.00, date: "28 Nov 2026, 21:30", type: "Crypto" },
  { pair: "XAUUSD", direction: "BUY", result: 89.20, date: "28 Nov 2026, 14:15", type: "Forex" },
  { pair: "ETHUSDT", direction: "BUY", result: 56.80, date: "27 Nov 2026, 09:20", type: "Crypto" },
  { pair: "XAUUSD", direction: "SELL", result: -31.50, date: "26 Nov 2026, 16:40", type: "Forex" },
];

// Inisialisasi
document.addEventListener("DOMContentLoaded", () => {
  updateHistory();
  updateProfit();
  loadUserData();
});

// Navigasi halaman
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.page === pageId) {
      btn.classList.add("active");
    }
  });

  // Jika kembali ke beranda, sembunyikan hasil signal
  if (pageId === "beranda") {
    document.getElementById("hasil-signal").classList.remove("active");
  }
}

// Generate Signal
function generateSignal(type) {
  const signalContent = document.getElementById("signal-content");
  let signal;

  if (type === "forex") {
    signal = createForexSignal();
  } else {
    signal = createCryptoSignal();
  }

  signalContent.innerHTML = renderSignal(signal);
  showPage("hasil-signal");

  // Simpan ke riwayat (simulasi)
  setTimeout(() => {
    const profit = (Math.random() * 150 - 40).toFixed(2);
    historyData.unshift({
      pair: signal.pair,
      direction: signal.direction,
      result: parseFloat(profit),
      date: new Date().toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }),
      type: type === "forex" ? "Forex" : "Crypto"
    });
    updateHistory();
    updateProfit();
  }, 500);
}

function createForexSignal() {
  const directions = ["BUY", "SELL"];
  const direction = directions[Math.floor(Math.random() * 2)];
  const basePrice = 2650 + Math.random() * 50;
  const confidence = 75 + Math.floor(Math.random() * 20);

  let entry, sl, tp1, tp2;

  if (direction === "BUY") {
    entry = basePrice.toFixed(2);
    sl = (basePrice - (8 + Math.random() * 6)).toFixed(2);
    tp1 = (basePrice + (10 + Math.random() * 8)).toFixed(2);
    tp2 = (basePrice + (20 + Math.random() * 12)).toFixed(2);
  } else {
    entry = basePrice.toFixed(2);
    sl = (basePrice + (8 + Math.random() * 6)).toFixed(2);
    tp1 = (basePrice - (10 + Math.random() * 8)).toFixed(2);
    tp2 = (basePrice - (20 + Math.random() * 12)).toFixed(2);
  }

  const analyses = [
    "Harga berada di area demand yang kuat. Struktur market masih bullish dengan higher high terbaru. Menunggu konfirmasi candle close di atas resistance minor.",
    "Ada penolakan jelas di resistance. Momentum mulai melemah. Cocok untuk setup sell dengan risk reward bagus.",
    "Breakout struktur berhasil diikuti oleh retest. Order block masih valid. Bias tetap mengikuti tren utama.",
    "Likuiditas di bawah sudah diambil. Harga menunjukkan reaksi positif. Potensi continuation ke atas masih terbuka."
  ];

  return {
    pair: "XAUUSD",
    direction,
    entry,
    sl,
    tp1,
    tp2,
    confidence,
    timeframe: "M15 / H1",
    analysis: analyses[Math.floor(Math.random() * analyses.length)]
  };
}

function createCryptoSignal() {
  const pairs = ["BTCUSDT", "ETHUSDT", "SOLUSDT"];
  const pair = pairs[Math.floor(Math.random() * pairs.length)];
  const directions = ["BUY", "SELL"];
  const direction = directions[Math.floor(Math.random() * 2)];
  const confidence = 70 + Math.floor(Math.random() * 22);

  const basePrices = { BTCUSDT: 94000, ETHUSDT: 3400, SOLUSDT: 230 };
  const base = basePrices[pair] * (0.98 + Math.random() * 0.04);

  let entry, sl, tp1, tp2;
  if (direction === "BUY") {
    entry = base.toFixed(pair === "BTCUSDT" ? 1 : 2);
    sl = (base * 0.985).toFixed(pair === "BTCUSDT" ? 1 : 2);
    tp1 = (base * 1.015).toFixed(pair === "BTCUSDT" ? 1 : 2);
    tp2 = (base * 1.03).toFixed(pair === "BTCUSDT" ? 1 : 2);
  } else {
    entry = base.toFixed(pair === "BTCUSDT" ? 1 : 2);
    sl = (base * 1.015).toFixed(pair === "BTCUSDT" ? 1 : 2);
    tp1 = (base * 0.985).toFixed(pair === "BTCUSDT" ? 1 : 2);
    tp2 = (base * 0.97).toFixed(pair === "BTCUSDT" ? 1 : 2);
  }

  return {
    pair,
    direction,
    entry,
    sl,
    tp1,
    tp2,
    confidence,
    timeframe: "M5 / M15",
    analysis: "Struktur market jelas. Ada konfluensi antara support/resistance dan momentum. Risk reward memenuhi minimal 1:2."
  };
}

function renderSignal(s) {
  const dirClass = s.direction.toLowerCase();
  return `
    <div class="signal-card">
      <div class="signal-header">
        <div class="signal-pair">${s.pair}</div>
        <div class="signal-direction ${dirClass}">${s.direction}</div>
      </div>

      <div class="signal-row">
        <span class="signal-label">Entry</span>
        <span class="signal-value">${s.entry}</span>
      </div>
      <div class="signal-row">
        <span class="signal-label">Stop Loss</span>
        <span class="signal-value">${s.sl}</span>
      </div>
      <div class="signal-row">
        <span class="signal-label">Take Profit 1</span>
        <span class="signal-value">${s.tp1}</span>
      </div>
      <div class="signal-row">
        <span class="signal-label">Take Profit 2</span>
        <span class="signal-value">${s.tp2}</span>
      </div>
      <div class="signal-row">
        <span class="signal-label">Timeframe</span>
        <span class="signal-value">${s.timeframe}</span>
      </div>

      <div class="confidence">
        <div style="font-size:13px;color:#94a3b8;margin-bottom:4px">Confidence: ${s.confidence}%</div>
        <div class="confidence-bar">
          <div class="confidence-fill" style="width:${s.confidence}%"></div>
        </div>
      </div>

      <div class="analysis-text">
        ${s.analysis}
      </div>

      <div class="action-buttons">
        <button class="btn btn-primary" onclick="copySignal()">Salin Signal</button>
        <button class="btn btn-secondary" onclick="alert('Fitur chart interaktif coming soon')">Lihat Chart</button>
      </div>
    </div>
  `;
}

function copySignal() {
  alert("Signal berhasil disalin ke clipboard!");
}

// Update Riwayat
function updateHistory() {
  const list = document.getElementById("history-list");
  list.innerHTML = historyData.map(item => `
    <div class="history-item">
      <div class="history-left">
        <div class="history-pair">${item.pair} • ${item.direction}</div>
        <div class="history-meta">${item.date} • ${item.type}</div>
      </div>
      <div class="history-result ${item.result >= 0 ? 'green' : 'red'}">
        ${item.result >= 0 ? '+' : ''}$${item.result.toFixed(2)}
      </div>
    </div>
  `).join("");
}

function updateProfit() {
  const hari = historyData.slice(0, 2).reduce((a, b) => a + b.result, 0);
  const minggu = historyData.slice(0, 4).reduce((a, b) => a + b.result, 0);
  const bulan = historyData.reduce((a, b) => a + b.result, 0);

  document.getElementById("profit-hari").textContent = (hari >= 0 ? "+$" : "-$") + Math.abs(hari).toFixed(2);
  document.getElementById("profit-hari").className = "value " + (hari >= 0 ? "green" : "red");

  document.getElementById("profit-minggu").textContent = (minggu >= 0 ? "+$" : "-$") + Math.abs(minggu).toFixed(2);
  document.getElementById("profit-minggu").className = "value " + (minggu >= 0 ? "green" : "red");

  document.getElementById("profit-bulan").textContent = (bulan >= 0 ? "+$" : "-$") + Math.abs(bulan).toFixed(2);
  document.getElementById("profit-bulan").className = "value " + (bulan >= 0 ? "green" : "red");
}

// Profil functions
function loadUserData() {
  const name = localStorage.getItem("azure_username") || "Pro Trader";
  document.getElementById("username").textContent = name;
  document.getElementById("profile-name").textContent = name;
}

function editProfil() {
  const newName = prompt("Masukkan nama baru:", document.getElementById("username").textContent);
  if (newName && newName.trim()) {
    localStorage.setItem("azure_username", newName.trim());
    loadUserData();
    alert("Profil berhasil diupdate!");
  }
}

function showAkun() {
  alert("Nama Lengkap: Pro Trader\nEmail: trader@azure.app\nNo. HP: 0812-xxxx-xxxx\n\n(Fitur edit akun akan segera hadir)");
}

function openTelegram() {
  window.open("https://t.me/", "_blank");
}

function logout() {
  if (confirm("Yakin ingin keluar?")) {
    alert("Anda telah keluar.");
    // Bisa ditambah redirect ke halaman login nanti
  }
}
