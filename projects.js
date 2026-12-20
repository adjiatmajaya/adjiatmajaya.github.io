/* =========================================================
   DATA PORTOFOLIO — Muhamad ADJI ATMAJAYA (JAYA)
   Di 2027+, cukup tambah entri baru di PROJECTS / GALLERY /
   EXPERIENCES tanpa perlu mengubah index.html atau style.css.
   ========================================================= */

const PROFILE = {
  fullName: "Muhamad Adji Atmajaya",
  nickname: "Jaya",
  role: "Visual Designer, Dokumentasi & Creative Tech",
  tagline:
    "Selamat datang di website portofolio saya. Merangkum karya identitas visual, dokumentasi media, dan eksperimen teknologi kreatif.",
  location: "Samarinda",
  timezone: "Asia/Makassar",
  // Simpan foto profilmu di folder assets/ dengan nama di bawah (rasio 4:5 atau 1:1)
  photo: "assets/foto-profil.webp",
  // Ganti dengan email aktif khusus karya/kolaborasi kamu
  email: "muhamadadjiatmajaya@gmail.com",
  aboutParagraphs: [
    "Saya Muhamad Adji Atmajaya (Jaya), pelajar kelas XI IPAS di SMA Negeri 6 Samarinda dan pengurus OSIS Seksi Bidang 9 (IT, media, dokumentasi, dan publikasi). Saya terbiasa menggabungkan desain grafis yang rapi dengan alur produksi media untuk kebutuhan organisasi sekolah, proyek kewirausahaan, hingga komunitas lokal.",
    "Saya menyukai gaya visual yang minimalis, bersih, dan tidak pasaran dengan pencahayaan natural. Di luar desain dan videografi, saya juga mengerjakan proyek perangkat keras berbasis ESP32-S3 dan Arduino Uno sebagai langkah awal menuju minat kuliah Ilmu Komputer (Full Stack Development & Cyber Security)."
  ],
  // Ganti URL dengan akun aktif milikmu (hapus baris yang tidak dipakai)
  socials: [
    { key: "github", label: "GitHub", url: "https://github.com/adjiatmajaya" },
    { key: "instagram", label: "Instagram", url: "https://www.instagram.com/jay_jin_jun" },
    { key: "youtube", label: "YouTube — Payung Literasi", url: "https://www.youtube.com/@PAYUNGLITERASI-JAYA" },
    { key: "email", label: "Email", url: "muhamadadjiatmajaya@gmail.com" }
  ]
};

