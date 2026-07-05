import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FaArrowRight,
  FaBullseye,
  FaCamera,
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaCode,
  FaDatabase,
  FaExpand,
  FaGlobe,
  FaLayerGroup,
  FaSearchMinus,
  FaSearchPlus,
  FaTimes,
} from "react-icons/fa";
import {
  SiAstro,
  SiCss,
  SiGo,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiReact,
  SiTypescript,
  SiWordpress,
} from "react-icons/si";
import projectCover from "../assets/project1.png";

const assetImages = import.meta.glob("../assets/*.{png,jpg,jpeg}", {
  eager: true,
  query: "?url",
  import: "default",
});

const sortByNumber = (left, right) => {
  const leftNumber = Number(left.match(/\d+/)?.[0] ?? 0);
  const rightNumber = Number(right.match(/\d+/)?.[0] ?? 0);

  return leftNumber - rightNumber;
};

const getProjectImageSet = (prefix) =>
  Object.entries(assetImages)
    .filter(([path]) => path.includes(`/${prefix}`))
    .sort(([left], [right]) => sortByNumber(left, right))
    .map(([, src], index) => ({
      src,
      label: `Preview ${index + 1}`,
    }));

const projectImageSets = {
  assessment: getProjectImageSet("bkn"),
  inventory: getProjectImageSet("inventory"),
  geprek: getProjectImageSet("geprek"),
  kuliah: getProjectImageSet("kuliah"),
  mbkm: getProjectImageSet("mbkm"),
};

