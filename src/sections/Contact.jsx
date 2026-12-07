import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Asterisk, ArrowUpRight, ArrowRight } from "lucide-react";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-glow"></div>

      <motion.div
        className="contact-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="contact-eyebrow">
          <Asterisk
            size={15}
            strokeWidth={2.5}
            className="contact-inline-icon"
          />
          LET'S CONNECT
        </span>

        <h2>
          Let's Create
          <br />
          Something <span>Great.</span>
        </h2>

        <p>
          I'm always open to discussing new projects, creative ideas, or
          opportunities to collaborate. Feel free to reach out!
        </p>

        <div className="contact-actions">
          <a
            href="mailto:alifiasarizhafira@gmail.com"
            className="contact-button"
          >
            Get In Touch
            <ArrowUpRight size={16} strokeWidth={2} />
          </a>

          <Link to="/projects" className="contact-project-link">
            See My Projects
            <ArrowRight size={15} strokeWidth={2} />
          </Link>
        </div>

        <div className="contact-socials">
          <a
            href="mailto:alifiasarizhafira@gmail.com"
            aria-label="Gmail"
            title="Gmail"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M2.5 6.8v11.1c0 .9.7 1.6 1.6 1.6h1.7V9.1L12 14l6.2-4.9v10.4h1.7c.9 0 1.6-.7 1.6-1.6V6.8c0-1.4-1.6-2.2-2.7-1.3L12 10.4 5.2 5.5C4.1 4.6 2.5 5.4 2.5 6.8Z"
              />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/alifiasari-zhafira-hendriyetty-esmono-31492b210/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M5.2 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM3.7 8.5h3v11.8h-3V8.5Zm5.1 0h2.9v1.6h.1a3.2 3.2 0 0 1 2.9-1.8c3.1 0 3.7 2 3.7 4.6v7.4h-3v-6.6c0-1.6 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v6.7h-3V8.5Z"
              />
            </svg>
          </a>

          <a
            href="https://github.com/AlifiasariZhafiraa"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.8 2.2 3.3 1.7.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.6-2.7 5.6-5.3 5.9.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z"
              />
            </svg>
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;
