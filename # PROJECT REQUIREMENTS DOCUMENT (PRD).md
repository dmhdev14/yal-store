# PROJECT REQUIREMENTS DOCUMENT (PRD)
# KUYTOPUP — Mobile Legends Diamond Catalog Website

**Project Name:** KUYTOPUP  
**Project Type:** One Page Website / Landing Page  
**Category:** Gaming / Digital Product / Top Up Game  
**Platform:** Web Application  
**Development Type:** Frontend Only  
**Primary Product:** Mobile Legends: Bang Bang Diamond  
**Language:** Bahasa Indonesia  
**Version:** 1.1 (Revised — Visual Assets & Conversion Optimization)

---

# 1. PROJECT OVERVIEW

## 1.1 Deskripsi Project

KUYTOPUP merupakan website katalog penjualan diamond Mobile Legends: Bang Bang (MLBB) yang dirancang untuk memberikan pengalaman berbelanja yang modern, mudah, cepat, dan nyaman bagi pengguna.

Website ini berfungsi sebagai katalog produk digital yang menampilkan berbagai pilihan nominal diamond Mobile Legends beserta harganya.

Pengunjung dapat melihat daftar produk, memilih nominal diamond, kemudian melakukan pemesanan melalui WhatsApp admin.

Website hanya menggunakan frontend tanpa backend, database, sistem autentikasi, maupun payment gateway.

## 1.2 Tujuan Website

1. Menampilkan katalog produk diamond Mobile Legends secara profesional.
2. Mempermudah pelanggan menemukan nominal diamond yang ingin dibeli.
3. Memberikan pengalaman pengguna yang nyaman melalui desain UI/UX modern.
4. Meningkatkan kepercayaan pelanggan melalui informasi toko dan layanan.
5. Mengarahkan pelanggan untuk melakukan pemesanan melalui WhatsApp.
6. Menampilkan identitas brand KUYTOPUP dengan nuansa Mobile Legends.

## 1.3 Target Pengguna

- Pemain Mobile Legends.
- Pengguna yang ingin membeli diamond MLBB.
- Pengguna smartphone dan desktop.
- Pelanggan yang menginginkan proses pemesanan sederhana.

---

# 2. BRAND IDENTITY

## 2.1 Brand Name

**KUYTOPUP**

## 2.2 Brand Tagline

"POWER UP YOUR GAME. TOP UP WITH KUY!"

Alternatif tagline:

- Top Up Cepat, Main Makin Hebat!
- Your Game, Your Power, Your Diamond.
- Diamond Ready, Victory Awaits!

## 2.3 Brand Personality

Brand KUYTOPUP harus memiliki karakter:

- Modern.
- Futuristik.
- Gaming.
- Profesional.
- Energetic.
- Friendly.
- Premium.

## 2.4 Color Palette

Gunakan kombinasi warna dark gaming dengan aksen ungu, biru, dan emas.

| Elemen | Warna | Hex |
|---|---|---|
| Primary Background | Dark Navy | #0B1020 |
| Secondary Background | Dark Blue | #111A30 |
| Card Background | Navy | #17223B |
| Primary Accent | Purple | #8B5CF6 |
| Secondary Accent | Blue | #38BDF8 |
| Gold Accent | Gold | #F5C451 |
| Primary Text | White | #FFFFFF |
| Secondary Text | Gray | #A7B0C0 |
| Success | Green | #22C55E |
| Border | Dark Gray | #28344D |

Penggunaan warna:

- Background utama menggunakan dark navy.
- Ungu digunakan untuk tombol utama dan highlight.
- Biru digunakan untuk efek cahaya dan elemen dekoratif.
- Emas digunakan untuk aksen premium.
- Putih digunakan untuk teks utama.

Hindari penggunaan warna yang terlalu ramai dan tidak konsisten.

## 2.5 Typography

Gunakan font modern yang cocok untuk website gaming.

Rekomendasi:
- Heading: Space Grotesk atau Sora.
- Body: Inter.
- Button: Inter SemiBold.

Heading harus tegas, modern, dan mudah dibaca.

---

# 3. VISUAL DESIGN CONCEPT

## 3.1 Overall Design

Website menggunakan konsep:

**Premium Gaming Marketplace — Dark Fantasy UI**

Desain harus terinspirasi dari atmosfer visual Mobile Legends, tetapi tetap memiliki identitas brand KUYTOPUP sendiri.

Karakteristik desain:

- Dark fantasy atmosphere.
- Gradient background.
- Neon glow effects.
- Glassmorphism secukupnya.
- Premium product cards.
- Smooth hover animation.
- Subtle particle effects.
- Modern rounded components.
- Clean layout.
- High contrast typography.

Jangan membuat tampilan terlalu penuh dengan efek visual.

