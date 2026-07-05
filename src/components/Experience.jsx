import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, ease: "easeOut" }
  })
};

const experiences = [
  {
    period: "November 2025 – April 2026",
    title: "Asisten Pengembang Sistem dan Aplikasi Digital",
    place: "Badan Kepegawaian Negara – MagangHub Kemnaker",
    logo: "BKN",
    summary:
      "Mengembangkan proyek web Assessment Center menggunakan Astro, Go, dan TypeScript, serta berkontribusi sebagai asisten pengembang sistem dan aplikasi digital di lingkungan magang pemerintah.",
    points: [
      "Mengembangkan proyek web Assessment Center dengan framework Astro untuk antarmuka yang modular dan cepat.",
      "Membangun dan memelihara backend menggunakan Go untuk mendukung operasional sistem dan integrasi data.",
      "Menggunakan TypeScript untuk pengembangan logika aplikasi yang lebih terstruktur dan aman.",
      "Berperan sebagai asisten pengembang sistem dan aplikasi digital dalam mendukung proses pengembangan, pengujian, dan pemeliharaan aplikasi."
    ]
  },
  {
    period: "Juli – Desember 2024",
    title: "Full Stack Developer",
    place: "PT Nakula Sadewa Indonesia Corp – Malang",
    logo: "NS",
    summary:
      "Mengembangkan dan memelihara aplikasi web menggunakan PHP (Laravel) di backend dan JavaScript (React.js) di frontend, serta mendukung proses integrasi data melalui RESTful API.",
    points: [
      "Mengembangkan dan memelihara aplikasi web dengan Laravel di sisi backend dan React.js di sisi frontend.",
      "Merancang serta mengimplementasikan RESTful API untuk integrasi antara frontend dan backend.",
      "Berkontribusi dalam perancangan database MySQL, termasuk query, optimasi performa, dan debugging bug pada aplikasi yang sudah berjalan.",
      "Berkolaborasi dalam code review, Git, Trello, dan daily stand-up untuk pengembangan fitur baru."
    ]
  },
  {
    period: "Februari – Juni 2024",
    title: "Web dan Digital Marketing",
    place: "PT Arkatama Multi Solusindo – Malang",
    logo: "AM",
    summary:
      "Bertanggung jawab pada riset audiens, content marketing, website WordPress, serta penyusunan pitch deck kampanye digital berbasis data.",
    points: [
      "Mengumpulkan dan menganalisis data audiens, kompetitor, keyword, dan hashtag untuk mendukung strategi digital.",
      "Membuat dan mengelola website menggunakan WordPress.",
      "Membuat dan mempresentasikan pitch deck kampanye digital berdasarkan riset pasar dan platform.",
      "Melakukan riset platform serta memproduksi konten marketing berbasis data."
    ]
  },
  {
    period: "2021 – 2025",
    title: "Mahasiswa / Pengembang Aplikasi",
    place: "Politeknik Negeri Banyuwangi",
    logo: "PNB",
    summary:
      "Menjalani proses pendidikan di bidang Teknologi Rekayasa Perangkat Lunak dengan fokus pada analisis kebutuhan, desain sistem, dan pengembangan aplikasi menggunakan PHP dan Java.",
    points: [
      "Menerapkan metode pengembangan perangkat lunak terstruktur dalam berbagai proyek tim dan individu.",
      "Mengembangkan aplikasi web dan mobile sebagai bagian dari kegiatan akademik dan proyek pengembangan perangkat lunak.",
      "Memiliki dasar yang kuat pada OOP, MVC, database, dan problem solving dalam pengembangan aplikasi."
    ]
  }
];

function Experience() {
  return (
    <section id="experience" className="px-6 py-20 md:py-24">
      <div className="section-shell hero-shell space-y-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeUp}
          className="about-heading"
        >
          <span className="section-kicker">Experience</span>
          <div className="about-heading-grid">
            <h2 className="section-title">
              Pengalaman magang dan kontribusi profesional yang paling relevan.
            </h2>
            <p className="section-copy about-heading-copy">
              Setiap pengalaman menunjukkan peran, tanggung jawab, dan kontribusi saya dalam pengembangan aplikasi, pengelolaan website, serta kerja berbasis data.
            </p>
          </div>
        </motion.div>

        <div className="experience-list">
          {experiences.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08 }}
              className="experience-item"
            >
              <div className="experience-track" aria-hidden="true" />

              <div className="experience-badge" aria-hidden="true">
                <span className="experience-badge-ring" />
                <span className="experience-badge-text">{item.logo}</span>
              </div>

              <div className="experience-content">
                <div className="text-sm uppercase tracking-[0.24em] text-cyan-300/90">
                  {item.period}
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm tracking-[0.18em] text-slate-400 uppercase">
                  {item.place}
                </p>
                <p className="section-copy mt-5  text-base md:text-[1.03rem]">
                  {item.summary}
                </p>

                <div className="mt-6 space-y-4">
                  {item.points.map((point) => (
                    <div key={point} className="experience-point">
                      <span className="experience-point-rail" />
                      <p className="section-copy text-sm md:text-base">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
