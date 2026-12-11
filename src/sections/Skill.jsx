import { motion } from "motion/react";
import { Asterisk } from "lucide-react";
import "./Skill.css";

const capabilities = [
  {
    number: "01",
    category: "BACKEND DEVELOPMENT",
    title: "Server-Side Development",
    description:
      "Building application logic, managing databases, and developing reliable server-side systems.",
    skills: ["Laravel", "PHP", "Node.js", "MySQL", "REST API"],
  },
  {
    number: "02",
    category: "FRONTEND DEVELOPMENT",
    title: "Web Interface Development",
    description:
      "Creating responsive, interactive, and user-friendly web interfaces.",
    skills: ["React.js", "JavaScript", "HTML", "CSS"],
  },
  {
    number: "03",
    category: "DATA ANALYTICS",
    title: "Data Analysis & Visualization",
    description:
      "Exploring data, identifying patterns, and transforming information into meaningful insights.",
    skills: ["Python", "SQL", "Power BI", "Excel", "Pandas"],
  },
];

function TechnicalCapabilities() {
  return (
    <section className="capabilities-section" id="capabilities">
      <div className="capabilities-header">
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Asterisk size={15} strokeWidth={2.5} className="skill-inline-icon" />
          WHAT I DO
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Technical <span>Capabilities.</span>
        </motion.h2>

        <motion.p
          className="capabilities-description"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          A combination of technical skills and practical knowledge across
          software development and data analytics.
        </motion.p>
      </div>

      <div className="capabilities-grid">
        {capabilities.map((item, index) => (
          <motion.article
            className="capability-card"
            key={item.number}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
            whileHover={{ y: -7 }}
          >
            <div className="capability-top">
              <span className="capability-number">{item.number}</span>
              <span className="capability-symbol">
                <Asterisk size={20} strokeWidth={2} />
              </span>
            </div>

            <p className="capability-category">{item.category}</p>

            <h3>{item.title}</h3>

            <p className="capability-text">{item.description}</p>

            <div className="capability-skills">
              {item.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default TechnicalCapabilities;
