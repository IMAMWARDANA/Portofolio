import { motion } from "framer-motion";
import {
  FaAward,
  FaBriefcase,
  FaBuilding,
  FaBullhorn,
  FaCode,
  FaUniversity
} from "react-icons/fa";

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
const certificates = [
  {
    title: "Sertifikasi Kompetensi Junior Programmer",
    issuer: "BNSP - LSP Politeknik Negeri Banyuwangi",
    year: "12 Desember 2024",
    type: "Programming",
    icon: FaCode,
    summary:
      "Sertifikasi kompetensi bidang Pemrogram Muda/Junior Programmer yang mencakup implementasi antarmuka, OOP, SQL, basis data, algoritma, versioning, testing integrasi, dan dokumentasi teknis."
  },
  {
    title: "Sertifikasi Kompetensi Digital Marketing",
    issuer: "BNSP - LSP Teknologi Digital",
    year: "09 Juli 2024",
    type: "Digital Marketing",
    icon: FaBullhorn,
    summary:
      "Sertifikasi kompetensi bidang Pemasaran Digital yang mendukung kemampuan riset audiens, strategi kampanye, social media marketing, optimasi website, dan pengelolaan konten berbasis data."
  },
  {
    title: "Sertifikat MSIB - Web & Digital Marketing Developer",
    issuer: "Kampus Merdeka / PT Arkatama Multi Solusindo",
    year: "16 Februari - 30 Juni 2024",
    type: "MSIB",
    icon: FaUniversity,
    summary:
      "Sertifikat Studi Independen Bersertifikat untuk skema Web & Digital Marketing Developer dengan materi website development, SEO, social media marketing, campaign strategy, dan final project."
  },
  {
    title: "Sertifikat Praktek Magang Kerja",
    issuer: "PT Nakula Sadewa Indonesia Corp",
    year: "Juli - Desember 2024",
    type: "Internship",
    icon: FaBriefcase,
    summary:
      "Sertifikat magang sebagai Full Stack Developer dengan kontribusi pada pengembangan aplikasi web menggunakan Laravel, React.js, REST API, MySQL, debugging, dan kolaborasi tim."
  },
  {
    title: "Sertifikat MagangHub Kemnaker",
    issuer: "Badan Kepegawaian Negara / Kemnaker",
    year: "November 2025 - April 2026",
    type: "Government Internship",
    icon: FaBuilding,
    summary:
      "Sertifikat magang sebagai Asisten Pengembang Sistem dan Aplikasi Digital dengan kontribusi pada pengembangan sistem berbasis web menggunakan Astro, Go, dan TypeScript."
  }
];

function Certificates() {
  return (
    <section id="certificates" className="px-6 py-20 md:py-24">
      <div className="section-shell hero-shell space-y-8">
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.35 }}
  variants={fadeUp}
  className="about-heading"
>
  <span className="section-kicker">Certificates</span>

  <div className="about-heading-grid">
    <h2 className="section-title">
      Sertifikat yang saya miliki sebagai bukti kompetensi dan konsistensi belajar.
    </h2>

    <p className="section-copy about-heading-copy">
      Sertifikat ini mendukung latar belakang saya di bidang pemrograman,
      digital marketing, pengembangan aplikasi web, dan pengalaman magang
      profesional.
    </p>
  </div>
</motion.div>        <div className="cert-grid">
          {certificates.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="cert-card glass-card"
              >
                <div className="cert-card-top">
                  <div className="cert-badge">
                    <Icon className="cert-badge-icon" />
                  </div>
                  <span className="cert-type">{item.type}</span>
                </div>

                <div className="cert-content">
                  <h3 className="cert-title">{item.title}</h3>
                  <p className="cert-issuer">{item.issuer}</p>
                  <span className="cert-year">{item.year}</span>
                  <p className="cert-summary">{item.summary}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Certificates;
