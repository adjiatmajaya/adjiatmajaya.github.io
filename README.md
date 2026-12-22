# Portofolio — Muhamad Adji Atmajaya (Jaya)

Website portofolio statis pribadi milik **Muhamad Adji Atmajaya (Jaya)** — Visual Designer, Dokumentasi & Creative Tech dari Samarinda. Merangkum karya identitas visual, dokumentasi media, galeri aktivitas, pengalaman, dan proyek teknologi kreatif.

Live site: [https://adjiatmajaya.github.io/](https://adjiatmajaya.github.io/)

## Fitur

- **Hero Section** 2 kolom dengan sapaan dinamis dan jam lokal Samarinda (`WITA` / `Asia/Makassar`)
- **Tentang Saya & Social Media** lengkap dengan tautan GitHub, Instagram, YouTube, Email, serta tombol **Salin alamat email** ke clipboard
- **Proyek Terpilih** dalam grid 2 kolom dengan filter berdasarkan **kategori** dan **tahun**
- **Modal detail proyek** berisi galeri gambar, peran, ringkasan, poin *highlight*, *tools* yang digunakan, dan tautan terkait
- **Galeri Aktivitas** dengan navigasi geser horizontal (tombol kiri/kanan)
- **Pengalaman & Pendidikan** yang terstruktur rapi
- **Data terpisah di `projects.js`** — mudah menambah proyek, galeri, atau pengalaman baru tanpa mengubah `index.html` atau `style.css`
- **Responsif** untuk desktop dan mobile (dengan menu navigasi mobile serta tombol *kembali ke atas*)
- **SEO dasar**: meta tags, Open Graph, Twitter Card, Structured Data (`Schema.org Person`), dan `sitemap.xml`

## Struktur File

```text
adjiatmajaya.github.io/
├── index.html      # Markup utama halaman portofolio
├── style.css       # Styling dark slate modern dengan CSS variables (:root)
├── projects.js     # Data profil, proyek, galeri aktivitas, dan pengalaman
├── script.js       # Logika interaktif (render data, filter, modal, jam WITA, salin email)
├── sitemap.xml     # Peta situs untuk kebutuhan SEO
└── assets/         # Foto profil, logo/favicon, dokumentasi proyek, dan galeri (.webp / .png)
```

## Cara Menjalankan & Memperbarui

1. Buka `index.html` langsung di browser, atau jalankan lewat *live server* di editor.
2. Untuk menambah atau mengubah data portofolio (profil, proyek, galeri, pengalaman), cukup edit file `projects.js` tanpa perlu menyentuh `index.html` atau `style.css`.
3. Upload perubahan ke GitHub — website otomatis tayang melalui **GitHub Pages**.

## Teknologi

- **HTML5** — struktur semantik & metadata SEO
- **CSS3** — layout grid/flexbox responsif dan CSS variables (`:root`)
- **JavaScript (Vanilla)** — render data dinamis dan seluruh interaksi UI
- **Google Fonts** — [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- **GitHub Pages** — hosting statis

## Kredit

Dibuat oleh **Muhamad Adji Atmajaya** — © 2026 Muhamad Adji Atmajaya | Graphic Design & Tech Enthusiast

<!-- ## Kontak

- **GitHub:** [github.com/adjiatmajaya](https://github.com/adjiatmajaya)
- **Instagram:** [@jay_jin_jun](https://www.instagram.com/jay_jin_jun)
- **YouTube:** [Payung Literasi](https://www.youtube.com/@PAYUNGLITERASI-JAYA)
- **Email:** muhamadadjiatmajaya@gmail.com -->