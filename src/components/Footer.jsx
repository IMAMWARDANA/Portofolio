function Footer() {
  return (
    <footer className="footer-section px-6 py-8">
      <div className="section-shell">
        <div className="footer-panel">
          <div className="footer-grid">
            <div className="footer-brand">
              <span className="section-kicker">Imam Wardana</span>
              <h3 className="footer-title">Software Developer</h3>
              <p className="footer-copy">
                Building practical web experiences with clear architecture, strong backend logic,
                and a focus on performance and reliability.
              </p>
            </div>

            <div className="footer-links">
              <span className="footer-label">Navigate</span>
              <a href="#about">About</a>
              <a href="#experience">Experience</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
            </div>

            <div className="footer-links">
              <span className="footer-label">Contact</span>
              <a href="mailto:imamwardana.dev@gmail.com">imamwardana.dev@gmail.com</a>
              <a href="https://www.linkedin.com/in/imamwardana" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://github.com/imamwardana" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Imam Wardana</span>
            <span>Available for freelance, remote, and full-time opportunities</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
