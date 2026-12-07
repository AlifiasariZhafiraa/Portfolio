import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Asterisk, ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import "./Project.css";

function Project() {
  return (
    <section className="projects-page">
      <Link to="/" className="back-home">
        <ArrowLeft size={15} strokeWidth={2} />
        Back to Home
      </Link>

      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="projects-eyebrow">
          <Asterisk
            size={15}
            strokeWidth={2.5}
            className="projects-inline-icon"
          />
          PORTFOLIO
        </span>

        <h1>
          Things I've <span>Built.</span>
        </h1>

        <p>
          A collection of projects, experiments, and digital solutions that
          reflect my journey in software development and data analytics.
        </p>
      </motion.div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
          >
            <Link to={`/projects/${project.id}`} className="project-card-link">
              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.shortTitle}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <span className="project-image-number">{project.number}</span>

                <span className="project-view">
                  VIEW PROJECT
                  <ArrowUpRight size={14} strokeWidth={2} />
                </span>
              </div>

              <div className="project-card-content">
                <span className="project-category">{project.category}</span>

                <h2>{project.shortTitle}</h2>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Project;