const withFallbackPhotos = (photos) =>
  photos.length > 0
    ? photos
    : Array.from({ length: 3 }, (_, index) => ({
        src: projectCover,
        label: `Preview ${index + 1}`,
      }));

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const projects = [
  {
    title: "Sistem Layanan Fasilitas PNBP",
    desc: "Platform web untuk mengelola permohonan layanan, tarif, diskon, kode billing, pelaksanaan, dan surat balasan secara terstruktur.",
    tags: ["Astro", "Go", "TypeScript"],
    tone: "from-sky-500/20 via-slate-900 to-slate-950",
    role: "Frontend Developer & Backend Developer",
    summary:
      "Proyek ini berfokus pada digitalisasi alur layanan fasilitas, mulai dari pengajuan permohonan, pengelolaan tarif dan paket layanan, penerbitan billing, monitoring proses, sampai pelaksanaan dan surat balasan.",
    responsibilities: [
      "Menyusun struktur awal aplikasi agar modul dan halaman mudah dikembangkan.",
      "Mengimplementasikan logika aplikasi menggunakan TypeScript dan backend Go.",
      "Menjaga alur data dan proses pengujian agar fitur berjalan sesuai kebutuhan."
    ],
    stack: ["Astro", "Go", "TypeScript", "Web Application"],
    photos: withFallbackPhotos(projectImageSets.assessment),
    impact:
      "Sistem membantu proses layanan menjadi lebih mudah dipantau, memusatkan data permohonan, dan mengurangi proses manual pada billing, monitoring, serta dokumen balasan.",
    gallery: [
      { label: "Dashboard Verifikator", type: "cover" },
      { label: "Kode Billing", type: "panel" },
      { label: "Monitoring Permohonan", type: "panel" }
    ]
  },
  {
  title: "Sistem Inventory Barang",
  desc: "Aplikasi inventory barang berbasis web untuk mengelola data barang, stok, transaksi masuk dan keluar secara terintegrasi.",
  tags: ["React.js", "Laravel", "Fullstack"],
  tone: "from-emerald-500/20 via-slate-900 to-slate-950",
  role: "Fullstack Developer",
  summary:
    "Proyek ini dikembangkan menggunakan React.js dan Laravel untuk membantu pengelolaan inventory secara digital, mulai dari rancangan database, master barang, stok per kondisi, transaksi instalasi, peminjaman, pengembalian, sampai laporan.",

  responsibilities: [
    "Membangun frontend menggunakan React.js dengan antarmuka yang responsif dan mudah digunakan.",
    "Mengembangkan backend menggunakan Laravel untuk mengelola autentikasi, data master barang, kategori, supplier, serta transaksi inventory.",
    "Merancang database MySQL, membuat REST API, dan mengintegrasikan frontend dengan backend.",
    "Melakukan validasi data, debugging, serta pengujian fitur agar sistem berjalan dengan stabil."
  ],

  stack: [
    "React.js",
    "Laravel",
    "PHP",
    "JavaScript",
    "MySQL",
    "REST API"
  ],
  photos: withFallbackPhotos(projectImageSets.inventory),

  impact:
    "Membantu proses pengelolaan inventory menjadi lebih cepat, akurat, dan terstruktur sehingga stok, transaksi, pengembalian, dan laporan dapat dilacak dari satu sistem.",

  gallery: [
    { label: "Dashboard Inventory", type: "cover" },
    { label: "Stock Management", type: "panel" },
    { label: "Transaction History", type: "panel" }
  ]
},
  {
    title: "Website Warung Makan Geprek Super Ndower",
    desc: "Website fullstack untuk kebutuhan informasi dan pengelolaan web usaha kuliner Geprek Super Ndower di Banyuwangi.",
    tags: ["Laravel", "PHP", "HTML"],
    tone: "from-rose-500/20 via-slate-900 to-slate-950",
    role: "Fullstack Developer",
    summary:
      "Proyek ini dibuat menggunakan Laravel secara fullstack untuk membantu warung makan mengelola menu, pesanan, reservasi, data pelanggan, checkout, dan informasi pembayaran secara digital.",
    responsibilities: [
      "Membangun struktur aplikasi fullstack menggunakan Laravel, PHP, HTML, CSS, dan JavaScript.",
      "Membuat halaman informasi usaha, tampilan konten, dan alur pengelolaan data yang sesuai kebutuhan warung makan.",
      "Mengatur database, route, controller, view, serta melakukan debugging agar website berjalan stabil."
    ],
    stack: ["Laravel", "PHP", "HTML", "CSS", "JavaScript", "MySQL"],
    photos: withFallbackPhotos(projectImageSets.geprek),
    impact:
      "Website membantu usaha menerima dan mengelola pesanan dengan lebih rapi, menampilkan menu secara jelas, serta mengarahkan pelanggan ke proses pembayaran dan konfirmasi melalui WhatsApp.",
    gallery: [
      { label: "Food Business Site", type: "cover" },
      { label: "Laravel MVC", type: "panel" },
      { label: "Content Management", type: "panel" }
    ]
  },
  {
    title: "Sistem Peminjaman Ruangan & Jadwal Kuliah",
    desc: "Proyek tugas akhir untuk peminjaman, pengembalian ruangan, dan pengaturan jadwal kuliah di gedung perkuliahan Politeknik Negeri Banyuwangi.",
    tags: ["React.js", "Laravel", "Fullstack"],
    tone: "from-cyan-500/20 via-slate-900 to-slate-950",
    role: "Fullstack Developer",
    summary:
      "Proyek tugas akhir ini dirancang untuk membantu pengelolaan ruangan perkuliahan, penjadwalan, pengajuan perubahan jadwal, peminjaman ruangan, dan pengembalian kunci dengan alur berbeda untuk admin jurusan, mahasiswa, dan pengelola gedung.",
    responsibilities: [
      "Membangun frontend menggunakan React.js untuk antarmuka peminjaman, pengembalian, dan monitoring ruangan.",
      "Mengembangkan backend Laravel untuk mengelola data ruangan, jadwal kuliah, status peminjaman, dan proses pengembalian.",
      "Merancang alur sistem, database, integrasi API, validasi data, serta pengujian fitur sesuai kebutuhan gedung perkuliahan."
    ],
    stack: ["React.js", "Laravel", "PHP", "JavaScript", "MySQL", "REST API"],
    photos: withFallbackPhotos(projectImageSets.kuliah),
    impact:
      "Sistem membantu administrasi jadwal dan ruangan menjadi lebih terstruktur, memudahkan pemantauan ketersediaan ruangan, serta membuat proses pengajuan dan pengembalian lebih jelas untuk tiap peran.",
    gallery: [
      { label: "Room Booking", type: "cover" },
      { label: "Schedule Management", type: "panel" },
      { label: "Return Flow", type: "panel" }
    ]
  },
  {
    title: "Digital Marketing Website",
    desc: "Website WordPress yang dikelola untuk mendukung kampanye digital dan branding perusahaan.",
    tags: ["WordPress", "Digital Marketing", "Content"],
    tone: "from-violet-500/20 via-slate-900 to-slate-950",
    role: "Digital Marketing & Content Strategist",
    summary:
      "Saya membantu riset audiens dan platform, lalu mengelola website untuk mendukung kampanye digital dengan konten berbasis data.",
    responsibilities: [
      "Melakukan riset audiens, kompetitor, keyword, dan hashtag untuk menentukan strategi kampanye.",
      "Membuat dan mengelola website menggunakan WordPress.",
      "Menyusun pitch deck digital dan memproduksi konten marketing yang sesuai dengan target audiens."
    ],
    stack: ["WordPress", "SEO", "Digital Marketing", "Content Strategy"],
    photos: withFallbackPhotos(projectImageSets.mbkm),
    impact:
      "Website lebih mampu mendukung branding, kampanye digital, dan presentasi ide marketing kepada klien atau tim.",
    gallery: [
      { label: "Marketing Site", type: "cover" },
      { label: "Content Plan", type: "panel" },
      { label: "Pitch Slide", type: "panel" }
    ]
  }
];

