import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane, FaArrowRight, FaMapMarkerAlt, FaClock, FaBriefcase, FaWhatsapp, FaInstagram } from "react-icons/fa";

const socials = [
  {
    icon: FaEnvelope,
    href: "mailto:imamwardana0@gmail.com",
    label: "Email",
    hoverLabel: "imamwardana0@gmail.com"
  },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/imam-wardana-9a8153241?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    label: "LinkedIn",
    hoverLabel: "@imamwardana"
  },
  {
    icon: FaGithub,
    href: "https://github.com/imamwardana",
    label: "GitHub",
    hoverLabel: "@imamwardana"
  },
  {
    icon: FaWhatsapp,
    href: "https://wa.me/6281390702714",
    label: "WhatsApp",
    hoverLabel: "+62 8139-0702-714"
  },
];

const contactDetails = [
  {
    icon: FaBriefcase,
    label: "Availability",
    value: "Open for freelance & full-time"
  },
  {
    icon: FaMapMarkerAlt,
    label: "Location",
    value: "Open to work in any city"
  },
  {
    icon: FaClock,
    label: "Response",
    value: "Replies within 24 hours"
  }
];

function Contact() {
  return (
    <section id="contact" className="px-6 py-24 md:py-28">
      <div className="section-shell hero-shell contact-center">
        <p className="contact-eyebrow">WHAT'S NEXT?</p>

        <h2 className="contact-title">
          Get In Touch
        </h2>

        <p className="contact-description">
          Saya terbuka untuk peluang baru, kolaborasi proyek, atau peran di tim yang membutuhkan developer full stack, backend, dan support sistem yang rapi, cepat, serta dapat diandalkan.
        </p>

        <div className="contact-detail-grid" aria-label="Contact details">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="contact-detail-card glass-card">
                <div className="contact-detail-icon">
                  <Icon />
                </div>
                <div className="contact-detail-copy">
                  <span className="contact-detail-label">{item.label}</span>
                  <span className="contact-detail-value">{item.value}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="contact-socials" aria-label="Social links">
          {socials.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="contact-social-wrapper">
                <a
                  href={item.href}
                  target={item.label === "Email" ? "_self" : "_blank"}
                  rel={item.label === "Email" ? undefined : "noreferrer"}
                  className="contact-social-link"
                  aria-label={item.label}
                >
                  <span className="contact-social-label">{item.label}</span>
                  <Icon className="contact-social-icon" />
                </a>
                <span className="contact-social-tooltip">{item.hoverLabel}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Contact;
