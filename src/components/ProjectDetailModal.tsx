import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Project } from "../data/portfolioData";
import { ProjectVisual } from "./ProjectVisual";
import { FaGithub } from "react-icons/fa6";
import {
  FiActivity,
  FiAlertCircle,
  FiArrowDown,
  FiArrowUpRight,
  FiBookOpen,
  FiCheck,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiCpu,
  FiExternalLink,
  FiGitBranch,
  FiInfo,
  FiLayers,
  FiShield,
  FiUsers,
  FiX,
} from "react-icons/fi";
import "./styles/ProjectDetailModal.css";

interface ProjectDetailModalProps {
  project: Project | null;
  projects?: Project[];
  onSelectProject?: (project: Project) => void;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  projects = [],
  onSelectProject,
  onClose,
}) => {
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveShotIndex(0);
    if (bodyRef.current) {
      bodyRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [project?.id]);

  const currentProjectIndex = project
    ? projects.findIndex((p) => p.id === project.id)
    : -1;
  const canSwitchProjects =
    Boolean(onSelectProject) &&
    projects.length > 1 &&
    currentProjectIndex !== -1;
  const prevProject = canSwitchProjects
    ? projects[(currentProjectIndex - 1 + projects.length) % projects.length]
    : null;
  const nextProject = canSwitchProjects
    ? projects[(currentProjectIndex + 1) % projects.length]
    : null;

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (
        canSwitchProjects &&
        onSelectProject &&
        event.key === "ArrowLeft" &&
        prevProject
      ) {
        onSelectProject(prevProject);
      } else if (
        canSwitchProjects &&
        onSelectProject &&
        event.key === "ArrowRight" &&
        nextProject
      ) {
        onSelectProject(nextProject);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, canSwitchProjects, onSelectProject, prevProject, nextProject]);

  if (!project) return null;

  const screenshots = project.screenshots || [];
  const hasGallery = screenshots.length > 0;
  const activeShot = hasGallery
    ? screenshots[Math.min(activeShotIndex, screenshots.length - 1)]
    : null;

  const handlePrevShot = () => {
    if (screenshots.length <= 1) return;
    setActiveShotIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const handleNextShot = () => {
    if (screenshots.length <= 1) return;
    setActiveShotIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  const modalContent = (
    <div
      className="case-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      data-testid="project-detail-modal"
    >
      <div
        className="case-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className="case-modal-header">
          <div className="case-modal-title-wrap">
            <div className="case-modal-meta-row">
              <span className="case-modal-category">{project.category}</span>
              {project.status && (
                <>
                  <span className="case-modal-dot" aria-hidden="true">
                    ·
                  </span>
                  <span
                    className={`case-modal-status ${
                      project.status === "Deployed"
                        ? "is-deployed"
                        : project.status === "Active Development"
                        ? "is-active-dev"
                        : ""
                    }`}
                  >
                    {project.status === "Deployed"
                      ? `Live Deployed${project.hostingProvider ? ` (${project.hostingProvider})` : ""}`
                      : project.status}
                  </span>
                </>
              )}
            </div>
            <h3 id="project-modal-title">{project.title}</h3>
            <p className="case-modal-subtitle">{project.subtitle}</p>
            {project.tagline && (
              <p className="case-modal-tagline">{project.tagline}</p>
            )}
          </div>
          <button
            type="button"
            className="case-modal-close"
            onClick={onClose}
            aria-label="Close project details"
            data-testid="project-modal-close-btn"
            data-cursor="disable"
          >
            <FiX />
          </button>
        </header>

        {/* Optional Project Switcher Bar for effortless cycling across BHUMI AI, HireLogix, AarogyaX & LabLens AI */}
        {canSwitchProjects && onSelectProject && prevProject && nextProject && (
          <div
            className="case-modal-switcher"
            aria-label="Switch between portfolio projects"
          >
            <button
              type="button"
              className="case-switcher-btn"
              onClick={() => onSelectProject(prevProject)}
              data-testid="modal-prev-project-btn"
              aria-label={`Previous project: ${prevProject.title}`}
              data-cursor="disable"
            >
              <FiChevronLeft />
              <span className="case-switcher-label">
                <small>Previous</small>
                <strong>{prevProject.title}</strong>
              </span>
            </button>

            <span
              className="case-switcher-index"
              data-testid="modal-project-counter"
            >
              0{currentProjectIndex + 1} / 0{projects.length}
            </span>

            <button
              type="button"
              className="case-switcher-btn case-switcher-next"
              onClick={() => onSelectProject(nextProject)}
              data-testid="modal-next-project-btn"
              aria-label={`Next project: ${nextProject.title}`}
              data-cursor="disable"
            >
              <span className="case-switcher-label">
                <small>Next</small>
                <strong>{nextProject.title}</strong>
              </span>
              <FiChevronRight />
            </button>
          </div>
        )}

        {/* Scrollable Body */}
        <div ref={bodyRef} className="case-modal-body">
          <div key={project.id} className="case-modal-body-content">
          {/* Core Principle Banner (e.g. LabLens AI) */}
          {project.corePrinciple && (
            <div className="case-principle-banner">
              <FiShield className="case-principle-icon" />
              <div>
                <span className="case-principle-label">Core Architecture Principle</span>
                <p className="case-principle-quote">{project.corePrinciple}</p>
              </div>
            </div>
          )}

          {/* Screenshot Gallery or Visual */}
          {hasGallery && activeShot ? (
            <section className="case-gallery-section" aria-label="Application screenshots">
              <div className="case-gallery-stage">
                <img
                  key={activeShot.src}
                  src={activeShot.src}
                  alt={activeShot.alt}
                  className="case-gallery-main-img"
                />
                {screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="case-gallery-nav case-gallery-prev"
                      onClick={handlePrevShot}
                      aria-label="Previous screenshot"
                      data-cursor="disable"
                    >
                      <FiChevronLeft />
                    </button>
                    <button
                      type="button"
                      className="case-gallery-nav case-gallery-next"
                      onClick={handleNextShot}
                      aria-label="Next screenshot"
                      data-cursor="disable"
                    >
                      <FiChevronRight />
                    </button>
                  </>
                )}
              </div>
              <div className="case-gallery-caption-row">
                <span className="case-gallery-caption">{activeShot.caption}</span>
                <span className="case-gallery-counter">
                  {activeShotIndex + 1} / {screenshots.length}
                </span>
              </div>
              {screenshots.length > 1 && (
                <div className="case-gallery-thumbs">
                  {screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      className={`case-gallery-thumb ${
                        idx === activeShotIndex ? "active" : ""
                      }`}
                      onClick={() => setActiveShotIndex(idx)}
                      aria-pressed={idx === activeShotIndex}
                      aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                      data-testid={`modal-thumb-${idx}`}
                      data-cursor="disable"
                    >
                      <img src={shot.src} alt={shot.caption} loading="lazy" />
                      <span>{shot.caption}</span>
                    </button>
                  ))}
                </div>
              )}
            </section>
          ) : (
            <ProjectVisual
              projectId={project.id}
              title={project.title}
              imageUrl={project.image}
              imageAlt={project.imageAlt}
              badgeText={project.visualBadgeText}
            />
          )}

          {/* Disclaimer Banner */}
          {project.disclaimer && (
            <div className="project-disclaimer-banner">
              <FiAlertCircle className="project-disclaimer-icon" />
              <span>{project.disclaimer}</span>
            </div>
          )}

          {/* Team Attribution (if collaborative) */}
          {project.teamNote && (
            <div className="case-team-note">
              <FiUsers className="case-team-icon" />
              <span>{project.teamNote}</span>
            </div>
          )}

          {/* Project Overview */}
          <section className="case-section">
            <h4>Project Overview</h4>
            <p className="case-lead-para">
              {project.detailedDescription || project.description}
            </p>
          </section>

          {/* Problem & Solution */}
          {(project.problemStatement || project.proposedSolution) && (
            <section className="case-two-col-grid">
              {project.problemStatement && (
                <div className="case-info-card">
                  <h4>Problem Statement</h4>
                  <p>{project.problemStatement}</p>
                </div>
              )}
              {project.proposedSolution && (
                <div className="case-info-card case-info-card-accent">
                  <h4>Proposed Solution</h4>
                  <p>{project.proposedSolution}</p>
                </div>
              )}
            </section>
          )}

          {/* System Architecture Diagram */}
          {project.architectureLayers && project.architectureLayers.length > 0 && (
            <section className="case-section">
              <h4>
                <FiLayers className="case-sec-icon" /> Technical Architecture
              </h4>
              {project.architectureSummary && (
                <p className="case-sub-para">{project.architectureSummary}</p>
              )}
              <div
                className="case-arch-diagram"
                data-testid="modal-architecture-diagram"
              >
                {project.architectureLayers.map((layer, idx) => (
                  <React.Fragment key={layer.label}>
                    <div className="case-arch-node">
                      <div className="case-arch-node-head">
                        <span className="case-arch-index">0{idx + 1}</span>
                        <h5>{layer.label}</h5>
                      </div>
                      <p className="case-arch-detail">{layer.detail}</p>
                      <span className="case-arch-tech">{layer.tech}</span>
                    </div>
                    {idx < project.architectureLayers!.length - 1 && (
                      <div className="case-arch-connector" aria-hidden="true">
                        <FiArrowDown />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </section>
          )}

          {/* Workflow Pipeline (e.g., LabLens Medical Report Processing Workflow) */}
          {project.workflowSteps && project.workflowSteps.length > 0 && (
            <section className="case-section">
              <h4>
                <FiCpu className="case-sec-icon" /> End-to-End Processing Workflow
              </h4>
              <ol className="case-workflow-list">
                {project.workflowSteps.map((step, idx) => (
                  <li key={idx} className="case-workflow-step">
                    <span className="case-workflow-num">0{idx + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Complete Features */}
          <section className="case-section">
            <h4>Key Features ({project.features.length})</h4>
            <ul className="case-features-grid">
              {project.features.map((feature, idx) => (
                <li key={idx}>
                  <FiCheck className="project-feat-check" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Implementation & Technical Highlights */}
          {project.technicalHighlights && project.technicalHighlights.length > 0 && (
            <section className="case-section">
              <h4>Implementation &amp; Technical Highlights</h4>
              <ul className="case-bullet-list">
                {project.technicalHighlights.map((item, idx) => (
                  <li key={idx}>
                    <FiCheckCircle className="case-bullet-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Verified Testing & Deployment Milestones */}
          {project.testingMilestones && project.testingMilestones.length > 0 && (
            <section className="case-section case-milestones-box">
              <h4>Verified Testing &amp; Deployment Milestones</h4>
              <ul className="case-milestones-list">
                {project.testingMilestones.map((milestone, idx) => (
                  <li key={idx}>
                    <FiCheck className="case-milestone-check" />
                    <span>{milestone}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Planned Roadmap (explicitly marked as upcoming, not completed) */}
          {project.plannedFeatures && project.plannedFeatures.length > 0 && (
            <section
              className="case-section case-roadmap-box"
              data-testid="modal-planned-roadmap"
            >
              <h4>
                <FiClock className="case-sec-icon" /> Planned Roadmap (In Progress / Upcoming)
              </h4>
              <p className="case-sub-para case-roadmap-note">
                The following capabilities are planned for future releases and are not yet published:
              </p>
              <ul className="case-roadmap-list">
                {project.plannedFeatures.map((item, idx) => (
                  <li key={idx}>
                    <span className="case-roadmap-dot" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Full Technology Stack */}
          <section className="case-section" data-testid="modal-tech-stack">
            <h4>Technology Stack ({project.technologies.length})</h4>
            {project.primaryTechnologies && project.primaryTechnologies.length > 0 ? (
              <div className="case-tech-groups">
                <div className="case-tech-subgroup">
                  <span className="case-tech-sublabel">
                    Core Technologies ({project.primaryTechnologies.length})
                  </span>
                  <div className="project-tags-wrap">
                    {project.primaryTechnologies.map((tech, idx) => (
                      <span
                        className="project-tech-tag case-static-tag case-core-tag"
                        key={`core-${idx}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                {project.technologies.filter(
                  (t) => !project.primaryTechnologies?.includes(t)
                ).length > 0 && (
                  <div className="case-tech-subgroup">
                    <span className="case-tech-sublabel">
                      Additional Technologies (
                      {
                        project.technologies.filter(
                          (t) => !project.primaryTechnologies?.includes(t)
                        ).length
                      }
                      )
                    </span>
                    <div className="project-tags-wrap">
                      {project.technologies
                        .filter((t) => !project.primaryTechnologies?.includes(t))
                        .map((tech, idx) => (
                          <span
                            className="project-tech-tag case-static-tag"
                            key={`add-${idx}`}
                          >
                            {tech}
                          </span>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="project-tags-wrap">
                {project.technologies.map((tech, idx) => (
                  <span className="project-tech-tag case-static-tag" key={idx}>
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* Challenges, Security & Contributions */}
          {(project.technicalChallenges?.length ||
            project.securityAndResponsibleAi?.length) && (
            <section className="case-two-col-grid">
              {project.technicalChallenges &&
                project.technicalChallenges.length > 0 && (
                  <div className="case-info-card">
                    <h4>Technical Challenges &amp; Notes</h4>
                    <ul className="case-compact-list">
                      {project.technicalChallenges.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              {project.securityAndResponsibleAi &&
                project.securityAndResponsibleAi.length > 0 && (
                  <div className="case-info-card">
                    <h4>Security &amp; Responsible AI</h4>
                    <ul className="case-compact-list">
                      {project.securityAndResponsibleAi.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
            </section>
          )}

          {project.contributions && project.contributions.length > 0 && (
            <section className="case-section">
              <h4>Key Engineering Contributions</h4>
              <ul className="case-bullet-list">
                {project.contributions.map((item, idx) => (
                  <li key={idx}>
                    <FiCheck className="project-feat-check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          </div>
        </div>

        {/* Footer with Links & Cold-Start Note */}
        <footer className="case-modal-footer">
          {project.coldStartNote && (
            <p className="case-cold-start-note">
              <FiInfo aria-hidden="true" />
              <span>{project.coldStartNote}</span>
            </p>
          )}

          <div className="case-modal-actions-row">
            <div className="case-modal-secondary-links">
              {project.productionBranchUrl && (
                <a
                  href={project.productionBranchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-inline-link"
                  data-cursor="disable"
                >
                  <FiGitBranch />
                  <span>Production Branch</span>
                  <FiArrowUpRight />
                </a>
              )}
              {project.healthCheckUrl && (
                <a
                  href={project.healthCheckUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-inline-link"
                  data-cursor="disable"
                >
                  <FiActivity />
                  <span>API Health Check</span>
                  <FiArrowUpRight />
                </a>
              )}
            </div>

            <div className="case-modal-primary-actions">
              <button
                type="button"
                className="project-action-btn project-action-details"
                onClick={onClose}
                data-cursor="disable"
              >
                Close
              </button>
              {project.documentationUrl && (
                <a
                  href={project.documentationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-action-btn project-action-docs"
                  data-testid="modal-docs-link"
                  data-cursor="disable"
                >
                  <FiBookOpen />
                  <span>{project.documentationLabel || "View Documentation"}</span>
                  <FiArrowUpRight />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-btn project-action-gh"
                data-testid="modal-github-link"
                data-cursor="disable"
              >
                <FaGithub />
                <span>{project.sourceCodeLabel || "GitHub Code"}</span>
                <FiArrowUpRight />
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-action-btn project-action-live"
                  data-testid="modal-live-demo-link"
                  data-cursor="disable"
                >
                  <FiExternalLink />
                  <span>View Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );

  if (typeof document === "undefined") {
    return modalContent;
  }
  return createPortal(modalContent, document.body);
};
