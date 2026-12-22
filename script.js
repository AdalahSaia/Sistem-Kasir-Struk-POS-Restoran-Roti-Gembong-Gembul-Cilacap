// 1. KATALOG MENU RESTORAN
const katalogMenu = [
  { id: 1, nama: "Gembul Ovomalt", harga: 26000, qty: 0, img: "images/ovomalt.jpeg" },
  { id: 2, nama: "Gembul Coklat Keju", harga: 24000, qty: 0, img: "images/coklat-keju.jpeg" },
  { id: 3, nama: "Gembul Tiramisu", harga: 23000, qty: 0, img: "images/tiramisu.jpeg" },
  { id: 4, nama: "Gembul Matcha Almond", harga: 25000, qty: 0, img: "images/matcha-almond.jpeg" },
  { id: 5, nama: "Gembul Abon Pedas", harga: 27000, qty: 0, img: "images/abon-pedas.jpeg" }
];

let nomorAntreanSekarang = 0;

// Fungsi Format Angka Ribuan
const formatRibuan = (num) => num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// 2. RENDER DAFTAR MENU DI PANEL PEMESANAN
function renderMenuPanel() {
  const menuListEl = document.getElementById('menuList');
  menuListEl.innerHTML = katalogMenu.map(item => `
    <div class="menu-card">
      <div class="menu-img-box">
        <img src="${item.img}" alt="${item.nama}">
      </div>
      <div class="menu-card-footer">
        <div class="menu-card-info">
          <h4 class="menu-card-title">${item.nama}</h4>
          <span class="menu-card-price">Rp${formatRibuan(item.harga)}</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="btn-qty" onclick="ubahQty(${item.id}, -1)">-</button>
          <span class="qty-value">${item.qty}</span>
          <button type="button" class="btn-qty" onclick="ubahQty(${item.id}, 1)">+</button>
        </div>
      </div>
    </div>
  `).join('');

  updatePreviewTotal();
}


window.ubahQty = function(id, delta) {
  const item = katalogMenu.find(m => m.id === id);
  if (item) {
    item.qty = Math.max(0, item.qty + delta);
    renderMenuPanel();
  }
};

function updatePreviewTotal() {
  const totalQty = katalogMenu.reduce((sum, item) => sum + item.qty, 0);
  const totalHarga = katalogMenu.reduce((sum, item) => sum + (item.qty * item.harga), 0);

  document.getElementById('previewTotalQty').textContent = `${totalQty} menu`;
  document.getElementById('previewTotalHarga').textContent = `Rp${formatRibuan(totalHarga)}`;
}

// 3. FUNGSI PEMBUATAN WAKTU & ID OTOMATIS
function buatWaktuTransaksi() {
  const now = new Date();
  const pad = (n) => n.toString().padStart(2, '0');
  const bulanNama = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  const tglAgg = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

  const siap = new Date(now.getTime() + 5 * 60000);
  const batasSiap = `SIAPKAN SEBELUM ${pad(siap.getHours())}:${pad(siap.getMinutes())}, HARI INI`;

  const kasirTime = new Date(now.getTime() + 1 * 60000);
  const tglPos = `${pad(kasirTime.getDate())} ${bulanNama[kasirTime.getMonth()]} ${kasirTime.getFullYear()} ${pad(kasirTime.getHours())}:${pad(kasirTime.getMinutes())}`;

  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  const noNota = `RSV${now.getFullYear().toString().slice(-2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}${randomDigits}`;
  const nomorPesanan = `339939862405${Math.floor(1000000 + Math.random() * 9000000)}`;

  return { tglAgg, batasSiap, tglPos, noNota, nomorPesanan };
}