const techMeta = {
  Astro: {
    icon: SiAstro,
    type: "Frontend framework",
    tone: "tech-astro",
  },
  Go: {
    icon: SiGo,
    type: "Backend language",
    tone: "tech-go",
  },
  TypeScript: {
    icon: SiTypescript,
    type: "Programming language",
    tone: "tech-typescript",
  },
  "Web Application": {
    icon: FaGlobe,
    type: "Application type",
    tone: "tech-web",
  },
  "React.js": {
    icon: SiReact,
    type: "Frontend library",
    tone: "tech-react",
  },
  Laravel: {
    icon: SiLaravel,
    type: "Backend framework",
    tone: "tech-laravel",
  },
  Fullstack: {
    icon: FaLayerGroup,
    type: "Development scope",
    tone: "tech-fullstack",
  },
  PHP: {
    icon: SiPhp,
    type: "Backend language",
    tone: "tech-php",
  },
  JavaScript: {
    icon: SiJavascript,
    type: "Programming language",
    tone: "tech-javascript",
  },
  MySQL: {
    icon: SiMysql,
    type: "Database",
    tone: "tech-mysql",
  },
  "REST API": {
    icon: FaCode,
    type: "API architecture",
    tone: "tech-api",
  },
  HTML: {
    icon: SiHtml5,
    type: "Markup language",
    tone: "tech-html",
  },
  CSS: {
    icon: SiCss,
    type: "Styling language",
    tone: "tech-css",
  },
  WordPress: {
    icon: SiWordpress,
    type: "CMS platform",
    tone: "tech-wordpress",
  },
  SEO: {
    icon: FaGlobe,
    type: "Optimization",
    tone: "tech-seo",
  },
  "Digital Marketing": {
    icon: FaBullseye,
    type: "Marketing strategy",
    tone: "tech-marketing",
  },
  "Content Strategy": {
    icon: FaCheckCircle,
    type: "Content planning",
    tone: "tech-content",
  },
};