const PROJECTS = [

{
    id: "Koordinator Tim PDD",
    year: "2025",
    category: "Media",
    title: "Koordinator PDD",
    role: "Sound Engineering dan Operator Videotron",
    image: "assets/perpis1-bpsdm.webp",
    images: [
      "assets/perpis1-bpsdm.webp",
      "assets/foto1-bpsdm.webp",
	  "assets/foto2-bpsdm.webp",
	  "assets/foto3-bpsdm.webp",
	  "assets/foto4-bpsdm.webp",
	  "assets/perpis2-bpsdm.webp",
	  "assets/perpis3-bpsdm.webp",
	  "assets/perpis4-bpsdm.webp",
	  "assets/perpis5-bpsdm.webp",
	  "assets/perpis6-bpsdm.webp"
    ],
    summary:
      "Pendalaman skills dan pengalaman dalam bidang operator dan monitoring di lapangan dan juga berhasil mengapai kerjasama tim yang sangat kuat, dengan gaya kepemimpinan yang tegas dan tidak bertele-tele",
    highlights: [
      "Desainer dan editor vidio bumper.",
      "Koordinator PDD saat perpisahan di gedung BPSDM.",
	  "Operator videotron dan Soundman saat perpisahan di gedung BPSDM.",
	  "Mensetup livestriming di OBS dan di siarkan secara realtime."
    ],
    tools: ["Ashley", "Baretone"],
    link: "https://maps.app.goo.gl/V9cRAefrKucVcTXd7",
    linkLabel: "G.Maps BPSDM"
  },

  {
    id: "brand-parfum-dual-scent",
    year: "2026",
    category: "Branding",
    title: "Identitas Brand Parfum — RE PARFUM",
   role: "Brand Strategy & Packaging",
    image: "assets/parfum-logo.webp",
    images: [
      "assets/parfum-logo.webp",
      "assets/parfum-kaos.webp",
      "assets/parfum-botol.webp",
      "assets/parfum-dus.webp"
    ],
    summary:
      "Pengembangan merek parfum pelajar bersama Yusuf dan Lutpi dengan konsep dual-scent Morning Rush dan Garden Party serta sistem kode warna kemasan.",
    highlights: [
      "Varian unggulan: Morning Rush (Aqua Di Gio × Dunhill Blue) dan Garden Party (Anggur × Scandal).",
      "Perencanaan transisi botol dari 50ml menuju botol Lacoste 30ml dengan sumber bibit offline."
    ],
    tools: ["Affinity", "Canva", "Lightroom"],
    link: "https://www.instagram.com/re.prfum/",
    linkLabel: "IG Ofcl RE Parfum"
  },
  {
    id: "logo-toko-plastik-bayujaya",
    year: "2026",
    category: "Branding",
    title: "Logo Klasik Toko Plastik Bayu Jaya",
    role: "Visual Identity Designer",
    image: "assets/logo-toko.webp",
    images: [
      "assets/logo-toko.webp",
      "assets/kaos-toko.webp",
      "assets/benner-toko.webp",
      "assets/pov1-toko.webp",
	  "assets/pov2-toko.webp",
	  "assets/pov3-toko.webp",
	  ],
    summary:
      "Perancangan ulang identitas visual bergaya klasik dan tegas untuk usaha toko plastik keluarga agar konsisten dipakai di media cetak maupun digital.",
    highlights: [
      "Siap diterapkan pada sablon kaos, spanduk toko, hingga ikon aplikasi kasir.",
      "Mengutamakan keterbacaan huruf dari jarak jauh dengan karakter tidak pasaran."
    ],
    tools: ["Affinity", "Canva"],
    link: "https://maps.app.goo.gl/zaGRFTLoSmAXRNvm9",
    linkLabel: "G.Maps Toko Plastik"
  },
  
  {
    id: "jersey-excellence",
    year: "2026",
    category: "Apparel",
    title: "Desain Jersey Kelas — EXCELLENCE",
    role: "Apparel Mockup Designer",
    image: "assets/jersey-logo.webp",
    images: [
      "assets/jersey-logo.webp",
      "assets/jersey-kiper.webp",
      "assets/jersey-pemain.webp"
    ],
    summary:
      "Desain jersey kelas XI-E bertuliskan EXCELLENCE yang disusun dengan proporsi tipografi seimbang agar tetap relevan dipakai hingga kelas XII.",
    highlights: [
      "Menghindari ornamen musiman supaya identitas kelas tetap rapi dipakai jangka panjang.",
      "Penyelarasan kontras teks utama dan subteks agar tidak terkesan berlebihan."
    ],
    tools: ["Affinity", "Canva"],
    link: "https://www.instagram.com/elevonthegrass",
    linkLabel: "IG Kelas XI-E"
  },
  {
    id: "liwoku-pkwu",
    year: "2026",
    category: "Branding",
    title: "Nasi Bento — LIWOKU",
    role: "Packaging & Co-Author",
   image: "assets/liwoku-logo.webp",
    images: [
      "assets/liwoku-logo.webp",
      "assets/liwoku-kaos.webp",
      "assets/liwoku-bento.webp"
    ],
    summary:
      "Rancangan visual kemasan bento dan penyusunan proposal bisnis kuliner (Nasi Hangat, Ayam Woku, Cah Kangkung) untuk proyek PKWU.",
    highlights: [
      "Mockup kemasan dibuat bersih dan informatif untuk mendukung presentasi kelompok.",
      "Memadukan konsep kuliner rumahan dengan penyajian modern."
    ],
    tools: ["Affinity", "Canva", "MS Word"],
    link: ""
  },
  {
    id: "sound-engineering",
    year: "2025 - 2026",
    category: "Media",
    title: "Sound Engineering",
    role: "Mixing Audio Live Event",
   image: "assets/sound-doc1.webp",
    images: [
      "assets/sound-doc1.webp",
      "assets/sound-doc2.webp",
      "assets/sound-doc3.webp",
      "assets/sound-doc4.webp"
    ],
    summary:
      "Sebagai sound enginnering di SMA Negeri 6 Samarinda dan selalu di percaya dalam setiap event yang di adakan di sekolah dan di luar sekolah.",
    highlights: [
      "Menangani mixing audio live event serta menjaga keseimbangan suara vokal dan instrumen agar tetap jernih selama acara.",
      "Melakukan pengecekan sistem suara (soundcheck) dan berkoordinasi dengan panitia maupun pengisi acara sebelum kegiatan dimulai.",
      "Sigap melakukan troubleshooting teknis di lapangan, seperti mengatasi feedback, gangguan mikrofon, dan kendala jalur kabel."
    ],
    tools: ["Quween Speaker", "Baretone", "Ashley"],
    link: "https://www.instagram.com/infosmasix.smd",
    linkLabel: "IG SMA Negeri 6 Samarinda"
  },
  
  {
    id: "payung-literasi",
    year: "2026",
    category: "Media",
    title: "Cliper Podcast — Payung Literasi",
    role: "Video Editor & Producer",
    image: "assets/payungliterasi-logo.webp",
    images: [
      "assets/payungliterasi-logo.webp",
      "assets/payungliterasi-doc1.webp",
      "assets/payungliterasi-doc2.webp",
      "assets/payungliterasi-doc3.webp"
    ],
    summary:
      "Produksi konten video pendek vertikal untuk kanal Payung Literasi di YouTube, Instagram, dan TikTok dengan ritme potongan yang nyaman diikuti penonton.",
    highlights: [
      "Diedit secara manual di Filmora agar tempo visual dan teks lebih natural.",
      "Diedit dengan gaya visual yang santai dan enak di tonton, yang tujuannya membuat penonton bisa menonton sampai akhir",
      "Clip edukasi dari podcast berjam-jam yang di potong untuk menyampaikan suatu informasi yag singkat."
    ],
    tools: ["CapCut", "Canva", "Filmora 13"],
    link: "https://youtube.com/shorts/-Z4WCkUDl5Y?feature=share",
    linkLabel: "Channel YT Payung Literasi"
  },
  
  {
    id: "smart-detector-esp32",
    year: "2025",
    category: "Hardware",
    title: "Prototipe Smart Detector Smoke",
    role: "Hardware Prototyping",
    image: "assets/smart-prototipe.webp",
    images: [
      "assets/smart-prototipe.webp",
      "assets/smart-doc1.webp",
      "assets/smart-doc2.webp",
      "assets/smart-doc3.webp",
      "assets/smart-doc4.webp",
      "assets/smart-doc5.webp",
    ],
    summary:
      "Mengikuti lomba di UNMUL pada tahun /2025 dengan 2 guru pembimbing, dan berhasil mendapatkan juara 1 tingkan Provonsi Kaltim, dengan merakit sebuah alat pendeteksi asap pintar yang terhubung dengan telegram secara realtime.",
    highlights: [
      "Diprogram menggunakan Arduino IDE dan diuji secara langsung.",
      "Konsep sederhana yang bisa membawa perubahan",
      "bisa menjadi solusi kecil yang efektif untuk rumah atau warung"
    ],
    tools: ["ESP32", "Arduino IDE"],
    link: "https://maps.app.goo.gl/EEfSbDVPENzwcaGi6",
    linkLabel: "G.Maps UNMUL"
  }

  /* =======================================================
     TEMPLATE PROYEK BARU 2027+
     Hapus tanda komentar di bawah untuk menambahkan karya baru.
     Tombol filter tahun "2027" otomatis muncul sendiri.
     =======================================================
  ,
  {
    id: "nama-proyek-2027",
    year: "2027",
    category: "Branding",
    title: "Judul Proyek Baru 2027",
    role: "Peran Kamu",
    image: "assets/proyek-2027.webp",
    summary:
      "Penjelasan singkat 1-2 kalimat mengenai tujuan proyek dan hasil akhirnya.",
    highlights: [
      "Poin pencapaian pertama.",
      "Detail teknis atau proses kedua."
    ],
    tools: ["Affinity", "Canva"],
    link: ""
  }
  */
];

