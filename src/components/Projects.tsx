import { useEffect, useRef, useState } from "react";
import "./styles/Projects.css";
import {
  PROJECTS,
  FEATURED_TECH_TAGS,
  filterProjects,
  getTopAiMlProjects,
  calculateCarouselScrollState,
  computeCarouselWheelScroll,
  parseProjectSlugFromUrl,
  resolveProjectBySlug,
  getProjectSeoMetadata,
  Project,
  ProjectFilterCategory,
} from "../data/portfolioData";
import { FaGithub } from "react-icons/fa6";
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiBookOpen,
  FiCheck,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiCode,
  FiCpu,
  FiExternalLink,
  FiGrid,
  FiInfo,
  FiLayers,
  FiSliders,
} from "react-icons/fi";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { useLanguage } from "../context/LanguageContext";
import { computeDampedScrollStep } from "../utils/smoothScroll";

const Projects = () => {
  const { t } = useLanguage();
  const [categoryFilter, setCategoryFilter] =
    useState<ProjectFilterCategory>("all");
  const [techFilter, setTechFilter] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [progressPercent, setProgressPercent] = useState<number>(20);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [pinnedProjectId, setPinnedProjectId] = useState<string | null>(null);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const activeIndexRef = useRef<number>(0);
  const wheelTargetLeftRef = useRef<number | null>(null);
  const wheelRafIdRef = useRef<number>(0);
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

  const topAiMlCount = getTopAiMlProjects(PROJECTS).length;
  const displayedProjects = filterProjects(
    PROJECTS,
    categoryFilter,
    techFilter
  );

  // Reset active slide when filters change
  useEffect(() => {
    activeIndexRef.current = 0;
    setActiveIndex(0);
    const initPercent =
      displayedProjects.length > 0 ? 100 / displayedProjects.length : 100;
    setProgressPercent(initPercent);
    if (progressFillRef.current) {
      progressFillRef.current.style.width = `${initPercent}%`;
    }
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
    wheelTargetLeftRef.current = null;
    if (wheelRafIdRef.current) {
      window.cancelAnimationFrame(wheelRafIdRef.current);
      wheelRafIdRef.current = 0;
    }
    setHoveredProjectId(null);
    setPinnedProjectId(null);
  }, [categoryFilter, techFilter, displayedProjects.length]);

  // Support canonical project slugs (#project/bhumi-ai) and legacy NOVA AI routes (#project/nova-ai, ?project=nova-ai)
  useEffect(() => {
    const syncProjectFromLocation = () => {
      const slug = parseProjectSlugFromUrl(
        window.location.hash,
        window.location.search,
        window.location.pathname
      );
      if (!slug) return;
      const { project, canonicalSlug, wasRedirected } = resolveProjectBySlug(
        slug,
        PROJECTS
      );
      if (!project || !canonicalSlug) return;
      setSelectedProject(project);
      if (wasRedirected && typeof window.history?.replaceState === "function") {
        window.history.replaceState(null, "", `#project/${canonicalSlug}`);
      }
    };

    syncProjectFromLocation();
    window.addEventListener("hashchange", syncProjectFromLocation);
    window.addEventListener("popstate", syncProjectFromLocation);
    return () => {
      window.removeEventListener("hashchange", syncProjectFromLocation);
      window.removeEventListener("popstate", syncProjectFromLocation);
    };
  }, []);

  // Dynamically update document title and SEO meta tags when inspecting a project detail modal
  useEffect(() => {
    const seo = getProjectSeoMetadata(selectedProject);
    document.title = seo.title;

    const setMetaContent = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) {
        el.setAttribute("content", content);
      }
    };

    setMetaContent('meta[name="description"]', seo.description);
    setMetaContent('meta[name="keywords"]', seo.keywords);
    setMetaContent('meta[property="og:title"]', seo.ogTitle);
    setMetaContent('meta[property="og:description"]', seo.ogDescription);
    setMetaContent('meta[name="twitter:title"]', seo.ogTitle);
    setMetaContent('meta[name="twitter:description"]', seo.ogDescription);
  }, [selectedProject]);

  const openProjectModal = (project: Project) => {
    setSelectedProject(project);
    const slug = project.slug || project.id;
    if (typeof window !== "undefined" && typeof window.history?.replaceState === "function") {
      window.history.replaceState(null, "", `#project/${slug}`);
    }
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    if (
      typeof window !== "undefined" &&
      /^#\/?projects?\//i.test(window.location.hash) &&
      typeof window.history?.replaceState === "function"
    ) {
      window.history.replaceState(null, "", "#work");
    }
  };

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

  // Translate mouse wheel scroll (vertical or horizontal) into silky rAF-damped carousel scroll
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell || viewMode !== "carousel") return;

    const animateWheelScroll = () => {
      const track = trackRef.current;
      const target = wheelTargetLeftRef.current;
      if (!track || target === null) {
        wheelRafIdRef.current = 0;
        return;
      }

      const { next, done } = computeDampedScrollStep(
        track.scrollLeft,
        target,
        0.22
      );
      track.scrollLeft = next;
      syncCarouselStateFromTrack();

      if (done) {
        wheelTargetLeftRef.current = null;
        wheelRafIdRef.current = 0;
      } else {
        wheelRafIdRef.current = window.requestAnimationFrame(animateWheelScroll);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      const track = trackRef.current;
      if (!track || e.ctrlKey) return;

      const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
      const baseLeft =
        wheelTargetLeftRef.current !== null
          ? wheelTargetLeftRef.current
          : track.scrollLeft;

      const { shouldIntercept, nextScrollLeft } = computeCarouselWheelScroll(
        baseLeft,
        maxScrollLeft,
        e.deltaX,
        e.deltaY,
        e.deltaMode
      );

      if (shouldIntercept) {
        e.preventDefault();
        wheelTargetLeftRef.current = nextScrollLeft;
        if (!wheelRafIdRef.current) {
          wheelRafIdRef.current =
            window.requestAnimationFrame(animateWheelScroll);
        }
      }
    };

    shell.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      shell.removeEventListener("wheel", handleWheel);
      if (wheelRafIdRef.current) {
        window.cancelAnimationFrame(wheelRafIdRef.current);
        wheelRafIdRef.current = 0;
      }
      wheelTargetLeftRef.current = null;
    };
  }, [viewMode, displayedProjects.length]);

  const scrollToSlide = (index: number) => {
    if (displayedProjects.length === 0) return;
    const bounded = Math.max(0, Math.min(index, displayedProjects.length - 1));
    activeIndexRef.current = bounded;
    setActiveIndex(bounded);

    const nextPercent =
      displayedProjects.length > 0
        ? ((bounded + 1) / displayedProjects.length) * 100
        : 100;
    setProgressPercent(nextPercent);
    if (progressFillRef.current) {
      progressFillRef.current.style.width = `${nextPercent}%`;
    }

    const track = trackRef.current;
    if (!track) return;
    wheelTargetLeftRef.current = null;
    if (wheelRafIdRef.current) {
      window.cancelAnimationFrame(wheelRafIdRef.current);
      wheelRafIdRef.current = 0;
    }
    const slideNodes = track.querySelectorAll<HTMLElement>(
      ".project-carousel-slide"
    );
    const targetSlide = slideNodes[bounded];
    if (targetSlide) {
      const targetLeft = Math.max(
        0,
        targetSlide.offsetLeft - track.offsetLeft - 4
      );
      track.scrollTo({ left: targetLeft, behavior: "smooth" });
    } else {
      const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
      const ratio =
        displayedProjects.length > 1
          ? bounded / (displayedProjects.length - 1)
          : 0;
      track.scrollTo({ left: ratio * maxScrollLeft, behavior: "smooth" });
    }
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
    const walk = (e.clientX - dragStateRef.current.startX) * 1.25;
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

  const scrubProgressBar = (clientX: number) => {
    const bar = progressBarRef.current;
    const track = trackRef.current;
    if (!bar || !track) return;
    const rect = bar.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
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
      className="projects-section section-container scroll-reveal-section"
      id="work"
      data-scroll-section="work"
      data-testid="projects-section"
      data-view-mode={viewMode}
      aria-label="AI and Machine Learning Project Showcase Carousel"
    >
      <div className="projects-container">
        {/* Header & Category Filter Controls */}
        <div className="projects-header-row">
          <div className="projects-heading-block">
            <span className="projects-kicker">
              <FiCpu className="projects-kicker-icon" />
              {t.projects.kicker}
            </span>
            <h2>
              {t.projects.titleMain} <span>{t.projects.titleAccent}</span>
            </h2>
            <p className="projects-header-subtitle">{t.projects.subtitle}</p>
          </div>

          <div className="projects-controls-cluster">
            <div
              className="projects-filter-tabs"
              role="tablist"
              aria-label="Project showcase categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={categoryFilter === "all"}
                className={`projects-tab-btn ${
                  categoryFilter === "all" ? "active" : ""
                }`}
                onClick={() => setCategoryFilter("all")}
                data-cursor="disable"
              >
                {t.projects.tabAll} ({PROJECTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={categoryFilter === "ai-python"}
                className={`projects-tab-btn ${
                  categoryFilter === "ai-python" ? "active" : ""
                }`}
                onClick={() => setCategoryFilter("ai-python")}
                data-cursor="disable"
              >
                {t.projects.tabTopAi} ({topAiMlCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={categoryFilter === "secondary"}
                className={`projects-tab-btn ${
                  categoryFilter === "secondary" ? "active" : ""
                }`}
                onClick={() => setCategoryFilter("secondary")}
                data-cursor="disable"
              >
                {t.projects.tabCs} (
                {filterProjects(PROJECTS, "secondary", "All").length})
              </button>
            </div>

            {/* View Mode Switcher: Carousel Mode (default) vs Grid View */}
            <div
              className="projects-view-toggle"
              role="group"
              aria-label="Project display mode"
            >
              <button
                type="button"
                className={`projects-mode-btn ${
                  viewMode === "carousel" ? "active" : ""
                }`}
                onClick={() => setViewMode("carousel")}
                data-testid="view-mode-carousel"
                data-cursor="disable"
              >
                <FiSliders />
                <span>{t.projects.carouselMode}</span>
              </button>
              <button
                type="button"
                className={`projects-mode-btn ${
                  viewMode === "grid" ? "active" : ""
                }`}
                onClick={() => setViewMode("grid")}
                data-testid="view-mode-grid"
                data-cursor="disable"
              >
                <FiGrid />
                <span>{t.projects.gridMode}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Technology Filter Bar */}
        <div
          className="projects-tech-filter-bar"
          aria-label="Filter projects by technology"
        >
          <span className="projects-tech-filter-label">
            <FiCode /> {t.projects.filterLabel}
          </span>
          <div className="projects-tech-filter-pills">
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
                  className={`projects-tech-filter-btn ${
                    isActive ? "active" : ""
                  }`}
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
              className="projects-filter-reset-btn"
              onClick={resetFilters}
              data-cursor="disable"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Projects Showcase Content: Carousel Mode or Grid Mode */}
        {displayedProjects.length === 0 ? (
          <div className="projects-empty-state">
            <p>
              No projects match the selected category and technology filter.
            </p>
            <button
              type="button"
              className="projects-tab-btn active"
              onClick={resetFilters}
              data-cursor="disable"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div
            ref={shellRef}
            className="projects-carousel-shell"
            data-testid="projects-carousel-shell"
          >
            {viewMode === "carousel" && (
              <div className="projects-carousel-toolbar">
                <div
                  className="projects-carousel-quicknav"
                  role="tablist"
                  aria-label="Jump to project slide"
                >
                  {displayedProjects.map((proj, idx) => (
                    <button
                      key={proj.id}
                      type="button"
                      role="tab"
                      aria-selected={activeIndex === idx}
                      className={`projects-slide-pill ${
                        activeIndex === idx ? "active" : ""
                      }`}
                      onClick={() => scrollToSlide(idx)}
                      data-testid={`carousel-pill-${proj.id}`}
                      data-cursor="disable"
                    >
                      <span className="projects-slide-pill-num">
                        0{idx + 1}
                      </span>
                      <span className="projects-slide-pill-name">
                        {proj.title}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="projects-carousel-nav-group">
                  <span
                    className="projects-wheel-hint"
                    data-testid="carousel-wheel-hint"
                  >
                    Wheel ↔ Scroll
                  </span>
                  <span
                    className="projects-carousel-counter"
                    data-testid="carousel-counter"
                  >
                    <strong>0{activeIndex + 1}</strong> / 0
                    {displayedProjects.length}
                  </span>
                  <button
                    type="button"
                    className="projects-carousel-arrow"
                    onClick={handlePrev}
                    aria-label="Previous project slide"
                    data-testid="carousel-prev-btn"
                    data-cursor="disable"
                  >
                    <FiChevronLeft />
                  </button>
                  <button
                    type="button"
                    className="projects-carousel-arrow"
                    onClick={handleNext}
                    aria-label="Next project slide"
                    data-testid="carousel-next-btn"
                    data-cursor="disable"
                  >
                    <FiChevronRight />
                  </button>
                </div>
              </div>
            )}

            <div
              ref={trackRef}
              className={`${
                viewMode === "carousel"
                  ? `projects-carousel-viewport ${
                      isDragging ? "is-dragging" : ""
                    }`
                  : "projects-grid"
              } ${hoveredProjectId ? "has-hovered-card" : ""}`}
              onScroll={
                viewMode === "carousel"
                  ? syncCarouselStateFromTrack
                  : undefined
              }
              onMouseDown={viewMode === "carousel" ? handleMouseDown : undefined}
              onMouseMove={viewMode === "carousel" ? handleMouseMove : undefined}
              onMouseUp={viewMode === "carousel" ? endMouseDrag : undefined}
              onMouseLeave={() => {
                if (viewMode === "carousel") endMouseDrag();
                setHoveredProjectId(null);
              }}
              data-testid="projects-grid"
              tabIndex={0}
              aria-label="Projects showcase track"
              onKeyDown={(e) => {
                if (viewMode !== "carousel") return;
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
                const isDeployed = Boolean(project.liveUrl);
                const isActiveDev = project.status === "Active Development";
                const isActiveSlide = index === activeIndex;
                const isExpanded =
                  hoveredProjectId === project.id ||
                  pinnedProjectId === project.id;
                const visibleTechs = project.primaryTechnologies
                  ? project.primaryTechnologies
                  : project.technologies.slice(0, 8);
                const previewTechs = visibleTechs.slice(0, 4);
                const remainingPreviewCount = Math.max(
                  0,
                  project.technologies.length - previewTechs.length
                );
                const extraTechCount = Math.max(
                  0,
                  project.technologies.length - visibleTechs.length
                );

                return (
                  <article
                    key={project.id}
                    className={`project-card ${
                      viewMode === "carousel" ? "project-carousel-slide" : ""
                    } ${
                      isPrimary
                        ? "project-card-primary"
                        : "project-card-secondary"
                    } ${project.featured ? "project-card-featured" : ""} ${
                      viewMode === "carousel" && isActiveSlide
                        ? "project-slide-active"
                        : ""
                    } ${isExpanded ? "is-expanded" : ""}`}
                    data-project-id={project.id}
                    data-card-expanded={isExpanded ? "true" : "false"}
                    data-testid={`project-card-${project.id}`}
                    onMouseEnter={() => setHoveredProjectId(project.id)}
                    onMouseLeave={() =>
                      setHoveredProjectId((prev) =>
                        prev === project.id ? null : prev
                      )
                    }
                    onClick={() => {
                      if (dragStateRef.current.hasMoved) return;
                      setActiveIndex(index);
                    }}
                  >
                    {/* Real Screenshot or Labeled Project Illustration Header */}
                    <ProjectVisual
                      projectId={project.id}
                      title={project.title}
                      inView={true}
                      imageUrl={project.image}
                      imageAlt={project.screenshots?.[0]?.alt || project.imageAlt}
                      badgeText={
                        isDeployed && project.hostingProvider
                          ? `${t.projects.deployedBadge} · ${project.hostingProvider}`
                          : project.visualBadgeText
                      }
                    />

                    <div className="project-card-body">
                      {/* Clean Metadata Row */}
                      <div className="project-card-meta">
                        <span className="project-badge-num">0{index + 1}</span>
                        <span
                          className="project-meta-divider"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                        <span
                          className={`project-tier-label ${
                            isDeployed
                              ? "project-tier-deployed"
                              : isActiveDev
                              ? "project-tier-active-dev"
                              : ""
                          }`}
                        >
                          {isDeployed
                            ? t.projects.deployedBadge
                            : isActiveDev
                            ? "Active Development"
                            : isPrimary
                            ? "AI / Python"
                            : "Core CS"}
                        </span>
                        {project.featured && (
                          <>
                            <span
                              className="project-meta-divider"
                              aria-hidden="true"
                            >
                              ·
                            </span>
                            <span className="project-featured-label">
                              {t.projects.featuredBadge}
                            </span>
                          </>
                        )}
                      </div>

                      {/* Title, Subtitle & Category */}
                      <div className="project-card-title-group">
                        <h3>{project.title}</h3>
                        <p className="project-subtitle-text">
                          {project.subtitle}
                        </p>
                        <p className="project-category-line">
                          {project.category}
                        </p>
                      </div>

                      {/* Concise Description */}
                      <p
                        className="project-desc-para"
                        data-testid={`project-desc-${project.id}`}
                      >
                        {project.description}
                      </p>

                      {/* Compact Resting Tech Preview & Smooth Expand Toggle */}
                      <div className="project-resting-preview">
                        <div className="project-preview-tags">
                          {previewTechs.map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="project-preview-chip"
                            >
                              {tech}
                            </span>
                          ))}
                          {remainingPreviewCount > 0 && (
                            <span className="project-preview-chip project-preview-chip-more">
                              +{remainingPreviewCount}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          className="project-expand-trigger"
                          aria-expanded={isExpanded}
                          aria-controls={`project-expand-panel-${project.id}`}
                          aria-label={
                            isExpanded
                              ? `Collapse highlights for ${project.title}`
                              : `Expand highlights and stack for ${project.title}`
                          }
                          data-testid={`project-expand-btn-${project.id}`}
                          data-cursor="disable"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPinnedProjectId((prev) =>
                              prev === project.id ? null : project.id
                            );
                          }}
                        >
                          <span>
                            {isExpanded ? "Highlights" : "Explore Highlights"}
                          </span>
                          <FiChevronDown className="project-expand-chevron" />
                        </button>
                      </div>

                      {/* Smooth Hover / Focus / Tap Expandable Details */}
                      <div
                        id={`project-expand-panel-${project.id}`}
                        className="project-hover-expand"
                        aria-hidden={!isExpanded}
                      >
                        <div className="project-hover-expand-inner">
                          {/* Core Principle or Highlighted Tagline */}
                          {project.corePrinciple ? (
                            <p className="project-principle-inline">
                              “{project.corePrinciple}”
                            </p>
                          ) : (
                            project.id === "bhumi-ai" &&
                            project.tagline && (
                              <p className="project-principle-inline project-tagline-inline">
                                {project.tagline}
                              </p>
                            )
                          )}

                          {/* Non-Clinical Disclaimer if present */}
                          {project.disclaimer && (
                            <div className="project-disclaimer-banner project-disclaimer-compact">
                              <FiAlertCircle className="project-disclaimer-icon" />
                              <span>{project.disclaimer}</span>
                            </div>
                          )}

                          {/* Key Feature Highlights */}
                          <div className="project-features-list">
                            <h4>Key Highlights</h4>
                            <ul>
                              {project.features
                                .slice(0, isPrimary ? 4 : 3)
                                .map((feat, fIdx) => (
                                  <li key={fIdx}>
                                    <FiCheck className="project-feat-check" />
                                    <span>{feat}</span>
                                  </li>
                                ))}
                            </ul>
                          </div>

                          {/* Curated Technology Badges */}
                          <div
                            className="project-tech-section"
                            data-testid={`project-tech-stack-${project.id}`}
                          >
                            <h4>
                              Technology Stack ({project.technologies.length})
                            </h4>
                            <div className="project-tags-wrap">
                              {visibleTechs.map((tech, tIdx) => {
                                const isHighlighted =
                                  techFilter !== "All" &&
                                  (tech
                                    .toLowerCase()
                                    .includes(techFilter.toLowerCase()) ||
                                    (techFilter.toLowerCase() === "gemini ai" &&
                                      tech.toLowerCase().includes("gemini")));
                                return (
                                  <button
                                    type="button"
                                    className={`project-tech-tag ${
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
                              {extraTechCount > 0 && (
                                <button
                                  type="button"
                                  className="project-tech-tag project-tech-more"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openProjectModal(project);
                                  }}
                                  aria-label={`View ${extraTechCount} more technologies for ${project.title}`}
                                  data-cursor="disable"
                                >
                                  +{extraTechCount} more
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons & Unobtrusive Render Cold-Start Note */}
                      <div className="project-card-actions-wrap">
                        <div className="project-card-footer">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-action-btn project-action-live project-action-full"
                              data-testid={`project-live-link-${project.id}`}
                              data-cursor="disable"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`View ${project.title} live demo in a new tab`}
                            >
                              <FiExternalLink />
                              <span>{t.projects.liveDemoBtn}</span>
                              <FiArrowUpRight />
                            </a>
                          )}
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`project-action-btn project-action-gh ${
                              !project.liveUrl && project.documentationUrl
                                ? "project-action-full"
                                : ""
                            }`}
                            data-testid={`project-github-link-${project.id}`}
                            data-cursor="disable"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`View ${project.title} source code on GitHub`}
                          >
                            <FaGithub />
                            <span>
                              {project.sourceCodeLabel || t.projects.sourceBtn}
                            </span>
                            <FiArrowUpRight />
                          </a>
                          {project.documentationUrl && (
                            <a
                              href={project.documentationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-action-btn project-action-docs"
                              data-testid={`project-docs-link-${project.id}`}
                              data-cursor="disable"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`View ${project.title} documentation on GitHub`}
                            >
                              <FiBookOpen />
                              <span>
                                {project.documentationLabel ||
                                  "View Documentation"}
                              </span>
                            </a>
                          )}
                          <button
                            type="button"
                            className="project-action-btn project-action-details"
                            data-testid={`project-details-btn-${project.id}`}
                            aria-label={`View project details for ${project.title}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              openProjectModal(project);
                            }}
                            data-cursor="disable"
                          >
                            <FiLayers />
                            <span>{t.projects.viewDetailsBtn}</span>
                          </button>
                        </div>

                        {project.coldStartNote && (
                          <p
                            className="project-render-note"
                            data-testid={`project-render-note-${project.id}`}
                          >
                            <FiInfo aria-hidden="true" />
                            <span>{project.coldStartNote}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Carousel Scrubber & Slide Dots */}
            {viewMode === "carousel" && (
              <div className="projects-carousel-footer">
                <div
                  className="projects-carousel-progress-bar"
                  ref={progressBarRef}
                  role="slider"
                  aria-label="Scrub through project carousel"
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
                    className="projects-carousel-progress-fill"
                    ref={progressFillRef}
                    data-testid="carousel-progress-fill"
                    style={{
                      width: `${progressPercent}%`,
                    }}
                  />
                </div>

                <div className="projects-carousel-dots">
                  {displayedProjects.map((proj, idx) => (
                    <button
                      key={proj.id}
                      type="button"
                      className={`projects-carousel-dot ${
                        idx === activeIndex ? "active" : ""
                      }`}
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`Go to project ${idx + 1}: ${proj.title}`}
                      data-cursor="disable"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Detailed Project Case Study Modal */}
      <ProjectDetailModal
        project={selectedProject}
        projects={displayedProjects}
        onSelectProject={openProjectModal}
        onClose={closeProjectModal}
      />
    </section>
  );
};

export default Projects;
