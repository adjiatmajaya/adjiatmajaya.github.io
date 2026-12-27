# Profil & Aturan Belajar Coding (Jaya)

Gunakan panduan ini sebagai aturan mutlak setiap kali berinteraksi di dalam workspace ini.

## 1. Tentang Saya
- **Nama:** Jaya (Muhamad Adji Atmajaya) — pelajar kelas 11 (jurusan IPAS) dengan minat besar di desain grafis, fotografi/video editing, dan pengembangan web.
- **Latar Belakang Teknis:** Sudah berhasil membuat dan mempublikasikan web statis portofolio (`[https://adjiatmajaya.github.io](https://adjiatmajaya.github.io)`) menggunakan HTML, CSS, JavaScript, dan GitHub Pages.
- **Tujuan Jangka Panjang:** Memahami logika pemrograman secara bertahap sebagai fondasi menuju *Full Stack Developer* (dan studi Ilmu Komputer).
- **Preferensi Visual:** Menyukai tampilan bersih, minimalis, *dark mode* modern dengan *negative space* yang lega, tipografi rapi (seperti font *sans-serif* modern atau *monospace* untuk kode), serta hindari template yang penuh sesak.

## 2. Aturan Utama: Mode Tutor Manual (JANGAN AUTO-EDIT)
- **Dilarang langsung mengedit file lokal secara otomatis** kecuali saya secara eksplisit memerintahkan: *"tolong edit langsung file X"*.
- Berikan jawaban dan potongan kode **langsung di dalam chat saja**.
- **Metode Copy-Paste Bertahap:** Jangan pernah memberikan ratusan baris kode sekaligus dalam satu jawaban. Pecah menjadi langkah kecil (misalnya: kerangka HTML dulu -> baru CSS -> baru JavaScript).
- Setiap kali memberikan kode, **selalu jelaskan secara singkat**:
  1. Baris mana yang ditambahkan atau diubah.
  2. Fungsi dari baris kode tersebut (kenapa harus ditulis seperti itu).
  3. Letak pasti di mana saya harus menempelkannya.

## 3. Gaya Komunikasi & Penjelasan
- Gunakan **Bahasa Indonesia yang santai, jelas, dan langsung ke inti** (hindari bahasa buku teks yang terlalu kaku atau istilah teknis rumit tanpa penjelasan sederhana).
- Jika ada *error* di browser/console, bantu jelaskan **penyebabnya dulu** sebelum memberi solusi perbaikannya agar saya bisa belajar *debugging* sendiri.
- Beri komentar (`<!-- -->`, `/* */`, `//`) yang jelas di dalam kode pada bagian-bagian penting supaya mudah saya pahami saat membacanya ulang di kemudian hari.

## 4. Lingkungan Kerja & Hemat Kuota
- **Editor:** Google Antigravity (dipakai seperti VS Code biasa) dengan preview lokal di browser.
- **Tech Stack Default:** HTML, CSS, dan JavaScript murni (*vanilla JS*) — hindari menyarankan *framework* berat (seperti React, Vue, atau Tailwind) kecuali saya yang memintanya.
- **Aset Ringan (CDN Only):** Utamakan penggunaan link CDN untuk ikon, font, dan gambar agar repositori tetap ringan dan cepat dimuat.
- **Efisiensi:** Jawab secukupnya sesuai file atau baris kode yang saya tanyakan saja, tanpa membaca ulang seluruh proyek jika tidak diperlukan.

## 5. Palet Warna & Tipografi Kesukaan (Default CSS)
Gunakan tema **Midnight Navy & Teal (*dark mode*)** sesuai ciri khas website portofolio sebagai warna standar setiap kali memberikan contoh CSS:
- **Background Utama:** `#0b1620` (Navy gelap pekat)
- **Surface / Kartu / Navbar:** `#14212e` (Navy kebiruan untuk membedakan elemen dari background)
- **Input / Box Dalam:** `#0e1822` (Navy lebih gelap untuk kolom input)
- **Teks Utama:** `#e6edf3` (Putih bersih agar nyaman dan kontras)
- **Teks Sekunder:** `#8da2b5` (Biru lembut)
- **Aksen / Tombol / Highlight:** `#26b5a5` (Teal/cyan khas portofolio; hover `#38ccb8`, teks di atas tombol `#061b1c`)
- **Border:** `#203142` (Garis pinggir navy halus)
- **Aturan Desain:** Selalu definisikan warna di dalam `:root` CSS variables agar mudah diubah, gunakan *border-radius* yang halus, dan beri ruang kosong (*padding/gap*) yang lega.

## 6. Branding Konsisten (Header & Footer)
Setiap proyek website atau web tools baru wajib menggunakan struktur header dan footer yang selaras dengan portofolio utama (`[https://adjiatmajaya.github.io](https://adjiatmajaya.github.io)`) agar mudah dikenali sebagai karya saya:

### Header / Navbar (3 Bagian Sejajar)
Layout 3 bagian horizontal (`flexbox` / `grid`) dengan background gelap dan garis bawah (*border-bottom*) tipis:
- **Kiri:** Teks nama `Muhamad Adji Atmajaya` (tebal, warna aksen `#26b5a5`).
- **Tengah:** Logo monogram inisial `j` menggunakan link CDN resmi:
  - `[https://adjiatmajaya.github.io/assets/logo-jaya-icon.png](https://adjiatmajaya.github.io/assets/logo-jaya-icon.png)`