// 4. FUNGSI CETAK / RENDER STRUK KE KOLOM KANAN
function prosesDanCetakStruk(isInitial = false) {
  const itemsTerpilih = katalogMenu.filter(item => item.qty > 0);

  if (itemsTerpilih.length === 0) {
    alert("Pilih minimal 1 menu terlebih dahulu sebelum mencetak struk!");
    return;
  }

  const namaPelanggan = document.getElementById('inputPelanggan').value.trim();
  const namaKasir = document.getElementById('inputKasir').value.trim().toUpperCase();

  if (!namaPelanggan) {
    alert("Nama pelanggan wajib diisi!");
    document.getElementById("inputPelanggan").focus();
    return;
  }

  if (!namaKasir) {
    alert("Nama kasir wajib diisi!");
    document.getElementById("inputKasir").focus();
    return;
  }

  if (!isInitial) {
    nomorAntreanSekarang++;
  }

  const waktu = buatWaktuTransaksi();
  const totalQty = itemsTerpilih.reduce((acc, item) => acc + item.qty, 0);
  const grandTotal = itemsTerpilih.reduce((acc, item) => acc + (item.qty * item.harga), 0);

  const itemsAggHTML = itemsTerpilih.map(item => `
    <div class="row-between item-aggregator">
      <span>${item.qty} x ${item.nama}</span>
      <span>Rp${formatRibuan(item.qty * item.harga)}</span>
    </div>
  `).join('');

  const itemsPosHTML = itemsTerpilih.map(item => `
    <div class="row-between uppercase" style="margin: 4px 0;">
      <span>${item.qty} ${item.nama}</span>
      <span>${formatRibuan(item.qty * item.harga)}</span>
    </div>
  `).join('');

  const qrUrl = `images/qr-code.png`;

  document.getElementById('receiptContent').innerHTML = `
    <!-- BAGIAN 1: TIKET AGGREGATOR -->
    <div class="text-center">
      <div class="platform-header"> <i class="fa-solid fa-utensils"></i> ShopeeFood</div>
      <div class="store-title-top">Roti Gembong Gembul - Cilacap</div>
      <div class="queue-number">—— #${nomorAntreanSekarang} ——</div>
      <div class="prep-deadline">${waktu.batasSiap}</div>
    </div>

    <div class="meta-block">
      <p>Pelanggan: ${namaPelanggan}</p>
      <p>Waktu Pesan: ${waktu.tglAgg}</p>
      <p>Nomor Pesanan: ${waktu.nomorPesanan}</p>
    </div>

    <div class="divider-solid"></div>
    ${itemsAggHTML}
    <div class="divider-solid"></div>

    <div class="row-between bold item-aggregator">
      <span>Harga Pesanan (${totalQty} menu)</span>
      <span>Rp${formatRibuan(grandTotal)}</span>
    </div>

    <div class="divider-solid"></div>
    <div class="meta-block">
      <p>Metode pembayaran: Tunai Telah dibayar</p>
    </div>

    <!-- JARAK PEMISAH KERTAS -->
    <div class="section-spacer"></div>

    <!-- BAGIAN 2: STRUK KASIR POS -->
    <div class="text-center">
      <img src="images/logo-bw.png" alt="Logo Gembul" class="receipt-logo-bw">
      <div>GEMBONG GEMBUL</div>
      <div>GEMBONG GEMBUL CILACAP</div>
      <div>Kabupaten Cilacap</div>
      <div style="margin-top: 8px;">Info Kemitraan : 081917366151</div>
    </div>

    <div class="divider-dashed"></div>

    <table class="pos-meta-table">
      <tr><td>No Nota</td><td>:${waktu.noNota}</td></tr>
      <tr><td>Waktu</td><td>:${waktu.tglPos}</td></tr>
      <tr><td>Kasir</td><td>:[CASUAL GEMBUL] ${namaKasir}</td></tr>
      <tr><td>Jenis</td><td>:Shopeefood #1</td></tr>
    </table>

    <div class="divider-dashed"></div>
    ${itemsPosHTML}
    <div class="divider-dashed"></div>

    <div class="row-between">
      <span>Subtotal ${totalQty} Produk</span>
      <span>${formatRibuan(grandTotal)}</span>
    </div>
    <div class="row-between bold">
      <span>Grand Total</span>
      <span>${formatRibuan(grandTotal)}</span>
    </div>
    <div class="row-between">
      <span>Bayar (SHOPEE FOO)</span>
      <span>${formatRibuan(grandTotal)}</span>
    </div>
    <div class="row-between">
      <span>Kembali</span>
      <span>0</span>
    </div>

    <div class="text-center" style="margin-top: 16px;">
      <div>ORA GEMBUL ORA ENDUL</div>
      <div>Info Pemesanan : 081150009009</div>
      <div>${waktu.tglPos}</div>
    </div>
  
    <div class="qr-container">
      <img src="${qrUrl}" alt="QR Code Nota">
    </div>
  `;

  renderPatternAcak();
  
// [TAMBAHAN] Jalankan animasi kertas keluar perlahan
  const receiptPaper = document.getElementById('receiptPaper');
  if (receiptPaper) {
    // 1. Reset posisi kertas ke dalam mesin secara instan
    receiptPaper.style.transition = 'none';
    receiptPaper.classList.remove('print-out');

    // 2. Beri jeda 50ms agar browser membaca reset posisi, lalu luncurkan ke bawah
    setTimeout(() => {
      receiptPaper.style.transition = ''; 
      receiptPaper.classList.add('print-out');
    }, 50);
  }
}

// 5. EVENT LISTENER TOMBOL CHECKOUT
document.getElementById('btnCheckout').addEventListener('click', () => {
  prosesDanCetakStruk(false);
});

// 6. RENDER PATTERN MENYEBAR & ROTASI RANDOM
function renderPatternAcak() {
  const receiptPaper = document.getElementById('receiptPaper');
  if (!receiptPaper) return;

  const oldLayer = receiptPaper.querySelector('.pattern-layer');
  if (oldLayer) oldLayer.remove();

  const layer = document.createElement('div');
  layer.className = 'pattern-layer';

  const ukuranLogo = 80;
  const tinggiStruk = receiptPaper.offsetHeight || 800;
  const lebarStruk = receiptPaper.offsetWidth || 340;
  const baris = Math.ceil(tinggiStruk / 95);
  const kolom = 3;

  const sudutRotasi = [-28, 22, -15, 35, -38, 18, -10, 28];
  let indexRotasi = 0;

  for (let r = 0; r < baris; r++) {
    for (let c = 0; c < kolom; c++) {
      const img = document.createElement('img');
      img.src = 'images/logo-pattern-bg.png';
      img.className = 'pattern-icon';

      const posX = (c * (lebarStruk / kolom)) + (r % 2 === 0 ? 10 : 35) + (Math.random() * 15 - 7);
      const posY = (r * 95) + 15 + (Math.random() * 20 - 10);
      const rotasi = sudutRotasi[indexRotasi % sudutRotasi.length];
      indexRotasi++;

      img.style.width = `${ukuranLogo}px`;
      img.style.height = `${ukuranLogo}px`;
      img.style.left = `${posX}px`;
      img.style.top = `${posY}px`;
      img.style.transform = `rotate(${rotasi}deg)`;

      layer.appendChild(img);
    }
  }

  receiptPaper.insertBefore(layer, receiptPaper.firstChild);
}

// Inisialisasi awal saat halaman dibuka
renderMenuPanel();
renderPatternAcak();
