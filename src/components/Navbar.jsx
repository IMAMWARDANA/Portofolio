import { useEffect, useState } from "react";
import profile from "../assets/profile.png";

function Navbar() {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "certificates", label: "Certificates" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const updateActiveSection = () => {
      const viewportCenter = window.scrollY + window.innerHeight / 2;

      let currentSection = "home";

      for (const item of navItems) {
        const section = document.getElementById(item.id);

        if (section) {
          const top = section.offsetTop;
          const bottom = top + section.offsetHeight;

          if (viewportCenter >= top && viewportCenter < bottom) {
            currentSection = item.id;
            break;
          }
        }
      }

      setActiveSection(currentSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <nav className="top-nav fixed inset-x-0 top-0 z-50">
      <div className="section-shell py-4">
        <div className="navbar-shell">
          <a href="#home" className="navbar-brand">
            <span className="navbar-mark">
              <img src={profile} alt="Imam Wardana" className="navbar-mark-image" />
            </span>
            <span className="navbar-brand-copy">
              <span className="navbar-name">IMAM WARDANA</span>
              <span className="navbar-role">Software Developer</span>
            </span>
          </a>

          <div className="navbar-center hidden md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                className={`nav-link ${activeSection === item.id ? "is-active" : ""}`}
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="navbar-right">
            <span className="navbar-status hidden sm:inline-flex" aria-label="Open for work">
              <span className="navbar-status-dot" />
              <span className="navbar-status-text">Open for work</span>
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