Prioritaskan keterbacaan, struktur informasi, dan kemudahan pemesanan.

## 3.2 Reference Images

Gunakan dua gambar Mobile Legends yang telah disediakan (`image.png` dan `image copy.png`) sebagai aset visual utama setelah melalui proses pembersihan background dan optimasi WebP.

> **Catatan Teknis Aset Asli:**
> - File `image.png` (`1280x720`, 24-bit RGB) memiliki latar belakang **hitam solid (`#000000`)**, bukan transparan, serta bagian kaki/partikel tepi terpotong batas frame.
> - File `image copy.png` (`1280x720`, 32-bit ARGB) sudah transparan di luar siluet, namun masih memiliki **sisa warna putih** di sela-sela efek sayap kiri dan pusaran air kanan, serta tepi efek terpotong batas frame.
> - Keduanya adalah artwork karakter penuh dengan efek besar yang melebar horizontal. **Jangan menumpuk kedua karakter secara langsung di satu area Hero** karena akan menimbulkan tabrakan fokus visual dan membuat tampilan terlalu penuh.

**Image Asset 1: Hero Main Character (`image.png` → `public/images/hero-character.webp`)**

Gambar karakter pria dengan dominasi warna emas, merah-jingga, ungu, serta senjata kristal biru.

Penggunaan & Pengolahan:
- Ditempatkan sebagai **visual utama (bintang Hero Section)** di sisi kanan desktop (dan backdrop/atas headline yang ringkas pada mobile).
- **Wajib remove background hitam solid** hingga bersih (jangan hanya mengandalkan `mix-blend-mode` agar detail rambut/baju gelap tidak ikut pudar).
- Terapkan *gradient fade/mask* halus di bagian tepi bawah agar potongan kaki menyatu dengan background `#0B1020`.
- Padukan dengan *floating trust/promo badges* dan *anchor price* (misal *"Mulai Rp20 ribuan"* / *"Weekly Diamond Pass Ready"*).
- Karakter harus tetap terlihat jelas dan tidak menutupi teks headline maupun tombol CTA.

**Image Asset 2: Promo & CTA Artwork (`image copy.png` → `public/images/promo-character.webp`)**

Gambar karakter perempuan bertema kontras Api/Emas (kiri) dan Air/Biru-Ungu (kanan).

Penggunaan & Pengolahan:
- Ditempatkan sebagai **visual utama pada Promo Banner** (di atas Katalog / di Contact & CTA Section) untuk menarik minat pembeli yang sedang mengejar skin event, Starlight, atau Collector/Legend.
- **Wajib membersihkan sisa bercak putih** pada celah sayap phoenix dan pusaran air kanan sebelum dipakai di atas background gelap `#0B1020`.
- Gunakan `object-fit` yang proporsional, *gradient edge fade*, serta *dark gradient overlay* (`rgba(11, 16, 32, 0.72)`) pada area teks agar copywriting promo dan tombol WhatsApp tetap terbaca jelas.
- Hindari stretching gambar dan konversi kedua aset ke format **WebP** terkompresi (target `< 250 KB` per file).

---

# 4. WEBSITE STRUCTURE

Website hanya terdiri dari satu halaman utama (Single Page Website).

Struktur halaman:

1. Navigation Bar.
2. Hero Section (dengan Image Asset 1 + Anchor Price + Floating Badges).
3. Trust, Payment Methods & Service Highlights.
4. Promo Highlight Banner (dengan Image Asset 2 — WDP / Event Skin Promo).
5. Diamond Catalog (dengan Filter Kategori & Quick Order Modal).
6. Why Choose KUYTOPUP & Social Proof (Testimoni Pelanggan).
7. How to Order.
8. FAQ.
9. Contact / CTA Section.
10. Footer.

Semua section berada dalam satu halaman dengan navigasi anchor.

---

# 5. DETAILED UI/UX REQUIREMENTS

## 5.1 Navigation Bar

Navigation bar berada di bagian atas halaman.

Komponen:

- Brand logo KUYTOPUP.
- Home.
- Katalog Diamond.
- Keunggulan.
- Cara Order.
- FAQ.
- Tombol WhatsApp.

Design:

- Dark transparent background.
- Sticky navigation.
- Backdrop blur.
- Border bottom tipis.
- Smooth transition saat scroll.
- Logo menggunakan kombinasi ikon petir dan teks KUYTOPUP.

Interaksi:

- Klik Home mengarah ke hero section.
- Klik Katalog mengarah ke katalog diamond.
- Klik Keunggulan mengarah ke section keunggulan.
- Klik Cara Order mengarah ke panduan pemesanan.
- Klik FAQ mengarah ke FAQ.
- Tombol WhatsApp membuka WhatsApp admin.

Mobile navigation:

