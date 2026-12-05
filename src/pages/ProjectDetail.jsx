import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { projects } from "../data/projects";
import "./ProjectDetail.css";

function ProjectDetail() {
  const { projectId } = useParams();

  const project = projects.find((item) => item.id === projectId);

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    setCurrentImage(0);
  }, [projectId]);

  if (!project) {
    return (
      <section className="project-detail-page">
        <h1>Project Not Found</h1>
        <Link to="/projects">← Back to Projects</Link>
      </section>
    );
  }

  const gallery = project.gallery?.length ? project.gallery : [project.image];

  const nextImage = () => {
    setCurrentImage((current) => (current + 1) % gallery.length);
  };

  const prevImage = () => {
    setCurrentImage(
      (current) => (current - 1 + gallery.length) % gallery.length,
    );
  };

  const imageCaption =
    project.galleryCaptions?.[currentImage] ||
    `Project Preview ${String(currentImage + 1).padStart(2, "0")}`;

  return (
    <section className="project-detail-page">
      <Link to="/projects" className="back-projects">
        ← Back to Projects
      </Link>

      <motion.div
        className="project-detail-content"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="project-detail-eyebrow">
          {project.number} / {project.category}
        </span>

        <h1>
          {project.shortTitle}
          <span>.</span>
        </h1>

        <div className="project-detail-meta">
          <span>YEAR: {project.year}</span>
          <span>TYPE: {project.category}</span>
        </div>

        {/* PROJECT GALLERY */}
        <div className="project-gallery">
          <div className="project-gallery-header">
            <h2>
              Project <span>Preview.</span>
            </h2>

            <span className="gallery-counter">
              {String(currentImage + 1).padStart(2, "0")} /{" "}
              {String(gallery.length).padStart(2, "0")}
            </span>
          </div>

          <div className="gallery-frame">
            <motion.img
              key={`${project.id}-${currentImage}`}
              src={gallery[currentImage]}
              alt={`${project.shortTitle} - ${imageCaption}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              draggable="false"
            />

            {gallery.length > 1 && (
              <>
                <button
                  className="gallery-arrow gallery-prev"
                  onClick={prevImage}
                  aria-label="Previous image"
                >
                  &#8592;
                </button>

                <button
                  className="gallery-arrow gallery-next"
                  onClick={nextImage}
                  aria-label="Next image"
                >
                  &#8594;
                </button>
              </>
            )}
          </div>

          <div className="gallery-footer">
            <div className="gallery-caption">
              <span className="gallery-dot"></span>
              <p>{imageCaption}</p>
            </div>

            <div className="gallery-indicators">
              {gallery.map((image, index) => (
                <button
                  key={image}
                  className={`gallery-indicator ${
                    currentImage === index ? "active" : ""
                  }`}
                  onClick={() => setCurrentImage(index)}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="project-detail-section">
          <h2>
            Project <span>Overview.</span>
          </h2>
          <p>{project.overview}</p>
        </div>

        <div className="project-detail-section">
          <h2>
            The <span>Challenge.</span>
          </h2>
          <p>{project.challenge}</p>
        </div>

        <div className="project-detail-section">
          <h2>
            My <span>Approach.</span>
          </h2>
          <p>{project.solution}</p>
        </div>

        <div className="project-detail-section">
          <h2>
            Key <span>Features.</span>
          </h2>

          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="project-detail-section">
          <h2>
            Technologies <span>Used.</span>
          </h2>

          <div className="project-detail-tech">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>

        <div className="project-detail-section">
          <h2>
            Project <span>Outcome.</span>
          </h2>
          <p>{project.results}</p>
        </div>

        <div className="project-detail-actions">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          )}

          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              Live Demo ↗
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
}

export default ProjectDetail;
