# 🍞 Sistem Kasir & Cetak Struk Sederhana - Roti Gembong Gembul (Cilacap)

Aplikasi web simulasi Point of Sale (POS) dan pemesanan aggregator (ShopeeFood) berbasis **HTML, CSS, dan JavaScript** yang dilengkapi animasi kertas struk termal keluar perlahan dari mesin printer.

## ✨ Fitur Utama
- **Input Pelanggan & Shift Kasir:** Validasi nama pelanggan dan pemilihan nama kasir per shift melalui dropdown yang otomatis tercetak di struk.
- **Katalog Menu Interaktif:** Kartu menu geser horizontal dengan gambar, harga format Rupiah, serta tombol tambah/kurang jumlah pesanan (`+` / `-`).
- **Perhitungan Otomatis:** Kalkulasi total item, subtotal, dan *Grand Total* secara *real-time*.
- **Struk Dual-Format:** Menghasilkan tiket antrean pesanan aggregator dan struk kasir POS lengkap dengan nomor nota acak, waktu otomatis, *pattern* latar belakang acak, serta QR Code.
- **Animasi Mesin Printer Termal:** Efek transisi kertas struk yang meluncur keluar perlahan dari slot mesin printer saat tombol cetak diklik.

## 📁 Struktur Proyek
```text
├── index.html          # Struktur layout 2 kolom (panel pesanan & mesin printer)
├── style.css           # Styling tampilan, responsivitas, & animasi printer
├── script.js           # Logika keranjang, validasi, generator struk, & animasi
└── images/             # Aset gambar menu, logo, pattern struk, & QR code
```

## 🚀 Cara Menjalankan
1. Unduh atau *clone* repositori ini ke komputer Anda.
2. Pastikan seluruh aset gambar berada di dalam folder `images/` (`logo-bw.png`, `logo-pattern-bg.png`, `qr-code.png`, dan foto produk).
3. Buka file `index.html` langsung menggunakan browser (Chrome, Edge, atau Firefox), atau jalankan melalui ekstensi **Live Server** di VS Code.

## 🛠️ Teknologi yang Digunakan
- **HTML5**
- **CSS3** (Flexbox, CSS Transitions & Keyframes)
- **Vanilla JavaScript (ES6)**