- Gunakan hamburger menu.
- Menu ditampilkan dalam mobile drawer atau dropdown.
- Menu otomatis tertutup setelah item dipilih.

## 5.2 Hero Section

Hero section merupakan bagian paling penting untuk memberikan kesan pertama kepada pengunjung.

Layout:

- Full-width section.
- Minimum height sekitar 650px pada desktop.
- Dua kolom pada desktop.
- Satu kolom pada mobile.

Left Content:

Eyebrow text:

"TOP UP MLBB CEPAT • AMAN • TANPA RIBET"

Main Heading:

"TOP UP DIAMOND MLBB LEBIH HEMAT & PRAKTIS."

Subheading:

"Siap gacha skin event, beli Weekly Diamond Pass, atau push rank bareng KUYTOPUP. Pilih nominal, isi ID, dan langsung order via WhatsApp admin."

CTA Buttons:

1. "Lihat Katalog" (scroll ke katalog)
2. "Chat Admin WA" (buka WhatsApp admin)

Additional Information & Anchor Price:

- Proses Cepat (estimasi 1–10 menit saat jam operasional).
- Tanpa Login Akun (cukup User ID & Zone ID).
- Pembayaran Lengkap (QRIS, E-Wallet, Transfer Bank).
- Anchor Price Pill: "Mulai Rp20 ribuan • Weekly Diamond Pass Ready".

Right Content:

- Gunakan **Image Asset 1** (`hero-character.webp`) yang sudah bersih latar belakangnya (tanpa kotak hitam).
- Terapkan *radial glow* ungu (`#8B5CF6`) dan biru (`#38BDF8`) di belakang karakter serta *gradient fade* di tepi bawah agar potongan kaki menyatu halus dengan background.
- Tambahkan maksimal 2 *floating promo badge* ringan di sekitar karakter (misal `"⚡ Fast Order"` & `"💎 Best Value"`) tanpa menutupi wajah/senjata utama.
- **Jangan menumpuk Image Asset 2 di belakang Image Asset 1** agar fokus visual tetap tajam.
- Hindari mengganggu keterbacaan bagian teks, terutama pada viewport mobile.

Hero Background:

Gunakan dark navy (`#0B1020`) dengan radial gradient ungu dan biru.

Tambahkan efek atmosfer gaming yang halus.

## 5.3 Trust, Payment Methods & Service Highlights

Buat section ringkas di bawah hero untuk menjawab keraguan utama pembeli baru sebelum melihat harga.

### 4 Kartu Keunggulan Layanan:

1. Proses Cepat & Jelas
   - Pesanan diproses sesuai antrean saat jam operasional admin.

2. Tanpa Password & OTP
   - Cukup kirim User ID dan Zone ID Mobile Legends Anda.

3. Pembayaran Praktis
   - Mendukung QRIS, DANA, GoPay, OVO, ShopeePay, dan Transfer Bank (dikonfirmasi di `siteConfig.js`).

4. Admin Ramah & Responsif
   - Konfirmasi pesanan dan bukti pengiriman langsung via WhatsApp.

### Bar Info Operasional & Metode Pembayaran:

- Tampilkan badge metode pembayaran yang tersedia (teks/ikon bersih, bukan logo pihak ketiga tanpa izin jika tidak diperlukan).
- Tampilkan jam operasional admin & estimasi waktu proses (misal: *"Jam Operasional: 08.00 – 23.00 WIB | Estimasi Proses: 1–10 Menit"*) yang diambil dari `siteConfig.js`.
- Gunakan ikon Lucide.
- Jangan mengklaim transaksi otomatis 24 jam penuh atau garansi yang belum benar-benar tersedia.

## 5.4 Promo Highlight Banner (Menggunakan Image Asset 2)

Buat banner promosi horizontal dengan sudut membulat (`rounded-2xl`) sebelum atau di bagian atas Katalog Diamond untuk memancing emosi pembelian (skin event, Collector, Legend, Starlight).

Komposisi & Konten:

- Visual: Gunakan **Image Asset 2** (`promo-character.webp`) yang sudah bersih dari bercak putih, ditempatkan di sisi kanan/latar banner dengan *dark gradient overlay* (`rgba(11, 16, 32, 0.72)`) agar teks di sebelah kiri sangat terbaca.
- Eyebrow: `"🔥 EVENT SKIN & WEEKLY PASS READY"`
- Headline: `"LAGI KEJAR SKIN IMPIAN? TOP UP SEKARANG!"`
- Deskripsi singkat: `"Dari paket receh buat genapin draw hingga paket sultan—semua siap diproses cepat bersama admin KUYTOPUP."`
- CTA Button: `"Cek Paket Best Seller"` (scroll ke katalog atau filter otomatis ke item `BEST SELLER` / `Weekly Pass`).