/* Foto untuk jalur geser horizontal "Galeri Aktivitas" (rasio 16:10) */
const GALLERY = [
   {
    image: "assets/galeri-event.webp",
    /* caption: "Dokumentasi Event" */
  },
 
  {
    image: "assets/galeri-esp32.webp",
    /* caption: "Eksperimen Menggunakan ESP32-S3" */
  },
  {
    image: "assets/galeri-parfum.webp",
    /* caption: "Pengembangan Produk RE PARFUM" */
  },
  {
    image: "assets/galeri-desain.webp",
    /* caption: "Proses Desain" */
  }
];

const EXPERIENCES = [
  {
    period: "2025 — 2026",
    type: "Organisasi",
    role: "Pengurus OSIS — Seksi Bidang 9",
    organization: "SMA Negeri 6 Samarinda",
    description:
      "Menangani bidang IT, media, dokumentasi, dan publikasi kegiatan sekolah sejak kelas X, termasuk perancangan materi visual dan alur liputan event."
  },
  {
    period: "2026",
    type: "Bisnis Pelajar",
    role: "Identitas Visual & Produksi Brand Parfum",
    organization: "RE PARFUM (bersama Yusuf & Lutpi)",
    description:
      "Mengembangkan konsep varian dual-scent (Morning Rush dan Garden Party), kemasan botol 50ml ke 30ml, serta desain identitas visual produk."
  },
  {
    period: "2026",
    type: "Komunitas",
    role: "Kreator Visual & Administrasi Lingkungan",
    organization: "RT 10 & Komunitas Radio Amatir Lokal",
    description:
      "Menyusun notulen rapat dan poster jadwal jaga pos RT 10 serta membuat logo, bumper video, dan mockup seragam PDL/PDH untuk komunitas radio."
  },
  {
    period: "2025 — 2028",
    type: "Pendidikan",
    role: "Kelas XI IPAS (Kimia, Biologi, Sosiologi)",
    organization: "SMA Negeri 6 Samarinda",
    description:
      "Berencana melanjutkan studi di bidang Ilmu Komputer dengan fokus pengembangan perangkat lunak Full Stack dan Cyber Security."
  }
];