const projectDeepDives = {
  "Sistem Layanan Fasilitas PNBP": {
    duration: "6 Bulan",
    category: "Public Service Management Platform",
    objective:
      "Membangun platform layanan yang mampu menangani pengajuan permohonan, data tarif, diskon, paket layanan, kode billing, monitoring status, pelaksanaan kegiatan, dan penerbitan surat balasan dalam satu alur.",
    challenge:
      "Alur layanan memiliki banyak tahap dan aktor. Data pemohon, jadwal, tarif, billing, bukti pelaksanaan, dan dokumen balasan harus tetap konsisten saat berpindah dari pengajuan sampai penyelesaian layanan.",
    solution:
      "Saya menyusun modul berdasarkan proses kerja layanan, membuat halaman manajemen data dan monitoring, lalu menyiapkan integrasi antarmuka dengan backend agar setiap status permohonan dapat ditelusuri dengan jelas.",
    metrics: [
      { value: "15+", label: "Modul/Fitur" },
      { value: "6", label: "Role Pengguna" },
      { value: "Surat & Billing", label: "Output" },
    ],
    features: [
      "Dashboard verifikator dengan ringkasan jumlah permohonan, kode billing, surat balasan, dan kalender jadwal permohonan.",
      "Manajemen tarif, diskon, dan paket layanan lengkap dengan status aktif, periode berlaku, nominal, serta persentase diskon.",
      "Pembuatan dan pemantauan kode billing untuk kebutuhan pembayaran layanan.",
      "Form pengajuan permohonan bertahap, mulai dari memilih lembaga pemohon, mencari pemohon, mengisi detail permohonan, memilih jadwal, sampai preview surat.",
      "Monitoring permohonan dengan status seperti menunggu verifikasi, menunggu pembayaran, menunggu pelaksanaan, dan selesai.",
      "Template surat untuk mengunggah atau membuat struktur dokumen yang digunakan dalam proses layanan.",
      "Detail permohonan yang memisahkan informasi utama, surat balasan, pelaksanaan, serta arsip surat.",
      "Pelaksanaan kegiatan dengan informasi tempat, petugas, dan unggahan bukti dokumen."
    ],
    process: [
      "Memetakan tahapan layanan dari pengajuan, verifikasi, billing, pelaksanaan, sampai surat balasan.",
      "Membangun struktur halaman untuk dashboard, data master layanan, permohonan, template surat, dan monitoring.",
      "Mengimplementasikan form multi-step agar data pemohon, lembaga, jadwal, dan surat dapat diisi secara berurutan.",
      "Menghubungkan tampilan status dengan data permohonan agar progres layanan bisa dipantau dari tabel dan detail permohonan.",
      "Menyiapkan tampilan detail yang memudahkan petugas mengecek billing, pelaksanaan, bukti, dan arsip dokumen.",
      "Melakukan pengujian alur status agar data layanan tetap konsisten di setiap tahap."
    ],
    highlights: [
      "Alur permohonan lebih transparan.",
      "Billing dan dokumen lebih tertata.",
      "Status layanan mudah dipantau.",
      "Petugas punya detail proses yang jelas."
    ]
  },
  "Sistem Inventory Barang": {
    duration: "6 Bulan",
    category: "Inventory Management System",
    objective:
      "Membuat sistem inventory yang membantu pencatatan barang, stok per kondisi, transaksi instalasi, peminjaman barang, pengembalian, koreksi transaksi, dan laporan dalam satu aplikasi.",
    challenge:
      "Data stok perlu dibedakan berdasarkan kondisi dan status barang. Setiap transaksi instalasi, peminjaman, koreksi, dan pengembalian harus memperbarui jumlah stok tanpa membuat catatan ganda.",
    solution:
      "Saya membangun frontend React, backend Laravel, REST API, validasi form, serta desain database MySQL yang memisahkan data master barang, stok, transaksi, detail transaksi, dan laporan.",
    metrics: [
      { value: "12+", label: "Modul/Fitur" },
      { value: "3", label: "Role Pengguna" },
      { value: "Laporan Stok", label: "Output" },
    ],
    features: [
      "Rancangan database/ERD untuk memetakan relasi barang, stok, transaksi, detail transaksi, pengguna, dan laporan.",
      "Master data barang dengan kode, merek, stok, satuan, kategori, aksi edit, dan hapus.",
      "Data stok yang memisahkan kondisi seperti stok awal, stok bagus, stok terpakai, stok instalasi, stok pinjam, stok kembali, dan stok tersedia.",
      "Detail transaksi instalasi untuk melihat barang keluar, nomor transaksi, tanggal transaksi, keterangan, jumlah, dan status.",
      "Form koreksi transaksi barang instalasi untuk memperbaiki data barang dan keterangan transaksi.",
      "Data transaksi peminjaman dengan status dipinjam, dikembalikan, proses, serta tombol detail dan aksi pengembalian.",
      "Form pengembalian barang pinjam yang menampilkan detail barang dikembalikan, jumlah kembali, kondisi, dan keterangan.",
      "Laporan transaksi dalam format tabel yang siap dicetak atau direkap."
    ],
    process: [
      "Merancang ERD agar data master, stok, transaksi, dan detail barang saling terhubung dengan jelas.",
      "Membuat modul master barang dan stok sebagai sumber data utama inventory.",
      "Mengembangkan alur transaksi instalasi dan peminjaman agar pengurangan stok tercatat otomatis.",
      "Membangun form koreksi dan pengembalian untuk menangani perubahan data setelah transaksi terjadi.",
      "Menghubungkan frontend React dengan REST API Laravel untuk mengambil, menyimpan, dan memperbarui data.",
      "Menguji perubahan stok dari transaksi, koreksi, pengembalian, dan laporan agar hasilnya konsisten."
    ],
    highlights: [
      "Stok per kondisi lebih jelas.",
      "Transaksi instalasi dan pinjam tercatat.",
      "Pengembalian barang lebih terkontrol.",
      "Laporan inventory siap direkap."
    ]
  },
  "Website Warung Makan Geprek Super Ndower": {
    duration: "6 Bulan",
    category: "Food Ordering Website",
    objective:
      "Membuat website usaha kuliner yang menampilkan menu, menerima pesanan, menghitung checkout, menyimpan detail pemesanan, dan membantu admin memantau status pesanan pelanggan.",
    challenge:
      "Website perlu nyaman untuk pelanggan saat memilih menu dan checkout, tetapi admin juga perlu melihat status pesanan, data pelanggan, reservasi, dan pesanan luar dari dashboard yang ringkas.",
    solution:
      "Saya membangun aplikasi fullstack Laravel dengan halaman admin, halaman menu, keranjang/checkout, detail pemesanan, serta alur konfirmasi pembayaran yang diarahkan ke WhatsApp.",
    metrics: [
      { value: "7+", label: "Modul/Fitur" },
      { value: "2", label: "Role Pengguna" },
      { value: "Pesanan", label: "Output" },
    ],
    features: [
      "Dashboard admin dengan ringkasan pesanan hari ini, pesanan minggu ini, pesanan bulan ini, pesanan tahun ini, reservasi, jumlah menu, dan jumlah user.",
      "Tabel data pelanggan/register dengan pencarian untuk membantu admin menelusuri pengguna.",
      "Detail menu yang menampilkan gambar makanan, nama menu, harga, stok, deskripsi, jumlah pesanan, dan tombol tambah ke keranjang.",
      "Halaman checkout yang menampilkan daftar item, jumlah, harga, total harga, aksi hapus, dan tombol checkout.",
      "Halaman sukses checkout yang menampilkan detail pemesanan, kode transaksi, daftar barang, total harga, serta instruksi pembayaran dan konfirmasi.",
      "Integrasi arahan WhatsApp untuk melanjutkan pembayaran atau konfirmasi setelah checkout.",
      "Navigasi admin untuk dashboard, pemesanan, menu, reservasi, dan pesanan luar."
    ],
    process: [
      "Menyusun kebutuhan admin dan pelanggan berdasarkan alur memilih menu sampai checkout.",
      "Membuat struktur Laravel MVC untuk menu, keranjang, pemesanan, pelanggan, dan dashboard.",
      "Membangun halaman detail menu agar pelanggan dapat membaca informasi makanan sebelum memesan.",
      "Mengembangkan checkout dengan perhitungan subtotal dan total harga berdasarkan item yang dipilih.",
      "Menyimpan detail pemesanan agar admin dan pelanggan dapat melihat status serta daftar pesanan.",
      "Menambahkan instruksi pembayaran dan tautan WhatsApp agar proses konfirmasi lebih mudah.",
      "Melakukan pengujian route, tampilan, dan data transaksi agar pesanan tidak terputus di tengah alur."
    ],
    highlights: [
      "Pesanan pelanggan lebih mudah dipantau.",
      "Checkout menampilkan detail biaya.",
      "Menu tersaji dengan foto dan stok.",
      "Konfirmasi diarahkan ke WhatsApp."
    ]
  },
  "Sistem Peminjaman Ruangan & Jadwal Kuliah": {
    duration: "6 Bulan",
    category: "Academic Scheduling System",
    objective:
      "Membantu pengelolaan jadwal kuliah, status ruangan, pengajuan perubahan jadwal, peminjaman ruangan, pengembalian kunci, serta monitoring jadwal berlangsung dalam satu sistem akademik.",
    challenge:
      "Sistem harus menangani banyak aktor dan alur: admin jurusan menyusun jadwal, mahasiswa mengajukan perubahan atau peminjaman, pengelola gedung menyetujui pengajuan, lalu mahasiswa mengembalikan kunci setelah penggunaan ruangan.",
    solution:
      "Saya membangun frontend React dan backend Laravel dengan REST API, validasi jadwal, peta status ruangan, dashboard per role, detail jadwal, pengajuan perubahan, peminjaman ruangan, dan konfirmasi aksi pengajuan.",
    metrics: [
      { value: "12+", label: "Modul/Fitur" },
      { value: "3", label: "Role Pengguna" },
      { value: "Jadwal & Pinjam", label: "Output" },
    ],
    features: [
      "Flow sistem untuk admin jurusan: mengelola jadwal, menerima kebutuhan jadwal, lalu mendistribusikan jadwal perkuliahan kepada mahasiswa.",
      "Flow sistem untuk mahasiswa dan pengelola gedung: mahasiswa mengajukan kebutuhan ruangan, pengelola menyetujui, mahasiswa memakai ruangan, lalu mengembalikan kunci.",
      "Rancangan database/ERD untuk penjadwalan ruangan serta peminjaman dan pengembalian ruangan.",
      "Dashboard admin jurusan dengan jumlah prodi, jumlah mata kuliah aktif, jumlah kelas aktif, jumlah dosen, dan daftar kelas yang belum kuliah hari ini.",
      "Manajemen mata kuliah dengan pencarian, semester, kurikulum, prodi, aksi edit, dan hapus.",
      "Data jadwal perkuliahan dengan filter prodi, kelas, mata kuliah, hari, ruangan, dosen, serta aksi detail, edit, dan hapus.",
      "Form tambah jadwal berisi periode, prodi, kelas, hari, jam mulai, jam selesai, mata kuliah, dosen, penanggung jawab jadwal, dan kebutuhan kelas.",
      "Peta ruangan gedung yang menunjukkan status ruangan, seperti digunakan, kosong, dan dipinjam.",
      "Pengajuan jadwal perkuliahan dan pengajuan perubahan dengan filter, status, detail jadwal, serta tombol aksi.",
      "Profil user dan dashboard mahasiswa yang menampilkan informasi mahasiswa, jadwal sebagai PJMA, pengajuan diterima, dan pengajuan pending.",
      "Detail jadwal lengkap berisi mahasiswa penanggung jawab, detail ruangan, detail mata kuliah, detail jadwal, dan detail dosen.",
      "Tampilan jadwal sedang berlangsung dengan tombol pengembalian, serta modal konfirmasi untuk menyetujui atau menolak pengajuan."
    ],
    process: [
      "Menganalisis alur kerja admin jurusan, mahasiswa, dan pengelola gedung berdasarkan proses jadwal, peminjaman, persetujuan, penggunaan, dan pengembalian.",
      "Merancang ERD untuk menghubungkan data prodi, kelas, mata kuliah, dosen, ruangan, jadwal, pengajuan, dan peminjaman.",
      "Membangun modul dashboard agar setiap role melihat informasi yang relevan dengan tanggung jawabnya.",
      "Mengembangkan modul jadwal dengan filter, tambah jadwal, detail jadwal, serta validasi data waktu dan ruangan.",
      "Membuat peta ruangan untuk membantu pengguna melihat ketersediaan ruangan secara cepat.",
      "Mengimplementasikan pengajuan perubahan jadwal dan peminjaman ruangan dengan status serta konfirmasi persetujuan.",
      "Menambahkan detail jadwal dan tampilan jadwal berlangsung agar mahasiswa dapat melakukan pengembalian setelah ruangan dipakai.",
      "Menguji alur dari penjadwalan, pengajuan, persetujuan, pemakaian ruangan, sampai pengembalian kunci."
    ],
    highlights: [
      "Jadwal kuliah lebih mudah dipantau.",
      "Status ruangan terlihat visual.",
      "Pengajuan punya alur persetujuan.",
      "Pengembalian ruangan lebih tertib."
    ]
  },
  "Digital Marketing Website": {
    duration: "Berjalan",
    category: "MBKM Digital Marketing",
    objective:
      "Mengelola website WordPress agar mendukung kampanye digital, branding, riset audiens, dan kebutuhan presentasi marketing.",
    challenge:
      "Konten website perlu selaras dengan target audiens, keyword, platform kampanye, dan materi presentasi agar pesan marketing tetap konsisten.",
    solution:
      "Saya melakukan riset audiens dan kompetitor, mengelola konten WordPress, menyusun pitch deck, serta membantu produksi konten marketing berbasis data.",
    metrics: [
      { value: "Campaign", label: "Fokus" },
      { value: "Audience", label: "Riset" },
      { value: "Pitch Deck", label: "Output" },
    ],
    features: [
      "Pengelolaan halaman dan konten website WordPress.",
      "Riset keyword, hashtag, audiens, dan kompetitor.",
      "Penyusunan konten untuk kebutuhan branding.",
      "Pitch deck digital untuk mendukung presentasi kampanye.",
      "Penyesuaian konten berdasarkan platform dan target audiens."
    ],
    process: [
      "Mengumpulkan data audiens, kompetitor, dan keyword.",
      "Menyusun arah konten dan kebutuhan kampanye.",
      "Mengelola website WordPress dan memperbarui konten.",
      "Membantu produksi materi marketing dan pitch deck."
    ],
    highlights: [
      "Konten lebih terarah.",
      "Website mendukung branding.",
      "Materi kampanye lebih siap.",
      "Riset membantu pengambilan keputusan."
    ]
  }
};