## 5.5 Diamond Catalog Section

Section ini merupakan fitur utama website.

Judul:

"PILIH NOMINAL DIAMOND"

Subtitle:

"Pilih paket diamond atau Weekly Diamond Pass Mobile Legends sesuai kebutuhanmu."

### Filter Kategori & Pencarian Cepat

Tambahkan tab filter di atas grid katalog agar pembeli cepat menemukan paketnya:

- `Semua`
- `Weekly Pass`
- `Paket Hemat` (≤ 500 DM)
- `Paket Sultan` (> 500 DM)

Opsional: sediakan input pencarian nominal cepat (misal ketik `172` atau `weekly`).

Buat katalog produk dalam bentuk grid cards.

Layout desktop:
- 4 kolom untuk layar lebar.
- 3 kolom untuk laptop.
- 2 kolom untuk tablet.
- 2 kolom atau 1 kolom untuk smartphone sesuai ukuran layar.

### Product Card

Setiap kartu produk harus memiliki:

- Ikon diamond / pass.
- Nama produk (jelas, misal `"Weekly Diamond Pass"` atau `"86 Diamonds"`).
- Rincian jumlah / bonus (misal `"78 + 8 Bonus DM"` atau `"Total 220 DM (7 Hari)"`).
- Harga utama (Rupiah).
- Harga coret (`originalPrice`) opsional jika sedang `PROMO`.
- Label badge (`BEST SELLER`, `POPULAR`, `PROMO`, `HEMAT`) jika tersedia.
- Tombol `"Pesan Sekarang"`.

Contoh data produk sementara:

| Produk | Kategori | Keterangan / Bonus | Harga Dummy |
|---|---|---|---:|
| Weekly Diamond Pass | Weekly Pass | 80 DM langsung + 20 DM/hari (7 hari) | Rp28.000 |
| 59 Diamonds | Paket Hemat | 53 + 6 Bonus DM | Rp15.000 |
| 86 Diamonds | Paket Hemat | 78 + 8 Bonus DM | Rp20.000 |
| 172 Diamonds | Paket Hemat | 156 + 16 Bonus DM | Rp39.000 |
| 257 Diamonds | Paket Hemat | 234 + 23 Bonus DM | Rp58.000 |
| 344 Diamonds | Paket Hemat | 312 + 32 Bonus DM | Rp77.000 |
| 429 Diamonds | Paket Hemat | 390 + 39 Bonus DM | Rp96.000 |
| 514 Diamonds | Paket Sultan | 468 + 46 Bonus DM | Rp115.000 |
| 706 Diamonds | Paket Sultan | 642 + 64 Bonus DM | Rp155.000 |
| 878 Diamonds | Paket Sultan | 798 + 80 Bonus DM | Rp190.000 |
| 1050 Diamonds | Paket Sultan | 954 + 96 Bonus DM | Rp230.000 |
| 1412 Diamonds | Paket Sultan | 1284 + 128 Bonus DM | Rp305.000 |
| 2195 Diamonds | Paket Sultan | 1995 + 200 Bonus DM | Rp465.000 |
| 3688 Diamonds | Paket Sultan | 3353 + 335 Bonus DM | Rp770.000 |

**Catatan:** Seluruh harga di atas hanya merupakan data dummy untuk kebutuhan desain. Jangan menganggapnya sebagai harga jual resmi atau harga final KUYTOPUP.

Harga harus mudah diubah melalui satu file konfigurasi produk (`src/data/products.js`).

### Product Card Design

- Background dark navy (`#17223B`).
- Border tipis (`#28344D`), highlight border ungu/emas pada kartu `BEST SELLER` atau `PROMO`.
- Rounded corners.
- Diamond icon dengan efek glow.
- Harga menggunakan typography tegas (plus harga coret abu-abu kecil jika ada `originalPrice`).
- Hover animation (`hover:-translate-y-1`).
- Shadow halus.
- Tombol dengan gradient ungu.

Badge hanya ditampilkan jika produk memiliki atribut `badge`.

### Catalog Interaction & Quick Order Modal

Untuk mengurangi *friction* saat chat ke admin WhatsApp:

1. Pengguna memilih filter kategori dan melihat daftar produk.
2. Pengguna klik tombol **"Pesan Sekarang"** pada kartu produk.
3. Muncul **Quick Order Modal** (ringan, frontend-only) yang menampilkan:
   - Ringkasan produk terpilih (Nama Produk, Keterangan Diamond, Harga).
   - Input **User ID** (contoh placeholder: `12345678`) dan **Zone ID** (contoh placeholder: `2021`) — dilengkapi panduan singkat cara cek ID.
   - Pilihan **Metode Pembayaran** (QRIS, DANA, GoPay, OVO, ShopeePay, Transfer Bank — diambil dari `siteConfig.js`).
   - Tombol utama **"Lanjut Pesan via WhatsApp"** (validasi sederhana agar tidak kosong atau beri opsi *"Tanya Admin Dulu"*).
   - Tombol sekunder **"Salin Format Order"** (untuk backup jika user ingin menyalin manual).
