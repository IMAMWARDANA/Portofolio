import { motion } from "framer-motion";
import {
  SiAstro,
  SiFigma,
  SiGit,
  SiGo,
  SiJavascript,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpenjdk,
  SiDart,
  SiFlutter,
  SiPhp,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiTrello,
  SiTypescript
} from "react-icons/si";
import {
  FaCode,
  FaDatabase,
  FaLaptopCode,
  FaProjectDiagram,
  FaSitemap,
  FaTasks,
  FaTools,
  FaUsers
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

const skillGroups = [
  {
    category: "Full Stack",
    summary: "Menghubungkan frontend, backend, dan data untuk membangun aplikasi yang terintegrasi dan siap dipakai.",
    accent: "from-emerald-500/30 to-cyan-400/20",
    icon: SiReact,
skills: [
  { name: "Laravel", icon: SiLaravel },
  { name: "React.js", icon: SiReact },
  { name: "React Native", icon: SiReact },
  { name: "Astro", icon: SiAstro },
  { name: "Go", icon: SiGo },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "PHP", icon: SiPhp },
  { name: "Java", icon: SiOpenjdk },
  { name: "Dart", icon: SiDart }
]  },
  {
    category: "Frontend",
    summary: "Membuat antarmuka web yang cepat, jelas, dan nyaman digunakan untuk kebutuhan bisnis dan pengguna.",
    accent: "from-cyan-500/30 to-sky-400/20",
    icon: SiReact,
    skills: [
      { name: "Astro", icon: SiAstro },
      { name: "React.js", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "UI Integration", icon: FaLaptopCode }
    ]
  },
  {
    category: "Backend",
    summary: "Mengatur logika bisnis, data, dan service agar aplikasi tetap stabil serta mudah dikembangkan.",
    accent: "from-rose-500/30 to-orange-400/20",
    icon: SiLaravel,
    skills: [
      { name: "Go", icon: SiGo },
      { name: "Laravel", icon: SiLaravel },
      { name: "PHP", icon: SiPhp },
      { name: "Java", icon: SiOpenjdk },
      { name: "REST API", icon: SiPostman },
      { name: "MVC", icon: FaCode }
    ]
  },
  {
    category: "Database",
    summary: "Menata struktur data, query, dan integritas informasi agar aplikasi lebih konsisten.",
    accent: "from-amber-500/30 to-orange-300/20",
    icon: SiMysql,
    skills: [
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Query Optimization", icon: FaDatabase },
      { name: "Schema Design", icon: FaDatabase }
    ]
  },
  {
    category: "System Analysis",
    summary: "Menganalisis kebutuhan, memetakan proses, dan merancang alur sistem sebelum masuk tahap implementasi.",
    accent: "from-lime-500/30 to-emerald-400/20",
    icon: FaProjectDiagram,
    skills: [
      { name: "ERD", icon: FaDatabase },
      { name: "BPMN", icon: FaProjectDiagram },
      { name: "Use Case Diagram", icon: FaUsers },
      { name: "Flowchart", icon: FaSitemap },
      { name: "Figma Mockup", icon: SiFigma },
      { name: "Requirement Analysis", icon: FaTasks },
      { name: "Business Process Mapping", icon: FaProjectDiagram }
    ]
  },
  {
    category: "Tools",
    summary: "Alat yang saya gunakan untuk pengembangan, testing, dan kolaborasi tim.",
    accent: "from-violet-500/30 to-fuchsia-400/20",
    icon: SiPostman,
    skills: [
      { name: "VS Code", icon: FaLaptopCode },
      { name: "Figma", icon: SiFigma },
      { name: "Git & GitHub", icon: SiGit },
      { name: "Postman", icon: SiPostman },
      { name: "Trello", icon: SiTrello },
      { name: "XAMPP", icon: FaTools },
      { name: "Flutter SDK", icon: SiFlutter }
    ]
  },
  {
    category: "Methodology",
    summary: "Metode dan pendekatan yang saya pakai untuk kerja tim yang teratur dan hasil yang berkualitas.",
    accent: "from-sky-500/30 to-indigo-400/20",
    icon: FaUsers,
    skills: [
      { name: "RESTful API", icon: SiPostman },
      { name: "OOP", icon: FaCode },
      { name: "Agile/Scrum", icon: FaUsers },
      { name: "Debugging", icon: FaCode }
    ]
  }
];

function Skills() {
  return (
    <section id="skills" className="px-6 py-20 md:py-24">
      <div className="section-shell hero-shell space-y-8">
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.35 }}
  variants={fadeUp}
  className="about-heading"
>
  <span className="section-kicker">Skills</span>

  <div className="about-heading-grid">
    <h2 className="section-title">
      Tech stack dan konsep yang saya gunakan dalam pengembangan aplikasi.
    </h2>

    <p className="section-copy about-heading-copy">
      Kemampuan teknis saya mencakup analisis kebutuhan, perancangan sistem,
      pengembangan frontend, backend, database, tools kolaborasi, dan konsep
      dasar software engineering.
    </p>
  </div>
</motion.div>
        <div className="skill-groups-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="skill-group-card glass-card"
              >
                <div className="skill-group-top">
                  <span className="skill-card-number">0{index + 1}</span>
                  <div className={`skill-group-icon ${group.accent}`}>
                    <Icon className="skill-group-icon-inner" />
                  </div>
                  <div>
                    <span className="skill-group-title">{group.category}</span>
                    <span className="skill-group-subtitle">Focus area</span>
                  </div>
                </div>

                <p className="skill-group-summary">{group.summary}</p>

                <div className="skill-pill-grid">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <span key={skill.name} className="skill-pill">
                        <SkillIcon className="skill-pill-icon" />
                        <span>{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
