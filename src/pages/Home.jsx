import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Asterisk } from "lucide-react";

import Education from "../sections/Education";
import Skill from "../sections/Skill";
import Experience from "../sections/Experience";
import Contact from "../sections/Contact";

const MotionLink = motion.create(Link);

const skills = [
  "BACKEND DEVELOPMENT",
  "FRONTEND DEVELOPMENT",
  "DATA ANALYTICS",
];

function Home() {
  return (
    <>
      {/* HERO */}
      <main className="hero" id="home">
        <div className="hero-content">
          <motion.p
            className="hero-label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="status-dot"></span>
            INFORMATION SYSTEMS GRADUATE
          </motion.p>

          <div className="hero-heading">
            <motion.h1
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              ALIFIASARI
            </motion.h1>

            <motion.h1
              className="accent-name"
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              ZHAFIRA<span>.</span>
            </motion.h1>
          </div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            Interested in frontend and backend development, as well as data
            analytics and data-driven solutions. I have knowledge of JavaScript,
            PHP, HTML, CSS, Laravel, and data analysis tools. I enjoy developing
            web applications, working with data, and exploring how technology
            can solve real-world problems. I am eager to expand my skills, gain
            new experiences, and contribute to the industry.
          </motion.p>

          <motion.div
            className="hero-tags"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            <span>BACKEND DEVELOPMENT</span>
            <span>FRONTEND DEVELOPMENT</span>
            <span>Data Analytics</span>
          </motion.div>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
          >
            <MotionLink
              to="/projects"
              className="btn-primary"
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.96 }}
            >
              Explore My Work
              <ArrowUpRight size={16} strokeWidth={2} className="button-icon" />
            </MotionLink>

            <motion.a
              href="#contact"
              className="btn-secondary"
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.96 }}
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </div>

        {/* PROFILE PHOTO */}
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8, x: 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <motion.div
            className="photo-frame"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <img
              src="/foto.JPEG"
              alt="Alifiasari Zhafira"
              className="profile-photo"
            />
          </motion.div>

          <motion.div
            className="photo-caption"
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            BASED IN SURABAYA, INDONESIA
          </motion.div>
        </motion.div>
      </main>

      {/* MOVING MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {[...skills, ...skills].map((skill, index) => (
            <span key={index}>
              {skill}
              <b>
                <Asterisk size={15} strokeWidth={2.5} />
              </b>
            </span>
          ))}
        </div>
      </div>

      <Education />
      <Skill />
      <Experience />
      <Contact />

      <footer className="hero-footer">
        <span>PORTFOLIO by Alifiasari Zhafira © 2026</span>
      </footer>
    </>
  );
}

export default Home;
