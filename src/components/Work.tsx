import { CSSProperties, useEffect, useRef, useState } from "react";
import "./styles/Work.css";
import {
  PROJECTS,
  FEATURED_TECH_TAGS,
  filterProjects,
  shouldLazyRenderCard,
  computeCarouselWheelScroll,
  calculateCarouselScrollState,
  Project,
  ProjectFilterCategory,
} from "../data/portfolioData";
import { FaGithub } from "react-icons/fa6";
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiCode,
  FiCpu,
  FiLayers,
  FiMove,
  FiX,
} from "react-icons/fi";
import { ProjectVisual } from "./ProjectVisual";

const Work = () => {
  const [categoryFilter, setCategoryFilter] =
    useState<ProjectFilterCategory>("all");
  const [techFilter, setTechFilter] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [progressPercent, setProgressPercent] = useState<number>(20);
  const [inViewCards, setInViewCards] = useState<Record<string, boolean>>({});
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Map<string, HTMLElement>>(new Map());
  const activeIndexRef = useRef<number>(0);
  const scrollRafRef = useRef<number>(0);
  const wheelRafRef = useRef<number>(0);
  const wheelTargetRef = useRef<number | null>(null);

  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    scrollLeft: number;
    hasMoved: boolean;
  }>({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    hasMoved: false,
  });

  const displayedProjects = filterProjects(
    PROJECTS,
    categoryFilter,
    techFilter
  );

  const hasIntersectionObserver =
    typeof window !== "undefined" && "IntersectionObserver" in window;

  // IntersectionObserver to lazy-load project card visuals and trigger entrance animations on viewport entry
  useEffect(() => {
    if (!hasIntersectionObserver) {
      const fallbackVisible: Record<string, boolean> = {};
      displayedProjects.forEach((p) => {
        fallbackVisible[p.id] = true;
      });
      setInViewCards((prev) => ({ ...prev, ...fallbackVisible }));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const projectId = entry.target.getAttribute("data-project-id");
            if (projectId) {
              setInViewCards((prev) =>
                prev[projectId] ? prev : { ...prev, [projectId]: true }
              );
              observer.unobserve(entry.target);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: "160px 160px",
        threshold: 0.08,
      }
    );

    cardRefs.current.forEach((node, projectId) => {
      if (node && !inViewCards[projectId]) {
        observer.observe(node);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [displayedProjects, hasIntersectionObserver, inViewCards]);

  // Sync progress bar & active slide using pure math without DOM layout thrashing or per-pixel React re-renders
  const syncCarouselStateFromTrack = () => {
    const track = trackRef.current;
    if (!track) return;
    const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
    const { progressPercent: nextPercent, activeIndex: nextIdx } =
      calculateCarouselScrollState(
        track.scrollLeft,
        maxScrollLeft,
        displayedProjects.length
      );

    if (progressFillRef.current) {
      progressFillRef.current.style.width = `${nextPercent}%`;
    }
    if (progressBarRef.current) {
      progressBarRef.current.setAttribute(
        "aria-valuenow",
        String(Math.round(nextPercent))
      );
    }

    if (nextIdx !== activeIndexRef.current) {
      activeIndexRef.current = nextIdx;
      setProgressPercent(nextPercent);
      setActiveIndex(nextIdx);
    }
  };

  // Smooth 60fps horizontal mouse-wheel glide over the carousel viewport
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const animateWheel = () => {
      if (wheelTargetRef.current === null) {
        wheelRafRef.current = 0;
        return;
      }
      const diff = wheelTargetRef.current - track.scrollLeft;
      if (Math.abs(diff) < 0.8) {
        track.scrollLeft = wheelTargetRef.current;
        wheelTargetRef.current = null;
        wheelRafRef.current = 0;
        syncCarouselStateFromTrack();
        return;
      }
      track.scrollLeft += diff * 0.28;
      syncCarouselStateFromTrack();
      wheelRafRef.current = requestAnimationFrame(animateWheel);
    };

    const onWheel = (e: WheelEvent) => {
      const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
      const baseScroll =
        wheelTargetRef.current !== null
          ? wheelTargetRef.current
          : track.scrollLeft;

      const { shouldIntercept, nextScrollLeft } = computeCarouselWheelScroll(
        baseScroll,
        maxScrollLeft,
        e.deltaX,
        e.deltaY
      );
      if (shouldIntercept) {
        e.preventDefault();
        wheelTargetRef.current = nextScrollLeft;
        // Also apply an immediate step so single-tick wheels respond instantaneously
        track.scrollLeft += (nextScrollLeft - track.scrollLeft) * 0.45;
        syncCarouselStateFromTrack();
        if (!wheelRafRef.current) {
          wheelRafRef.current = requestAnimationFrame(animateWheel);
        }
      }
    };

    track.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      track.removeEventListener("wheel", onWheel);
      if (wheelRafRef.current) {
        cancelAnimationFrame(wheelRafRef.current);
      }
    };
  }, [displayedProjects.length]);

  // Reset active slide when filters change
  useEffect(() => {
    activeIndexRef.current = 0;
    setActiveIndex(0);
    wheelTargetRef.current = null;
    const initPercent =
      displayedProjects.length > 0 ? 100 / displayedProjects.length : 100;
    setProgressPercent(initPercent);
    if (progressFillRef.current) {
      progressFillRef.current.style.width = `${initPercent}%`;
    }
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  }, [categoryFilter, techFilter, displayedProjects.length]);

  const scrollToSlide = (index: number) => {
    if (displayedProjects.length === 0) return;
    const bounded = Math.max(0, Math.min(index, displayedProjects.length - 1));
    activeIndexRef.current = bounded;
    setActiveIndex(bounded);

    const track = trackRef.current;
    if (!track) return;
    const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
    const ratio =
      displayedProjects.length > 1
        ? bounded / (displayedProjects.length - 1)
        : 0;
    const targetLeft = ratio * maxScrollLeft;
    wheelTargetRef.current = targetLeft;

    const { progressPercent: nextPercent } = calculateCarouselScrollState(
      targetLeft,
      maxScrollLeft,
      displayedProjects.length
    );
    if (progressFillRef.current) {
      progressFillRef.current.style.width = `${nextPercent}%`;
    }
    setProgressPercent(nextPercent);

    track.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  const handlePrev = () => {
    if (displayedProjects.length === 0) return;
    const nextIdx =
      activeIndex > 0 ? activeIndex - 1 : displayedProjects.length - 1;
    scrollToSlide(nextIdx);
  };

  const handleNext = () => {
    if (displayedProjects.length === 0) return;
    const nextIdx =
      activeIndex < displayedProjects.length - 1 ? activeIndex + 1 : 0;
    scrollToSlide(nextIdx);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button, a")) return;

    const track = trackRef.current;
    if (!track) return;
    wheelTargetRef.current = null;
    if (wheelRafRef.current) {
      cancelAnimationFrame(wheelRafRef.current);
      wheelRafRef.current = 0;
    }
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      hasMoved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDown) return;
    const track = trackRef.current;
    if (!track) return;
    const walk = (e.clientX - dragStateRef.current.startX) * 1.35;
    if (Math.abs(walk) > 4) {
      dragStateRef.current.hasMoved = true;
      e.preventDefault();
      track.scrollLeft = dragStateRef.current.scrollLeft - walk;
      syncCarouselStateFromTrack();
    }
  };

  const endMouseDrag = () => {
    if (!dragStateRef.current.isDown) return;
    dragStateRef.current.isDown = false;
    setIsDragging(false);
  };

  const handleTrackScroll = () => {
    syncCarouselStateFromTrack();
  };

  // Allow clicking or dragging directly on the bottom progress bar to scrub projects
  const scrubProgressBar = (clientX: number) => {
    const bar = progressBarRef.current;
    const track = trackRef.current;
    if (!bar || !track) return;
    const rect = bar.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
    wheelTargetRef.current = null;
    track.scrollLeft = ratio * maxScrollLeft;
    syncCarouselStateFromTrack();
  };

  const handleTechClick = (tech: string) => {
    setTechFilter((prev) => (prev === tech ? "All" : tech));
  };

  const resetFilters = () => {
    setCategoryFilter("all");
    setTechFilter("All");
  };

  return (
    <section
      className="work-section section-container"
      id="work"
      aria-label="Featured AI and Python Projects"
    >
      <div className="work-container">
        {/* Work Header Row */}
        <div className="work-header-row">
          <div className="work-heading-block">
            <span className="work-kicker">
              <FiCpu className="work-kicker-icon" />
              AI, Machine Learning &amp; Python Engineering
            </span>
            <h2>
              Featured <span>Projects</span>
            </h2>
            <p className="work-header-subtitle">
              Production-focused AI and Python systems spanning healthcare
              decision support, career intelligence, voice-controlled desktop
              automation, and computer science foundations.
            </p>
          </div>

          <div className="work-controls-cluster">
            {/* Category Filter Tabs */}
            <div
              className="work-filter-tabs"
              role="tablist"
              aria-label="Project categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={categoryFilter === "all"}
                className={`work-tab-btn ${
                  categoryFilter === "all" ? "active" : ""
                }`}
                onClick={() => setCategoryFilter("all")}
                data-cursor="disable"
              >
                All Projects ({PROJECTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={categoryFilter === "ai-python"}
                className={`work-tab-btn ${
                  categoryFilter === "ai-python" ? "active" : ""
                }`}
                onClick={() => setCategoryFilter("ai-python")}
                data-cursor="disable"
              >
                AI &amp; Python (
                {filterProjects(PROJECTS, "ai-python", "All").length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={categoryFilter === "secondary"}
                className={`work-tab-btn ${
                  categoryFilter === "secondary" ? "active" : ""
                }`}
                onClick={() => setCategoryFilter("secondary")}
                data-cursor="disable"
              >
                CS &amp; DSA (
                {filterProjects(PROJECTS, "secondary", "All").length})
              </button>
            </div>
          </div>
        </div>

        {/* Technology Filter Bar */}
        <div
          className="work-tech-filter-bar"
          aria-label="Filter projects by technology"
        >
          <span className="work-tech-filter-label">
            <FiCode /> Filter by Tech:
          </span>
          <div className="work-tech-filter-pills">
            {FEATURED_TECH_TAGS.map((tag) => {
              const isActive =
                tag === "All"
                  ? techFilter === "All"
                  : techFilter.toLowerCase() === tag.toLowerCase();
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setTechFilter(tag)}
                  className={`work-tech-filter-btn ${isActive ? "active" : ""}`}
                  data-cursor="disable"
                >
                  {tag}
                </button>
              );
            })}
          </div>
          {(categoryFilter !== "all" || techFilter !== "All") && (
            <button
              type="button"
              className="work-filter-reset-btn"
              onClick={resetFilters}
              data-cursor="disable"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Projects Linear Carousel */}
        {displayedProjects.length === 0 ? (
          <div className="work-empty-state">
            <p>
              No projects match the selected category and technology filter.
            </p>
            <button
              type="button"
              className="work-tab-btn active"
              onClick={resetFilters}
              data-cursor="disable"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="work-carousel-shell">
            {/* Linear Carousel Toolbar: Quick Jump Pills + Prev/Next Arrows */}
            <div className="work-carousel-toolbar">
              <div
                className="work-carousel-quicknav"
                role="tablist"
                aria-label="Linear project slides"
              >
                {displayedProjects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === idx}
                    className={`work-slide-pill ${
                      activeIndex === idx ? "active" : ""
                    }`}
                    onClick={() => scrollToSlide(idx)}
                    data-cursor="disable"
                  >
                    <span className="work-slide-pill-num">0{idx + 1}</span>
                    <span className="work-slide-pill-name">{proj.title}</span>
                  </button>
                ))}
              </div>

              <div className="work-carousel-nav-group">
                <span className="work-carousel-drag-hint" data-testid="carousel-drag-hint">
                  <FiMove /> Drag or Wheel ↔
                </span>
                <span
                  className="work-carousel-counter"
                  data-testid="carousel-counter"
                >
                  <strong>0{activeIndex + 1}</strong> / 0
                  {displayedProjects.length}
                </span>
                <button
                  type="button"
                  className="work-carousel-arrow"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  data-testid="carousel-prev-btn"
                  data-cursor="disable"
                >
                  <FiChevronLeft />
                </button>
                <button
                  type="button"
                  className="work-carousel-arrow"
                  onClick={handleNext}
                  aria-label="Next project"
                  data-testid="carousel-next-btn"
                  data-cursor="disable"
                >
                  <FiChevronRight />
                </button>
              </div>
            </div>

            {/* Linear Horizontal Track (Mouse Drag + Wheel Enabled) */}
            <div
              className={`work-carousel-viewport ${isDragging ? "is-dragging" : ""}`}
              ref={trackRef}
              onScroll={handleTrackScroll}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={endMouseDrag}
              onMouseLeave={endMouseDrag}
              data-testid="projects-grid"
              data-dragging={isDragging ? "true" : "false"}
              tabIndex={0}
              aria-label="Linear projects carousel track"
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  handlePrev();
                } else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  handleNext();
                }
              }}
            >
              {displayedProjects.map((project, index) => {
                const isPrimary = project.type === "primary";
                const isActiveSlide = index === activeIndex;
                const isCardInView = shouldLazyRenderCard(
                  project.id,
                  inViewCards,
                  hasIntersectionObserver
                );
                return (
                  <article
                    ref={(node) => {
                      if (node) {
                        cardRefs.current.set(project.id, node);
                      } else {
                        cardRefs.current.delete(project.id);
                      }
                    }}
                    className={`work-box work-carousel-slide ${
                      isPrimary ? "work-box-primary" : "work-box-secondary"
                    } ${isActiveSlide ? "work-slide-active" : ""} ${
                      isCardInView ? "work-card-inview" : "work-card-lazy"
                    }`}
                    style={
                      {
                        "--card-stagger": `${Math.min(index, 4) * 65}ms`,
                      } as CSSProperties
                    }
                    key={project.id}
                    data-project-id={project.id}
                    data-in-view={isCardInView ? "true" : "false"}
                    data-testid={`project-card-${project.id}`}
                    onClick={() => {
                      if (dragStateRef.current.hasMoved) return;
                      setActiveIndex(index);
                    }}
                  >
                    {/* Visual Header Canvas (lazy-loaded on viewport entry) */}
                    <ProjectVisual
                      projectId={project.id}
                      title={project.title}
                      inView={isCardInView}
                      imageUrl={project.image}
                    />

                    {/* Clean Metadata Row */}
                    <div className="work-card-header">
                      <span className="work-badge-num">0{index + 1}</span>
                      <span className="work-meta-divider" aria-hidden="true">
                        ·
                      </span>
                      <span className="work-category-text">
                        {project.category}
                      </span>
                      <span className="work-meta-divider" aria-hidden="true">
                        ·
                      </span>
                      <span className="work-tier-label">
                        {isPrimary ? "Flagship AI & Python" : "Core CS"}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="work-title">
                      <h3>{project.title}</h3>
                      <p className="work-subtitle-text">{project.subtitle}</p>
                    </div>

                    {/* Clinical / Academic Disclaimer if present */}
                    {project.disclaimer && (
                      <div className="work-disclaimer-banner">
                        <FiAlertCircle className="disclaimer-icon" />
                        <span>{project.disclaimer}</span>
                      </div>
                    )}

                    {/* Brief Description */}
                    <p className="work-desc-para">{project.description}</p>

                    {/* Key Capabilities */}
                    <div className="work-features-list">
                      <h4>Key Capabilities</h4>
                      <ul>
                        {project.features
                          .slice(0, isPrimary ? 4 : 3)
                          .map((feat, fIdx) => (
                            <li key={fIdx}>
                              <FiCheck className="feat-check-icon" />
                              <span>{feat}</span>
                            </li>
                          ))}
                      </ul>
                    </div>

                    {/* Technology Tags */}
                    <div className="work-tech-section">
                      <h4>Technologies Used</h4>
                      <div className="work-tags-wrap">
                        {project.technologies.map((tech, tIdx) => {
                          const isHighlighted =
                            techFilter !== "All" &&
                            tech
                              .toLowerCase()
                              .includes(techFilter.toLowerCase());
                          return (
                            <button
                              type="button"
                              className={`work-tech-badge ${
                                isHighlighted ? "highlighted" : ""
                              }`}
                              key={tIdx}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleTechClick(tech);
                              }}
                              title={`Filter projects using ${tech}`}
                              data-cursor="disable"
                            >
                              {tech}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="work-card-footer">
                      <button
                        type="button"
                        className="work-action-btn work-action-details"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        data-cursor="disable"
                      >
                        <FiLayers />
                        <span>Architecture &amp; Specs</span>
                      </button>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-action-btn work-action-gh"
                        data-cursor="disable"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`View ${project.title} source code on GitHub`}
                      >
                        <FaGithub />
                        <span>GitHub Repo</span>
                        <FiArrowUpRight />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Carousel Progress Bar & Dots */}
            <div className="work-carousel-footer">
              <div
                className="work-carousel-progress-bar"
                ref={progressBarRef}
                role="slider"
                aria-label="Scrub through featured projects"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progressPercent)}
                tabIndex={0}
                data-testid="carousel-progress-bar"
                data-cursor="disable"
                onClick={(e) => scrubProgressBar(e.clientX)}
                onMouseMove={(e) => {
                  if (e.buttons === 1) {
                    scrubProgressBar(e.clientX);
                  }
                }}
              >
                <div
                  className="work-carousel-progress-fill"
                  ref={progressFillRef}
                  data-testid="carousel-progress-fill"
                  style={{
                    width: `${progressPercent}%`,
                  }}
                />
              </div>
              <div className="work-carousel-dots">
                {displayedProjects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    className={`work-carousel-dot ${
                      idx === activeIndex ? "active" : ""
                    }`}
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Go to project ${idx + 1}: ${proj.title}`}
                    data-cursor="disable"
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Project Architecture & Details Modal */}
      {selectedProject && (
        <div
          className="work-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
        >
          <div
            className="work-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="work-modal-header">
              <div>
                <span className="work-modal-category">
                  {selectedProject.category}
                </span>
                <h3 id="work-modal-title">{selectedProject.title}</h3>
                <p className="work-modal-subtitle">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                className="work-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                data-cursor="disable"
              >
                <FiX />
              </button>
            </div>

            <div className="work-modal-body">
              <ProjectVisual
                projectId={selectedProject.id}
                title={selectedProject.title}
              />

              {selectedProject.disclaimer && (
                <div className="work-disclaimer-banner">
                  <FiAlertCircle className="disclaimer-icon" />
                  <span>{selectedProject.disclaimer}</span>
                </div>
              )}

              <div className="work-modal-section">
                <h4>Project Overview</h4>
                <p>{selectedProject.description}</p>
              </div>

              <div className="work-modal-section">
                <h4>
                  Complete Feature Breakdown ({selectedProject.features.length})
                </h4>
                <ul className="work-modal-features-grid">
                  {selectedProject.features.map((feature, idx) => (
                    <li key={idx}>
                      <FiCheck className="feat-check-icon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="work-modal-section">
                <h4>Technology Stack &amp; Libraries</h4>
                <div className="work-tags-wrap">
                  {selectedProject.technologies.map((tech, idx) => (
                    <span className="work-tech-badge" key={idx}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="work-modal-footer">
              <button
                type="button"
                className="work-action-btn work-action-details"
                onClick={() => setSelectedProject(null)}
                data-cursor="disable"
              >
                Close
              </button>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="work-action-btn work-action-gh"
                data-cursor="disable"
              >
                <FaGithub />
                <span>Open Repository on GitHub</span>
                <FiArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
