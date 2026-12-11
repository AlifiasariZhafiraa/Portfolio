import { motion } from "motion/react";
import { Asterisk } from "lucide-react";
import "./Experience.css";

const experiences = [
  {
    number: "01",
    position: "Fullstack Developer Intern",
    company: "PT Temprina Media Grafika",
    period: "Apr 2025 – Jun 2025",
    location: "Surabaya, Indonesia",
    description:
      "Developed a sales analytics dashboard website to monitor costs, sales, and profits over selected periods. Also conducted website testing to evaluate application functionality.",
    skills: [
      "Fullstack Development",
      "Data Analysis",
      "Data Visualization",
      "Dashboard Development",
      "Software Testing",
    ],
  },
  {
    number: "02",
    position: "Independent Study – Data Analytics & Gen AI",
    company: "RevoU Tech Academy | Kampus Merdeka Batch SEP'24",
    period: "Sep 2024 – Dec 2024",
    location: "Indonesia",
    description:
      "Participated in the Kampus Merdeka Independent Study program, focusing on Data Analytics, Generative AI, and Career Development. Gained practical experience in data analysis, data cleaning, and data visualization.",
    skills: [
      "Data Analytics",
      "Data Cleaning",
      "Data Visualization",
      "Generative AI",
      "Career Development",
    ],
  },
  {
    number: "03",
    position: "Software Developer Intern",
    company: "PT Global Intermedia Nusantara",
    period: "Jul 2021 – Sep 2021",
    location: "Yogyakarta, Indonesia",
    description:
      "Developed a virtual reality web project about the Philosophical Axis of Yogyakarta, combining web technologies and interactive 3D visualization.",
    skills: [
      "Web Development",
      "React.js",
      "JavaScript",
      "HTML",
      "CSS",
      "3D Visualization",
    ],
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <motion.div
        className="experience-header"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="experience-eyebrow">
          <Asterisk
            size={15}
            strokeWidth={2.5}
            className="experience-inline-icon"
          />
          CAREER PATHWAY
        </span>

        <h2>
          <span>Experience.</span>
        </h2>

        <p>
          Hands-on experience in software development, data analytics, and
          building digital solutions through industry internships.
        </p>
      </motion.div>

      <div className="experience-list">
        {experiences.map((item, index) => (
          <motion.article
            className="experience-card"
            key={item.number}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
          >
            <div className="experience-number">{item.number}</div>

            <div className="experience-content">
              <div className="experience-meta">
                <span>{item.period}</span>
                <span>{item.location}</span>
              </div>

              <h3>{item.position}</h3>
              <h4>{item.company}</h4>

              <p className="experience-description">{item.description}</p>

              <div className="experience-skills">
                {item.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