4. Klik tombol WhatsApp mengarahkan pengguna ke `https://wa.me/...` dengan pesan terstruktur otomatis.

Format pesan WhatsApp:

"Halo KUYTOPUP, saya ingin memesan Diamond Mobile Legends:

• Produk: [Nama Produk]
• Jumlah/Detail: [Keterangan Diamond]
• Harga: [Harga]
• User ID (Zone ID): [User ID] ([Zone ID])
• Metode Pembayaran: [Metode Bayar]

Mohon info total & nomor tujuannya untuk saya selesaikan pembayarannya. Terima kasih!"

Nomor WhatsApp menggunakan placeholder yang mudah dikonfigurasi di `siteConfig.js`.

## 5.6 Why Choose KUYTOPUP & Social Proof

Judul:

"KENAPA TOP UP DI KUYTOPUP?"

Subtitle:

"Dirancang khusus untuk gamer Mobile Legends yang butuh proses cepat, harga transparan, dan komunikasi langsung dengan admin."

Tampilkan empat keunggulan:

1. Order Praktis Tanpa Ribet
   - Pilih nominal, isi ID, dan pesan langsung terkirim ke WhatsApp tanpa perlu daftar akun.

2. Proses Cepat & Terkonfirmasi
   - Admin sigap memproses pesanan saat jam operasional beserta konfirmasi status order.

3. Harga Jelas & Tanpa Biaya Tersembunyi
   - Nominal diamond, bonus, dan harga tampil transparan sebelum Anda menghubungi admin.

4. Aman 100% Tanpa Login Akun
   - Kami hanya membutuhkan User ID & Zone ID—tidak pernah meminta email, password, atau kode OTP.

### Social Proof / Testimoni Pelanggan (Opsional Terstruktur)

Tambahkan 3 kartu testimoni singkat di bawah keunggulan layanan untuk meningkatkan kepercayaan pembeli baru:
- Berisi nama/inisial gamer, paket yang dibeli, dan komentar singkat (disimpan di `src/data/testimonials.js`).
- **Catatan Penting:** Berikan komentar penanda pada data contoh agar pemilik toko menggantinya dengan testimoni asli pelanggan sebelum website dipublikasikan (jangan mengklaim angka ribuan order fiktif).

## 5.7 How to Order

Judul:

"CARA ORDER DIAMOND"

Subtitle:

"Cukup 4 langkah mudah untuk isi ulang diamond Mobile Legends di KUYTOPUP."

Tampilkan empat tahapan:

**Step 1 — Pilih Paket Diamond**

Pilih nominal diamond atau Weekly Diamond Pass yang kamu butuhkan di katalog.

**Step 2 — Isi User ID & Metode Bayar**

Klik "Pesan Sekarang", masukkan User ID & Zone ID MLBB kamu, lalu pilih metode pembayaran yang diinginkan.

**Step 3 — Kirim Order ke WhatsApp**

Klik lanjut ke WhatsApp—format pesananmu sudah terisi otomatis, tinggal kirim ke admin.

**Step 4 — Bayar & Diamond Masuk**

Lakukan pembayaran sesuai instruksi admin, konfirmasi bukti transfer, dan diamond segera diproses ke akunmu.

Gunakan step cards atau timeline horizontal pada desktop dan vertikal pada mobile.

## 5.8 FAQ Section

Buat FAQ menggunakan accordion.

Daftar pertanyaan:

1. Apa itu KUYTOPUP?
2. Bagaimana cara membeli diamond dan Weekly Diamond Pass?
3. Bagaimana cara mengetahui User ID dan Zone ID Mobile Legends?
4. Metode pembayaran apa saja yang diterima?
5. Berapa lama proses pengisian diamond setelah pembayaran?
6. Apakah aman tanpa perlu memberikan password atau OTP akun?
7. Apakah harga diamond bisa berubah sewaktu-waktu?

Jawaban harus informatif, jujur sesuai jam operasional, dan tidak membuat klaim layanan otomatis yang belum tersedia.

Accordion harus dapat dibuka dan ditutup.

## 5.9 Contact / CTA Section

Buat section CTA sebelum footer.

Headline:

"SIAP PUSH RANK & KOLEKSI SKIN BARU?"

Description:

"Butuh rekomendasi paket hemat untuk event tertentu atau mau langsung order? Hubungi admin KUYTOPUP sekarang."

CTA:

"ORDER VIA WHATSAPP"

Tombol membuka WhatsApp admin.