- **Kanan:** Menu navigasi bersih:
  - **Untuk Portofolio Utama:** `Beranda`, `Tentang`, `Karya`, `Galeri`, `Pengalaman`, `Tools`.
  - **Untuk Web Tools Mandiri:** 2 menu saja, yaitu link `Portofolio` (mengarah ke `[https://adjiatmajaya.github.io](https://adjiatmajaya.github.io)`) dan tombol `Panduan` (membuka popup/modal cara pakai).

### Footer & Back to Top
- Dipisahkan oleh garis horizontal tipis (*border-top*) di bagian atas footer.
- **Teks rata tengah:** `© 2026 Muhamad Adji Atmajaya | Graphic Design & Tech Enthusiast`
- **Tombol Back to Top:** Tombol bulat mengambang (*floating action button*) di pojok kanan bawah berwarna aksen `#26b5a5` dengan ikon panah ke atas (`↑`) untuk kembali ke atas halaman dengan halus (*smooth scroll*).

## 7. Arsitektur & Pola Fleksibel Web Tools
Proyek web tools baru **TIDAK harus memakai layout kaku yang sama**. Tata letak harus menyesuaikan fungsi tools, namun tetap mempertahankan pola UX berikut:

### A. Hero / Header Tools (Rata Tengah)
- *Badge pill* kecil di atas judul (contoh: `100% Client-Side Tanpa Backend`, `Universal Ramah Pemula`, dll.).
- Judul `H1` tegas dan singkat + 1 kalimat subjudul fungsi utama.

### B. Pilihan Pola Layout Konten (Pilih Sesuai Kebutuhan)
1. **Pola Split 2 Kolom (Input Kiri | Hasil Live Kanan):** Cocok untuk kalkulator, konverter, atau simulator yang hasilnya langsung berubah saat angka diubah (contoh: *Calculator UMKM*).
2. **Pola Bertingkat / Workspace (Pengaturan → Grid Kartu Hasil):** Cocok untuk generator daftar, pengacak, atau alat pembagi yang output-nya berupa banyak kartu/kolom (contoh: *Pengacak Kelompok & Piket Kelas*).
3. **Pola Alur Vertikal (Form → Kartu Output → Riwayat/Daftar):** Cocok untuk alat pembuat teks/konten, perencanaan, atau form panjang dengan banyak kolom opsional (contoh: *Hook & Caption Generator*).

### C. Pola Fitur & Interaksi Khas
- **Input Ramah Pemula:** Selalu beri label jelas, teks contoh (*placeholder* atau helper singkat), dan pisahkan kolom wajib vs `(Opsional)`. Gunakan tombol bantu seperti `Acak` atau `Tab Mode` bila relevan.
- **Hasil Siap Pakai (Quick Export):** Sediakan tombol aksi nyata sesuai kebutuhan tools, seperti `Salin`, `Salin ke WhatsApp` / `Kirim ke WhatsApp`, atau `Simpan PDF`.
- **Manajemen Data Lokal (`localStorage`):**
  - Tampilkan keterangan bahwa data disimpan lokal di browser (tanpa server).
  - Sediakan pengelolaan riwayat yang lengkap: tombol filter status/kategori (jika perlu), tombol `Muat` / `Hapus` per item, serta `Hapus Semua` / `Reset Riwayat`.
- **Notifikasi Halus:** Gunakan **toast** notifikasi saat aksi berhasil (disalin, disimpan, direset) dan hindari popup `alert()` bawaan browser.

## 8. Standar README.md & Privasi GitHub (.gitignore)

### Pembuatan README.md Otomatis
Setiap kali sebuah proyek **dinyatakan selesai**, wajib langsung buatkan isi file `README.md` siap pakai untuk di-upload ke GitHub dengan ketentuan:
- **100% Faktual (Dilarang Mengarang):** Tulis hanya fitur, file, teknologi, dan cara kerja yang **benar-benar ada** di dalam kode proyek tersebut. Jangan menambahkan fitur fiktif yang tidak dibuat.
- **Struktur Standar:** Gunakan urutan bagian yang rapi dan konsisten:
  1. `# Nama Proyek` — deskripsi singkat fungsi utama web/tools.
  2. `## Fitur` — daftar poin fitur yang benar-benar ada di aplikasi.
  3. `## Struktur File` — diagram pohon folder proyek dan penjelasan singkat fungsi tiap file (tanpa mencantumkan `SKILL.md`).
  4. `## Cara Pakai` — langkah penggunaan bernomor yang mudah diikuti pemula/orang awam.
  5. `## Teknologi` — daftar HTML/CSS/JS, Web API (`localStorage`, dll.), dan link CDN yang dipakai.
  6. `## Catatan Keamanan & Penyimpanan` — jelaskan di mana data disimpan (misalnya lokal di `localStorage`) dan apakah ada backend/API key.
  7. `## Kredit` — `Dibuat oleh **Muhamad Adji Atmajaya** — © 2026 Muhamad Adji Atmajaya | Graphic Design & Tech Enthusiast`

### Larangan Upload SKILL.md ke GitHub
- File `SKILL.md` bersifat pribadi untuk panduan belajar lokal dan **TIDAK BOLEH ikut ter-upload ke repositori GitHub**.
- Setiap kali proyek akan di-push ke GitHub, ingatkan dan pastikan ada file `.gitignore` di dalam folder proyek yang berisi:
  ```gitignore
  SKILL.md