function ProjectPreview({ project, index, onOpen }) {
  const coverPhoto = project.photos[0]?.src ?? projectCover;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.08 }}
      className="project-card"
    >
      <div className={`project-preview bg-gradient-to-br ${project.tone}`}>
        <div className="project-preview-top">
          <span>Featured</span>
          <span>0{index + 1}</span>
        </div>
        <div className="project-preview-body">
          <div className="project-preview-glow" />
          <div className="project-preview-panel project-preview-image-panel">
            <img
              className="project-preview-image"
              src={coverPhoto}
              alt={`Sampul ${project.title}`}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4 p-1 text-left">
        <div>
          <h3 className="text-lg font-semibold text-white">
            {project.title}
          </h3>
          <p className="section-copy mt-2 text-sm">
            {project.desc}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="chip text-[0.72rem]">
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpen(project)}
          className="group inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition hover:text-white"
        >
          Lihat detail
          <FaArrowRight className="transition group-hover:translate-x-1" />
        </button>
      </div>
    </motion.article>
  );
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [activeDetailTab, setActiveDetailTab] = useState("overview");
  const [isPhotoViewerOpen, setIsPhotoViewerOpen] = useState(false);
  const [photoZoom, setPhotoZoom] = useState(1);
  const selectedDetails = selectedProject
    ? projectDeepDives[selectedProject.title]
    : null;
  const selectedProjectPhotos = selectedProject?.photos ?? [];
  const activePhoto = selectedProjectPhotos[activePhotoIndex];

  const showPreviousPhoto = () => {
    setActivePhotoIndex((current) =>
      current === 0 ? selectedProjectPhotos.length - 1 : current - 1
    );
  };

  const showNextPhoto = () => {
    setActivePhotoIndex((current) =>
      current === selectedProjectPhotos.length - 1 ? 0 : current + 1
    );
  };

  const openPhotoViewer = () => {
    setPhotoZoom(1);
    setIsPhotoViewerOpen(true);
  };

  const closePhotoViewer = () => {
    setIsPhotoViewerOpen(false);
    setPhotoZoom(1);
  };

  const zoomPhotoIn = () => {
    setPhotoZoom((current) => Math.min(3, Number((current + 0.25).toFixed(2))));
  };

  const zoomPhotoOut = () => {
    setPhotoZoom((current) => Math.max(1, Number((current - 0.25).toFixed(2))));
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        if (isPhotoViewerOpen) {
          closePhotoViewer();
          return;
        }

        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPhotoViewerOpen]);

  useEffect(() => {
    setActivePhotoIndex(0);
    setActiveDetailTab("overview");
    setIsPhotoViewerOpen(false);
    setPhotoZoom(1);
  }, [selectedProject]);

  useEffect(() => {
    setPhotoZoom(1);
  }, [activePhotoIndex]);

  return (
    <section id="projects" className="px-6 py-20 md:py-24">
      <div className="section-shell hero-shell space-y-8">
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.35 }}
  variants={fadeUp}
  className="about-heading"