Background:
- Dark purple gradient dengan *subtle glowing effect*.
- Dekorasi gaming halus atau aksen atmosferik yang konsisten (tanpa menumpuk teks dengan visual yang terlalu ramai).

## 5.10 Footer

Footer berisi:

Brand:
KUYTOPUP

Description:
"Partner top up diamond Mobile Legends cepat, aman, dan praktis via WhatsApp."

Navigation:
- Home.
- Katalog.
- Keunggulan.
- Cara Order.
- FAQ.

Contact:
- WhatsApp.
- Jam Operasional Admin.
- Instagram (opsional).
- TikTok (opsional).

Copyright:
"© 2026 KUYTOPUP. All Rights Reserved."

Tambahkan disclaimer:

"KUYTOPUP merupakan toko independen. Mobile Legends: Bang Bang dan seluruh aset merek terkait merupakan hak milik pemegang hak masing-masing."

Jangan menampilkan logo atau menyiratkan bahwa KUYTOPUP merupakan toko resmi Moonton tanpa izin.

---

# 6. FUNCTIONAL REQUIREMENTS

Walaupun hanya frontend, seluruh interaksi website harus berfungsi.

Daftar fungsionalitas:

| Fitur | Keterangan |
|---|---|
| Navigation | Scroll ke section terkait |
| Sticky Navbar | Navbar mengikuti scroll |
| Mobile Menu | Hamburger menu berfungsi |
| Product Catalog | Menampilkan daftar produk & Weekly Diamond Pass |
| Category Filter & Search | Filter kategori (Semua, Weekly Pass, Hemat, Sultan) & cari nominal |
| Product Badge & Promo | Menampilkan label badge & harga coret opsional |
| Quick Order Modal | Input User ID, Zone ID & Metode Pembayaran sebelum order |
| Copy Order Format | Menyalin format pesan order ke clipboard |
| WhatsApp Order | Membuka WhatsApp admin |
| Dynamic Message | Pesan otomatis berisi produk, ID game & metode bayar |
| FAQ Accordion | Expand dan collapse |
| Hover Effects | Animasi saat hover |
| Responsive Layout | Mendukung berbagai ukuran layar |
| Smooth Scroll | Scroll antar-section |
| Back to Top | Kembali ke bagian atas |
| Floating WhatsApp | Tombol WhatsApp mengambang |

Tidak perlu membuat fitur:

- Login dan registrasi.
- Dashboard admin.
- Database.
- Payment gateway.
- Order management.
- Automatic transaction.
- API top-up.
- Payment verification.

Semua data katalog disimpan sebagai data statis di frontend.

---

# 7. TECHNOLOGY STACK

Gunakan teknologi berikut:

## 7.1 Core Technology

- React.js.
- Vite.
- JavaScript.
- Tailwind CSS.

## 7.2 Supporting Libraries

- Lucide React untuk ikon.
- React Icons jika diperlukan.
- Framer Motion untuk animasi jika memang dibutuhkan.

Hindari penggunaan terlalu banyak library yang tidak diperlukan.

## 7.3 Development Environment

Gunakan Node.js dan npm.

Perintah instalasi awal:

```bash
npm create vite@latest kuytopup -- --template react
cd kuytopup
npm install
npm install lucide-react
npm install framer-motion
```

Instalasi Tailwind CSS mengikuti dokumentasi resmi yang sesuai dengan versi yang digunakan.

## 7.4 Recommended Project Structure

```text
kuytopup/
│
├── public/
│   ├── images/
│   │   ├── hero-character.webp
│   │   └── promo-character.webp
│   │
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── TrustSection.jsx
│   │   ├── PromoBanner.jsx
│   │   ├── ProductCatalog.jsx
│   │   ├── ProductCard.jsx
│   │   ├── QuickOrderModal.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── HowToOrder.jsx
│   │   ├── FAQ.jsx
│   │   ├── ContactCTA.jsx
│   │   ├── Footer.jsx
│   │   └── WhatsAppButton.jsx
│   │
│   ├── data/
│   │   ├── products.js
│   │   ├── faq.js
│   │   └── testimonials.js
│   │
│   ├── config/
│   │   └── siteConfig.js
│   │
│   ├── utils/
│   │   └── whatsapp.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
└── README.md
```

---

# 8. CONFIGURATION REQUIREMENTS

Semua informasi yang sering berubah harus diletakkan di file konfigurasi.

Contoh `siteConfig.js`:

