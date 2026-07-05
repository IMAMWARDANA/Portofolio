import { motion } from "framer-motion";
import {
  FaCode,
  FaDatabase,
  FaGraduationCap,
  FaLayerGroup,
  FaRocket,
  FaUsers
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, ease: "easeOut" }
  })
};

const focusCards = [
  {
    icon: FaLayerGroup,
    title: "Memahami Masalah",
    copy:
      "Saya memulai pekerjaan dengan memahami kebutuhan, konteks pengguna, dan alur proses sebelum masuk ke implementasi."
  },
  {
    icon: FaCode,
    title: "Membangun Bertahap",
    copy:
      "Saya menyusun pekerjaan menjadi bagian yang jelas agar fitur lebih mudah dikembangkan, diuji, dan diperbaiki."
  },
  {
    icon: FaDatabase,
    title: "Menjaga Alur Data",
    copy:
      "Saya memperhatikan konsistensi data, relasi antarbagian sistem, dan alur integrasi agar aplikasi berjalan stabil."
  },
  {
    icon: FaUsers,
    title: "Berkomunikasi Rapi",
    copy:
      "Saya terbiasa menyampaikan progres, mendiskusikan kendala, dan menyesuaikan pekerjaan dengan kebutuhan tim."
  }
];

const principles = [
  "Membangun fitur berdasarkan kebutuhan pengguna, bukan hanya tampilan.",
  "Menjaga struktur kode agar mudah dibaca, diuji, dan dikembangkan lagi.",
  "Mengutamakan komunikasi progres, debugging yang teliti, dan dokumentasi kerja yang jelas."
];

function About() {
  return (
    <section id="about" className="about-section px-6 py-20 md:py-24">
      <div className="section-shell hero-shell space-y-9">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeUp}
          className="about-heading"
        >
          <span className="section-kicker">About Me</span>
          <div className="about-heading-grid">
            <h2 className="section-title">
              Profil singkat tentang cara saya berpikir, belajar, dan membangun aplikasi.
            </h2>
            <p className="section-copy about-heading-copy">
              Saya terbiasa menggabungkan kemampuan analitis, ketelitian teknis, dan komunikasi yang jelas agar proses pengembangan berjalan terarah.
            </p>
          </div>
        </motion.div>

        <div className="about-overview-grid">
          <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="about-profile-card glass-card"
          >
            <div className="about-profile-top">
              <span className="about-profile-icon">
                <FaRocket />
              </span>
              <div>
                <p className="about-eyebrow">Professional Summary</p>
                <h3 className="about-card-title">Imam Wardana</h3>
              </div>
            </div>

            <p className="section-copy about-profile-copy">
              Saya adalah lulusan Sarjana Terapan Teknologi Rekayasa Perangkat Lunak dari Politeknik Negeri Banyuwangi dengan IPK 3,69. Selama kuliah, saya terbiasa mengerjakan pengembangan aplikasi dari tahap memahami kebutuhan, merancang sistem, mengimplementasikan fitur, hingga melakukan pengujian dan perbaikan.
            </p>
            <p className="section-copy about-profile-copy">
              Saya nyaman bekerja mandiri maupun dalam tim. Dalam proses development, saya berusaha menjaga komunikasi tetap jelas, memahami konteks masalah sebelum membuat solusi, dan menulis pekerjaan yang bisa dilanjutkan atau diperbaiki oleh tim lain.
            </p>
          </motion.article>

          <motion.aside
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            custom={0.08}
            className="about-identity-card glass-card"
          >
            <div className="about-identity-header">
              <span className="about-identity-mark">
                <FaGraduationCap />
              </span>
              <div>
                <p className="about-eyebrow">Education</p>
                <h3 className="about-card-title">Politeknik Negeri Banyuwangi</h3>
              </div>
            </div>
            <div className="about-identity-list">
              <div>
                <span>Program Studi</span>
                <strong>Teknologi Rekayasa Perangkat Lunak</strong>
              </div>
              <div>
                <span>Gelar</span>
                <strong>Sarjana Terapan Komputer</strong>
              </div>
              <div>
                <span>Fokus</span>
                <strong>Software Development, OOP, MVC, API, Database</strong>
              </div>
            </div>

            <div className="about-principle-box">
              <p className="about-eyebrow">Work Values</p>
              <div className="about-principle-list">
                {principles.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>

        <div className="about-focus-grid">
          {focusCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.07, duration: 0.45, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                className="about-focus-card glass-card"
              >
                <span className="about-focus-icon">
                  <Icon />
                </span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
