import { motion } from "motion/react";
import { Asterisk, MapPin, Sigma, BookOpen } from "lucide-react";

import logoUpn from "../assets/logo-upn.png";
import "./Education.css";

const academicAreas = [
  "BACKEND DEVELOPMENT",
  "FRONTEND DEVELOPMENT",
  "DATA ANALYTICS",
];

function Education() {
  const isMobile = window.matchMedia("(max-width: 680px)").matches;
  return (
    <section className="education-section" id="about">
      {/* HEADER */}
      <motion.div
        className="education-header"
        initial={{ opacity: 0, y: isMobile ? 0 : 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, delay: isMobile ? 0 : 0 }}
      >
        <span className="education-eyebrow">
          <Asterisk className="edu-inline-icon" size={15} />
          ACADEMIC
        </span>

        <h2>Education</h2>

        <p>
          Grounded in information systems, combining analytical thinking,
          technology, and digital problem-solving to create meaningful
          solutions.
        </p>
      </motion.div>

      {/* BENTO GRID */}
      <div className="education-grid">
        {/* UNIVERSITY CARD */}
        <motion.div
          className="edu-card university-card"
          initial={{ opacity: 0, y: isMobile ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: isMobile ? 0 : 0 }}
        >
          <div className="university-logo">
            <img src={logoUpn} alt="Logo UPN Veteran Jawa Timur" />
          </div>

          <div className="university-content">
            <span className="edu-label">
              <MapPin className="edu-inline-icon" size={14} />
              SURABAYA, INDONESIA
            </span>

            <h3>
              Universitas Pembangunan Nasional
              <br />
              "Veteran" Jawa Timur
            </h3>

            <p className="university-degree">Bachelor of Information Systems</p>

            <p className="university-faculty">
              Undergraduate Program · Information Systems
            </p>

            <div className="edu-tags">
              {academicAreas.slice(0, 3).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CUMULATIVE GPA CARD */}
        <motion.div
          className="edu-card degree-card"
          initial={{ opacity: 0, y: isMobile ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: isMobile ? 0 : 0 }}
        >
          <div className="edu-card-top">
            <span className="edu-label">CUMULATIVE GPA</span>
            <span className="edu-symbol">
              <Sigma size={23} strokeWidth={1.8} />
            </span>
          </div>

          <div className="gpa-display">
            <span className="gpa-score">3.81</span>
            <span className="gpa-total">/ 4.00</span>
          </div>

          <div className="gpa-progress">
            <div className="gpa-progress-fill"></div>
          </div>

          <p className="gpa-caption">
            Evaluated across 144+ curriculum semester credits
          </p>
        </motion.div>

        {/* GRADUATION CARD */}
        <motion.div
          className="edu-card small-edu-card"
          initial={{ opacity: 0, y: isMobile ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: isMobile ? 0 : 0 }}
        >
          <span className="edu-label">
            <Asterisk className="edu-inline-icon" size={15} />
            GRADUATION
          </span>

          <h3>2026</h3>

          <span className="edu-status">
            <span className="edu-status-dot"></span>
            Graduated
          </span>
        </motion.div>

        {/* ACADEMIC FOCUS CARD */}
        <motion.div
          className="edu-card small-edu-card"
          initial={{ opacity: 0, y: isMobile ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: isMobile ? 0 : 0 }}
        >
          <span className="edu-label">
            <Asterisk className="edu-inline-icon" size={15} />
            ACADEMIC BACKDROUND
          </span>

          <h3>Information Systems</h3>
          <p>Technology · Business · Digital Solutions</p>
        </motion.div>

        {/* TECHNICAL FOCUS CARD */}
        <motion.div
          className="edu-card small-edu-card"
          initial={{ opacity: 0, y: isMobile ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: isMobile ? 0 : 0 }}
        >
          <span className="edu-label">
            <Asterisk className="edu-inline-icon" size={15} />
            CORE KNOWLEDGE
          </span>

          <h3>Development & Data</h3>
          <p>Programming · Analytics · System Development</p>
        </motion.div>

        {/* THESIS CARD */}
        <motion.div
          className="edu-card thesis-card"
          initial={{ opacity: 0, y: isMobile ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: isMobile ? 0 : 0 }}
        >
          <div className="thesis-heading">
            <div>
              <span className="edu-label">
                <BookOpen className="edu-inline-icon" size={15} />
                UNDERGRADUATE THESIS
              </span>

              <p>Final Academic Work</p>
            </div>
          </div>

          <div className="thesis-divider"></div>

          <h3>
            Decision Support System for Road Improvement Prioritization in the
            City of Surabaya Using the AHP-TOPSIS Method
          </h3>

          <p className="thesis-description">
            Developed a web-based Decision Support System using Laravel and
            MySQL to prioritize road repairs in Surabaya using the AHP-TOPSIS
            method. Implemented budget and maintenance period management to
            determine which road segments should be repaired based on priority
            rankings and annual budget availability, with report export
            functionality in Excel and PDF formats.
          </p>

          <div className="edu-tags thesis-tags">
            <span>Laravel</span>
            <span>PHP</span>
            <span>MySQL</span>
            <span>AHP</span>
            <span>TOPSIS</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Education;
