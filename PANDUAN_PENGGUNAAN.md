# Panduan Lengkap Penggunaan Website Yal Store (Vilog MLBB • Frontend-Only)

Dokumen ini menjelaskan cara kerja, alur transaksi sistem **Vilog (Via Login)** untuk pembeli dan admin, cara mengubah konfigurasi/harga, serta cara mempublikasikan website **Yal Store**.

---

## 1. Memahami Konsep Website Frontend-Only untuk Sistem Vilog

Website **Yal Store** dibangun murni sebagai **frontend static** menggunakan React, Vite, dan Tailwind CSS:

- **Tidak ada database & server backend:** Website tidak menyimpan email, password, riwayat order, atau data pribadi pengunjung.
- **Keamanan Login:** Website **tidak pernah meminta email/password di form web** (untuk menghindari risiko *phishing warning* di browser dan menjaga rasa aman pembeli). Di website pembeli hanya memilih **Platform Login** (`Moonton`, `Facebook`, `TikTok`, atau `Gmail`), **Status Order**, dan **Metode Pembayaran**.
- **WhatsApp sebagai jalur transaksi & serah-terima login:** Seluruh pengiriman data login, verifikasi pembayaran, info play 1–4 match, dan pengiriman **Bukti Invoice Google Play** dilakukan langsung di chat **WhatsApp Admin**.

### Diagram Alur Singkat

```text
Pengunjung Buka Web
  │
  ▼
Pilih Diamond / Special Bundle & Klik "Pesan Sekarang"
  │
  ▼
Pilih Login Via (MT/FB/TT/Gmail), Status Order & Metode Bayar
  │  (Tanpa isi password di website)
  ▼
Klik "Lanjut Pesan via WhatsApp"
  │
  ▼
Chat WA Admin ──► Bayar & Kirim Akses Login ──► Play 1–4 Match (Order Pertama)
                                                       │
                                                       ▼
                                          Top Up Legal + Kirim Invoice Google Play
```

---

## 2. Alur dari Sisi Pembeli (Customer)

1. **Buka Website Yal Store** dan cek ketentuan layanan (`Invoice Google Play`, login `MT / FB / TT / Gmail`, play `1–4 match`).
2. **Cari Paket di Katalog (`#katalog`):**
   - Tab filter: `Semua`, `Special Bundle` (`1x WDP + 165 DM`, `Epic Bundle`, `Elite Bundle Combo`, `Twilight Pass`), `Diamond Hemat` (`275`–`1155 DM`), dan `Diamond Sultan` (`1765`–`6000 DM`).
3. **Klik `"Pesan Sekarang"`** pada paket pilihan. Di **Detail Pemesanan** (*Quick Order Modal*):
   - Pilih **Login Akun Via** (`Moonton`, `Facebook`, `TikTok`, atau `Gmail`).
   - Pilih **Status Pemesanan** (`Order Pertama (Play 1–4 Match)` atau `Next Order (Tanpa Play)`).
   - Pilih **Metode Pembayaran** (`QRIS`, `DANA`, `GoPay`, `OVO`, `ShopeePay`, `Transfer Bank`).
   - Klik **"Lanjut Pesan via WhatsApp"** (atau **"Salin Format Order"**).
4. **Contoh Pesan Otomatis yang Masuk ke WhatsApp Admin:**
   ```text
   Halo Yal Store, saya ingin order Vilog Mobile Legends (100% Legal Google Play):

   • Produk: 1x WDP + 165 Diamonds
   • Detail: Special Bundle • Invoice Google Play
   • Harga: Rp64.000
   • Login Via: Moonton
   • Status Order: Order Pertama (Play 1–4 Match)
   • Metode Pembayaran: QRIS

   Mohon info pembayaran & antreannya untuk saya kirimkan akses login dengan aman. Terima kasih!
   ```

---

## 3. Alur Operasional Harian dari Sisi Pemilik Toko (Admin)

1. **Terima Chat Order Masuk** di WhatsApp (khusus `Elite Bundle`, pastikan pembeli menggabungkannya dengan order paket diamond/bundle lain sesuai syarat *Combo*).
2. **Kirim Detail Pembayaran** (QRIS / E-Wallet / Transfer Bank) dan **Cek Mutasi** sebelum memproses order.
3. **Minta Akses Login di Chat WA** sesuai platform pilihan pembeli (`MT / FB / TT / Gmail`), termasuk kode verifikasi/OTP jika diperlukan saat login device.
4. **Proses Order:**
   - **Order Pertama:** Lakukan *play 1–4 match* (menang/kalah hanya bonus) lalu lakukan top up legal via Google Play.
   - **Next Order:** Tidak perlu play lagi (kecuali akun terkena limit pembelian, maka lakukan play ulang).
5. **Kirim Bukti Invoice Google Play & Konfirmasi Selesai** di WhatsApp, lalu ingatkan pembeli untuk mengganti password bila diinginkan agar tetap nyaman.

---

## 4. Checklist Sebelum Website Disebarkan

1. **Ganti Nomor WhatsApp Admin di `src/config/siteConfig.js`:**
   Ubah `whatsappNumber: "628XXXXXXXXXX"` menjadi nomor WhatsApp aktif Anda (contoh: `"6281234567890"`).
2. **Cek Harga & Daftar Paket di `src/data/products.js`:**
   Saat ini sudah terisi **4 Special Bundle** dan **14 Diamond List** (`275` – `6000 DM`) sesuai daftar harga Vilog Anda. Jika sewaktu-waktu harga supplier berubah atau ingin menambah margin, cukup edit angka `price` di file ini.
3. **Cek Pertanyaan di `src/data/faq.js`:**
   Sudah disesuaikan dengan ketentuan Vilog, Invoice Google Play, aturan play 1–4 match, dan syarat Elite Bundle Combo.

---

## 5. Menjalankan Lokal & Deploy Online

### Jalankan di Komputer Lokal
```bash
npm install
npm run dev
```

### Build & Deploy Gratis (Vercel / Netlify)
```bash
npm run build
```
- **Vercel:** Hubungkan repository ke Vercel (preset Vite otomatis terbaca dengan output `dist/`).
- **Netlify:** Jalankan `npm run build` lalu drag & drop folder `dist/` ke Netlify Drop.