>
  <span className="section-kicker">Proyek</span>

  <div className="about-heading-grid">
    <h2 className="section-title">
      Proyek dan kontribusi teknis yang mewakili pengalaman saya.
    </h2>

<p className="section-copy about-heading-copy">
  Kumpulan ini menampilkan berbagai Proyek yang pernah saya kerjakan,
  mulai dari sistem layanan fasilitas PNBP, website usaha kuliner,
  sistem inventory barang, sistem peminjaman ruangan, hingga pengelolaan website digital
  marketing.
</p>  </div>
</motion.div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectPreview
              key={project.title}
              project={project}
              index={index}
              onOpen={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <FaTimes />
              </button>

              <div className="project-showcase">
                <aside className="project-showcase-media">
                  <div className="project-showcase-photo">
                    <button
                      type="button"
                      className="project-showcase-open"
                      onClick={openPhotoViewer}
                      aria-label={`Buka gambar ${selectedProject.title} ukuran penuh`}
                    >
                      <img
                        src={activePhoto.src}
                        alt={`${selectedProject.title} ${activePhoto.label}`}
                      />
                      <span className="project-showcase-expand">
                        <FaExpand />
                      </span>
                    </button>
                    <div className="project-showcase-counter">
                      {String(activePhotoIndex + 1).padStart(2, "0")} /{" "}
                      {String(selectedProjectPhotos.length).padStart(2, "0")}
                    </div>
                    <div className="project-showcase-arrows">
                      <button
                        type="button"
                        onClick={showPreviousPhoto}
                        aria-label="Foto sebelumnya"
                      >
                        <FaChevronLeft />
                      </button>
                      <button
                        type="button"
                        onClick={showNextPhoto}
                        aria-label="Foto berikutnya"
                      >
                        <FaChevronRight />
                      </button>
                    </div>
                  </div>

                  <div className="project-showcase-strip" aria-label="Daftar foto project">
                    {selectedProjectPhotos.map((photo, index) => (
                      <button
                        key={photo.label}
                        type="button"
                        className={`project-showcase-thumb ${
                          index === activePhotoIndex ? "is-active" : ""
                        }`}
                        onClick={() => setActivePhotoIndex(index)}
                        aria-label={`Tampilkan ${photo.label}`}
                      >
                        <img src={photo.src} alt="" />
                      </button>
                    ))}
                  </div>

                  <div className="project-showcase-stack">
                    {selectedProject.stack.map((item) => {
                      const tech = techMeta[item] ?? {
                        icon: FaCode,
                        type: "Technology",
                        tone: "tech-default",
                      };
                      const TechIcon = tech.icon;

                      return (
                        <div
                          key={item}
                          className={`project-tech-card ${tech.tone}`}
                          title={`${item} - ${tech.type}`}
                        >
                          <span className="project-tech-icon">
                            <TechIcon />
                          </span>
                          <span className="project-tech-copy">
                            <strong>{item}</strong>
                            <small>{tech.type}</small>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </aside>

                <div className="project-showcase-content">
                  <div className="project-showcase-header">
                    <span className="project-showcase-kicker">
                      {selectedDetails?.category}
                    </span>
                    <h3>{selectedProject.title}</h3>
                    <p>{selectedProject.summary}</p>
                  </div>

                  <div className="project-showcase-facts">
                    <div>
                      <span>Role</span>
                      <strong>{selectedProject.role}</strong>
                    </div>
                    <div>
                      <span>Duration</span>
                      <strong>{selectedDetails?.duration}</strong>
                    </div>
                    {selectedDetails?.metrics.map((item) => (
                      <div key={item.label}>
                        <span>{item.label}</span>
                        <strong>{item.value}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="project-showcase-tabs" role="tablist" aria-label="Project detail">
                    {[
                      { id: "overview", label: "Overview" },
                      { id: "features", label: "Features" },
                      { id: "process", label: "Process" },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        className={activeDetailTab === tab.id ? "is-active" : ""}
                        onClick={() => setActiveDetailTab(tab.id)}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="project-showcase-panel">
                    {activeDetailTab === "overview" && (
                      <div className="project-showcase-overview">
                        <div>
                          <div className="project-showcase-label">
                            <FaBullseye />
                            Objective
                          </div>
                          <p>{selectedDetails?.objective}</p>
                        </div>
                        <div>
                          <div className="project-showcase-label">
                            <FaLayerGroup />
                            Challenge
                          </div>
                          <p>{selectedDetails?.challenge}</p>
                        </div>
                        <div>
                          <div className="project-showcase-label">
                            <FaCode />
                            Solution
                          </div>
                          <p>{selectedDetails?.solution}</p>
                        </div>
                        <div className="project-showcase-impact">
                          <div className="project-showcase-label">
                            <FaCamera />
                            Impact
                          </div>
                          <p>{selectedProject.impact}</p>
                        </div>
                      </div>
                    )}

                    {activeDetailTab === "features" && (
                      <div className="project-showcase-feature-grid">
                        <div>
                          <div className="project-showcase-label">
                            <FaCheckCircle />
                            Yang dikerjakan
                          </div>
                          <div className="project-showcase-list">
                            {selectedDetails?.features.map((item) => (
                              <p key={item}>{item}</p>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="project-showcase-label">
                            <FaDatabase />
                            Highlight
                          </div>
                          <div className="project-showcase-highlight">
                            {selectedDetails?.highlights.map((item) => (
                              <span key={item}>{item}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeDetailTab === "process" && (
                      <div className="project-showcase-process">
                        {selectedDetails?.process.map((item, index) => (
                          <div key={item}>
                            <span>{String(index + 1).padStart(2, "0")}</span>
                            <p>{item}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProject && isPhotoViewerOpen && activePhoto && (
          <motion.div
            className="project-photo-viewer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePhotoViewer}
          >
            <motion.div
              className="project-photo-viewer"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="project-photo-viewer-toolbar">
                <span>
                  {String(activePhotoIndex + 1).padStart(2, "0")} /{" "}
                  {String(selectedProjectPhotos.length).padStart(2, "0")}
                </span>
                <div className="project-photo-viewer-actions">
                  <button
                    type="button"
                    onClick={zoomPhotoOut}
                    disabled={photoZoom <= 1}
                    aria-label="Zoom out"
                  >
                    <FaSearchMinus />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotoZoom(1)}
                    aria-label="Reset zoom"
                  >
                    {Math.round(photoZoom * 100)}%
                  </button>
                  <button
                    type="button"
                    onClick={zoomPhotoIn}
                    disabled={photoZoom >= 3}
                    aria-label="Zoom in"
                  >
                    <FaSearchPlus />
                  </button>
                  <button
                    type="button"
                    onClick={closePhotoViewer}
                    aria-label="Tutup gambar ukuran penuh"
                  >
                    <FaTimes />
                  </button>
                </div>
              </div>

              <div className="project-photo-viewer-frame">
                <img
                  src={activePhoto.src}
                  alt={`${selectedProject.title} ${activePhoto.label}`}
                  style={{
                    width: `${photoZoom * 100}%`,
                    maxWidth: `${photoZoom * 100}%`,
                    maxHeight: photoZoom === 1 ? "100%" : "none",
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
