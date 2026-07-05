import { motion } from "framer-motion";
import { useState } from "react";
import { FaArrowRight, FaEnvelope } from "react-icons/fa";
import profile from "../assets/profile.png";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.7, ease: "easeOut" }
  })
};

const missions = [
  {
    title: "Problem Solver",
    kicker: "Analisis / Logika / Implementasi",
    copy:
      "Menerjemahkan kebutuhan pengguna menjadi alur sistem, fitur, dan solusi teknis yang dapat digunakan dengan jelas.",
    badge: "01"
  },
  {
    title: "Application Builder",
    kicker: "Web / Mobile / API",
    copy:
      "Membangun aplikasi dari sisi antarmuka, backend, integrasi data, hingga pengujian alur kerja aplikasi.",
    badge: "02"
  },
  {
    title: "Team Ready",
    kicker: "Komunikasi / Git / Review",
    copy:
      "Terbiasa bekerja terstruktur, melaporkan progres, menerima masukan, dan menjaga kualitas pekerjaan dalam tim.",
    badge: "03"
  }
];

const highlights = [
  {
    value: "Web",
    label: "Application",
    detail: "Frontend, backend, dan integrasi"
  },
  {
    value: "API",
    label: "Backend & API",
    detail: "Service, data, dan debugging"
  },
  {
    value: "Team",
    label: "Collaboration",
    detail: "Git, review, dan komunikasi"
  }
];

const focusItems = [
  "Mengubah kebutuhan menjadi rancangan fitur",
  "Membangun alur aplikasi yang mudah dipakai",
  "Menjaga integrasi data tetap konsisten",
  "Melakukan debugging secara teliti"
];

function MissionBoard() {
  const [active, setActive] = useState(missions[0]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 36, scale: 0.98 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="mission-stage"
      onMouseLeave={() => setActive(missions[0])}
    >
      <div className="mission-ring" />
      <div className="mission-board glass-card">
        <div className="mission-board-header">
          <span className="section-kicker">Profile Snapshot</span>
          <span className="mission-board-tag">Software Development</span>
        </div>

        <div className="mission-board-main">
          <div className="mission-board-orb">
            <div className="mission-board-orb-inner">
              <img src={profile} alt="Imam Wardana" className="mission-board-orb-image" />
            </div>
          </div>

          <div className="mission-board-copy">
            <p className="mission-board-kicker">{active.kicker}</p>
            <h3 className="mission-board-title">{active.title}</h3>
            <p className="section-copy mt-4 text-base md:text-lg">
              {active.copy}
            </p>
          </div>
        </div>

        <div className="mission-grid">
          {missions.map((item) => (
            <button
              key={item.title}
              type="button"
              onMouseEnter={() => setActive(item)}
              onFocus={() => setActive(item)}
              className={`mission-chip ${active.title === item.title ? "is-active" : ""}`}
            >
              <span className="mission-chip-badge">{item.badge}</span>
              <span className="mission-chip-text">{item.title}</span>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section id="home" className="px-6 pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="section-shell hero-shell">

        {/* ===== Full Width Heading ===== */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-14 space-y-6"
        >
          <div className="section-kicker w-fit">
            Open to software development opportunities
          </div>

          <h1 className="hero-title text-5xl font-semibold leading-tight md:text-5xl">
Membangun solusi digital melalui pengembangan aplikasi web dan mobile yang modern, terstruktur, dan berorientasi pada kebutuhan pengguna.          </h1>
        </motion.div>

        {/* ===== Grid 2 Kolom ===== */}
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">

          {/* LEFT */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="hero-copy space-y-8 text-left"
          >
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/90">
                Imam Wardana / Software Developer
              </p>

              <p className="hero-description text-lg text-slate-300/90 md:text-xl">
                Saya berfokus pada pengembangan software yang terstruktur:
                memahami kebutuhan, merancang solusi, menulis kode,
                menghubungkan data, dan memperbaiki masalah sampai aplikasi
                siap digunakan.
              </p>
            </div>

            <div className="hero-focus-panel glass-card">
              <p className="hero-focus-title">Area kontribusi utama</p>

              <div className="hero-focus-grid">
                {focusItems.map((item) => (
                  <span key={item} className="hero-focus-item">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a className="btn-primary" href="#projects">
                Lihat Proyek
                <FaArrowRight />
              </a>

              <a className="btn-secondary" href="#contact">
                <FaEnvelope />
                Hubungi Saya
              </a>
            </div>

            <div className="hero-stats grid max-w-2xl grid-cols-3 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="glass-card hero-stat-card text-left"
                >
                  <div className="text-2xl font-semibold text-white">
                    {item.value}
                  </div>

                  <div className="mt-1 text-sm font-semibold text-slate-300">
                    {item.label}
                  </div>

                  <div className="mt-2 text-xs leading-relaxed text-slate-500">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT */}
          <div className="hero-vision-wrap">
            <MissionBoard />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