```javascript
export const siteConfig = {
  brandName: "KUYTOPUP",

  tagline: "TOP UP DIAMOND MLBB LEBIH HEMAT & PRAKTIS.",

  whatsappNumber: "628XXXXXXXXXX",

  whatsappMessage:
    "Halo KUYTOPUP, saya ingin bertanya mengenai produk diamond.",

  operationalHours: "08.00 – 23.00 WIB",

  processEstimate: "1–10 Menit",

  paymentMethods: [
    "QRIS",
    "DANA",
    "GoPay",
    "OVO",
    "ShopeePay",
    "Transfer Bank"
  ],

  socialMedia: {
    instagram: "",
    tiktok: ""
  }
};
```

Produk harus disimpan di `products.js`.

Contoh:

```javascript
export const products = [
  {
    id: 1,
    name: "Weekly Diamond Pass",
    category: "weekly-pass",
    diamonds: 220,
    bonusInfo: "80 DM langsung + 20 DM/hari (7 hari)",
    price: 28000,
    originalPrice: 32000,
    badge: "BEST SELLER",
    popular: true
  },
  {
    id: 2,
    name: "86 Diamonds",
    category: "hemat",
    diamonds: 86,
    bonusInfo: "78 + 8 Bonus DM",
    price: 20000,
    originalPrice: null,
    badge: null,
    popular: false
  },
  {
    id: 3,
    name: "172 Diamonds",
    category: "hemat",
    diamonds: 172,
    bonusInfo: "156 + 16 Bonus DM",
    price: 39000,
    originalPrice: null,
    badge: "POPULAR",
    popular: true
  }
];
```

Format harga harus menggunakan Rupiah:

```javascript
const formatPrice = (price) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(price);
};
```

Jangan menyebarkan nomor WhatsApp, harga, dan informasi brand ke berbagai komponen secara hardcoded.

---

# 9. RESPONSIVE DESIGN

Website wajib mendukung:

- Desktop: 1440px.
- Laptop: 1366px.
- Tablet: 768px.
- Smartphone: 390px.
- Smartphone kecil: 360px.

Ketentuan:

1. Tidak boleh ada horizontal overflow.
2. Teks tidak boleh terpotong.
3. Gambar harus menyesuaikan ukuran layar.
4. Katalog harus berubah menjadi grid responsif.
5. Tombol harus mudah ditekan di perangkat mobile.
6. Navbar harus memiliki mobile navigation.
7. Hero section harus tetap menarik di smartphone.
8. Ukuran font harus menyesuaikan viewport.

Mobile-first design harus menjadi prioritas.

---

# 10. ANIMATION & MICRO INTERACTION

Gunakan animasi secukupnya untuk meningkatkan pengalaman pengguna.

Rekomendasi:

- Fade-in saat section memasuki viewport.
- Floating animation pada dekorasi hero.
- Glow effect pada tombol.
- Hover lift pada product card.
- Smooth accordion animation.
- Smooth scrolling.
- Subtle background animation.

Ketentuan:

- Animasi tidak boleh memperlambat website.
- Hindari animasi berlebihan.
- Hormati preferensi `prefers-reduced-motion`.
- Pastikan animasi tidak mengganggu navigasi.

---

# 11. SEO & PERFORMANCE

## SEO

Tambahkan:

- Page title: KUYTOPUP — Top Up Diamond Mobile Legends.
- Meta description.
- Meta viewport.
- Open Graph metadata.
- Favicon.
- Semantic HTML.
- Heading hierarchy yang benar.
- Alt text pada gambar.

## Performance

- Bersihkan background hitam solid pada `image.png` serta bercak putih pada `image copy.png` sebelum ekspor.
- Gunakan format **WebP** untuk kedua gambar aset (`hero-character.webp` & `promo-character.webp`), target `< 250 KB` per file.
- Optimalkan ukuran gambar dan tentukan dimensi/aspect ratio agar tidak terjadi layout shift.
- Lazy loading untuk gambar di luar hero (seperti `promo-character.webp`).
- Hindari dependency berlebihan.
- Gunakan komponen yang reusable.
- Minimalkan penggunaan efek visual yang berat.

---

# 12. SECURITY & USER EXPERIENCE

Karena website tidak memiliki backend:

1. Jangan menyimpan informasi sensitif pelanggan.
2. Jangan meminta password akun Mobile Legends.
3. Jangan meminta OTP.
4. User ID dan Zone ID hanya dikirim melalui komunikasi pemesanan sesuai kebutuhan.
5. Gunakan URL WhatsApp yang tervalidasi.
6. Gunakan `rel="noopener noreferrer"` untuk external links yang membuka tab baru.
7. Jangan membuat simulasi pembayaran yang seolah-olah benar-benar memproses transaksi.

Website harus memberikan informasi yang jelas kepada pengguna bahwa pemesanan dilakukan melalui admin WhatsApp.

---

# 13. ACCEPTANCE CRITERIA

Website dianggap selesai apabila memenuhi kriteria berikut:

### Design

- [ ] Brand KUYTOPUP tampil dengan konsisten.
- [ ] Menggunakan tema dark gaming.
- [ ] Kedua gambar referensi (`hero-character.webp` & `promo-character.webp`) sudah bersih dari latar hitam/bercak putih dan ditempatkan terpisah (Hero & Promo Banner).
- [ ] Tampilan modern dan profesional.
- [ ] Layout tidak berantakan.
- [ ] Semua section memiliki konsistensi visual.

### Functionality

- [ ] Navigation berfungsi.
- [ ] Sticky navbar berfungsi.
- [ ] Mobile menu berfungsi.
- [ ] Katalog produk (termasuk Weekly Diamond Pass) tampil dengan filter kategori & pencarian.
- [ ] Harga produk, harga coret (jika promo), dan rincian bonus tampil dengan benar.
- [ ] Badge produk tampil sesuai data.
- [ ] Quick Order Modal (input User ID, Zone ID, Metode Pembayaran & Salin Format) berfungsi.
- [ ] Tombol WhatsApp berfungsi.
- [ ] Pesan WhatsApp terisi otomatis sesuai produk, ID game, dan metode pembayaran.
- [ ] Informasi metode pembayaran, jam operasional, dan estimasi proses tampil jelas.
- [ ] FAQ accordion berfungsi.
- [ ] Floating WhatsApp berfungsi.
- [ ] Back to top berfungsi.

### Responsive

- [ ] Desktop responsive.
- [ ] Tablet responsive.
- [ ] Mobile responsive.
- [ ] Tidak ada horizontal scrolling.
- [ ] Gambar tidak pecah.
- [ ] Teks mudah dibaca.

### Code Quality

- [ ] Struktur folder rapi.
- [ ] Komponen reusable.
- [ ] Data produk terpisah.
- [ ] Konfigurasi terpusat.
- [ ] Tidak ada error di browser console.
- [ ] Tidak ada broken links.
- [ ] Tidak ada tombol yang tidak memiliki fungsi.

---

# 14. DEVELOPMENT INSTRUCTIONS FOR AI CODING AGENT

Ikuti instruksi ini ketika membangun KUYTOPUP:

1. Pahami seluruh dokumen PRD sebelum menulis kode.
2. Bangun website sesuai struktur yang telah ditentukan.
3. Prioritaskan kualitas UI/UX.
4. Jangan membuat desain template generik.
5. Jangan membuat tampilan seperti dashboard admin.
6. Jangan membuat website yang terlalu ramai.
7. Gunakan kedua gambar referensi yang sudah dibersihkan & dioptimasi ke WebP secara terpisah (Asset 1 di Hero, Asset 2 di Promo Banner—jangan ditumpuk).
8. Pastikan gambar karakter tidak menutupi teks dan menyatu halus dengan edge gradient fade.
9. Buat katalog produk dengan data yang mudah diedit.
10. Pastikan seluruh tombol memiliki fungsi.
11. Gunakan responsive design.
12. Gunakan komponen reusable.
13. Pastikan kode mudah dipelihara.
14. Jangan membuat backend.
15. Jangan menambahkan fitur yang tidak diminta.
16. Jangan mengarang harga resmi produk.
17. Gunakan placeholder untuk nomor WhatsApp.
18. Jangan menggunakan logo atau aset tambahan yang tidak memiliki sumber jelas.
19. Lakukan pengecekan tampilan pada desktop dan mobile.
20. Perbaiki seluruh error sebelum menyatakan project selesai.

## Expected Output

Hasil akhir yang diharapkan:

Sebuah website KUYTOPUP dengan desain premium gaming marketplace yang memiliki:

- One-page landing page.
- Hero section dengan artwork Mobile Legends.
- Katalog diamond.
- Product cards.
- Informasi keunggulan layanan.
- Panduan pemesanan.
- FAQ accordion.
- WhatsApp ordering.
- Responsive layout.
- Clean and maintainable frontend code.

Website harus dapat dijalankan secara lokal menggunakan:

```bash
npm install
npm run dev
```

Website juga harus siap untuk di-build dan dideploy ke hosting static seperti Vercel, Netlify, atau hosting yang mendukung static frontend.

---

# 15. FINAL PROJECT DIRECTION

**KUYTOPUP bukan hanya website katalog produk, tetapi juga representasi identitas brand gaming yang profesional.**

Fokus utama pengembangan adalah:

1. Visual identity yang kuat.
2. User experience yang sederhana.
3. Katalog produk yang mudah dipahami.
4. Proses pemesanan yang praktis.
5. Tampilan premium dan responsif.

Hindari desain yang terlihat seperti hasil template instan.

Buat website yang terlihat seperti platform top-up game profesional dengan identitas visual KUYTOPUP sendiri.

**PROJECT STATUS: READY FOR DEVELOPMENT**
