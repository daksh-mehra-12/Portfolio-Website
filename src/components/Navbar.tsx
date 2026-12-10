import { useEffect, useRef, useState } from "react";
import HoverLinks from "./HoverLinks";
import "./styles/Navbar.css";
import {
  PROFILE_INFO,
  getResumeNewTabProps,
  calculateScrollProgress,
} from "../data/portfolioData";
import { useLanguage } from "../context/LanguageContext";
import {
  FiDownload,
  FiMenu,
  FiX,
  FiMail,
  FiArrowUpRight,
  FiVolume2,
  FiVolumeX,
  FiHome,
  FiGrid,
  FiCpu,
  FiGlobe,
} from "react-icons/fi";
import {
  smoothScrollToSelector,
  smoothScrollToY,
} from "../utils/smoothScroll";

export const smoother = {
  paused: (_state?: boolean) => {},
  scrollTo: (target: string) => {
    smoothScrollToSelector(target, { offsetPx: 78 });
  },
  scrollTop: (val?: number) => {
    if (typeof val === "number") {
      smoothScrollToY(val);
    }
  },
};

interface NavbarProps {
  soundEnabled?: boolean;
  onToggleSound?: () => void;
}

const Navbar = ({
  soundEnabled = true,
  onToggleSound,
}: NavbarProps) => {
  const { language, toggleLanguage, t } = useLanguage();
  const resumeProps = getResumeNewTabProps();
  const [activeSection, setActiveSection] = useState<string>("landing");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  const progressTrackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const scrolledRef = useRef<boolean>(false);
  const activeSectionRef = useRef<string>("landing");

  const navItems = [
    { label: t.nav.about, href: "#about", id: "about" },
    { label: t.nav.experience, href: "#career", id: "career" },
    { label: t.nav.projects, href: "#work", id: "work" },
    { label: t.nav.skills, href: "#tech", id: "tech" },
    { label: t.nav.education, href: "#education", id: "education" },
    { label: t.nav.contact, href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    let rafId = 0;
    const updateOnScroll = () => {
      rafId = 0;
      const scrollTop = Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0
      );
      const scrollHeight = Math.max(
        document.documentElement.scrollHeight || 0,
        document.body.scrollHeight || 0
      );
      const clientHeight =
        window.innerHeight || document.documentElement.clientHeight || 0;

      const isNowScrolled = scrollTop > 40;
      if (isNowScrolled !== scrolledRef.current) {
        scrolledRef.current = isNowScrolled;
        setScrolled(isNowScrolled);
      }

      const progress = calculateScrollProgress(
        scrollTop,
        scrollHeight,
        clientHeight
      );
      if (progressFillRef.current) {
        progressFillRef.current.style.width = `${progress}%`;
      }
      if (progressTrackRef.current) {
        const roundedProgress = String(Math.round(progress));
        progressTrackRef.current.setAttribute("aria-valuenow", roundedProgress);
        progressTrackRef.current.setAttribute(
          "data-scroll-progress",
          roundedProgress
        );
      }

      const sections = [
        "about",
        "what-i-do",
        "career",
        "work",
        "tech",
        "education",
        "contact",
      ];
      const scrollPos = scrollTop + 250;
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            if (activeSectionRef.current !== s) {
              activeSectionRef.current = s;
              setActiveSection(s);
            }
            break;
          }
        }
      }
    };

    const handleScroll = () => {
      updateOnScroll();
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      capture: true,
      passive: true,
    });
    document.addEventListener("scroll", handleScroll, {
      capture: true,
      passive: true,
    });
    document.body.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    updateOnScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll, { capture: true });
      document.removeEventListener("scroll", handleScroll, { capture: true });
      document.body.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    smoothScrollToSelector(href, { offsetPx: 78 });
  };

  return (
    <>
      {/* Subtle Top-of-Viewport Horizontal Scroll Progress Bar */}
      <div
        ref={progressTrackRef}
        className="viewport-scroll-progress-track"
        role="progressbar"
        aria-label="Portfolio scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        data-testid="scroll-progress-bar"
      >
        <div
          ref={progressFillRef}
          className="viewport-scroll-progress-fill"
          style={{ width: "0%" }}
        />
      </div>

      <header
        className={`header ${scrolled ? "header-scrolled" : ""}`}
        role="banner"
      >
        <a
          href="#landingDiv"
          className="navbar-title"
          data-cursor="disable"
          aria-label="Daksh Mehra Home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#landingDiv");
          }}
        >
          <span className="navbar-monogram">DM</span>
          <span className="navbar-name">{PROFILE_INFO.name}</span>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="desktop-nav"
          role="navigation"
          aria-label="Main Navigation"
        >
          <ul>
            {navItems.map((item) => (
              <li
                key={item.id}
                className={activeSection === item.id ? "nav-active" : ""}
              >
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  data-cursor="disable"
                >
                  <HoverLinks text={item.label} />
                </a>
              </li>
            ))}
            <li className="nav-cta-group">
              <a
                href={resumeProps.href}
                target={resumeProps.target}
                rel={resumeProps.rel}
                className="nav-download-cv-btn"
                data-testid="top-download-resume-btn"
                data-cursor="disable"
                aria-label="Download Resume (opens PDF in new tab)"
              >
                <FiDownload className="nav-cv-icon" />
                <span>{t.nav.downloadResume}</span>
                <FiArrowUpRight className="nav-cv-ext-icon" />
              </a>
              {onToggleSound && (
                <button
                  type="button"
                  onClick={onToggleSound}
                  className={`nav-sound-toggle-btn ${
                    soundEnabled ? "sound-on" : "sound-off"
                  }`}
                  data-testid="sound-toggle-btn"
                  data-cursor="disable"
                  aria-label={
                    soundEnabled ? "Mute click sound" : "Enable click sound"
                  }
                  aria-pressed={soundEnabled}
                  title={
                    soundEnabled
                      ? "Click sound: ON (Click to mute)"
                      : "Click sound: OFF (Click to enable)"
                  }
                >
                  {soundEnabled ? <FiVolume2 /> : <FiVolumeX />}
                </button>
              )}
              <button
                type="button"
                onClick={toggleLanguage}
                className={`nav-lang-switcher-btn lang-${language}`}
                data-testid="language-switcher-btn"
                data-lang-active={language}
                data-cursor="disable"
                aria-label={t.switchButtonTitle}
                title={t.switchButtonTitle}
              >
                <FiGlobe className="nav-lang-icon" />
                <span className="nav-lang-opt" data-active={language === "en"}>
                  EN
                </span>
                <span className="nav-lang-sep" aria-hidden="true">
                  /
                </span>
                <span className="nav-lang-opt" data-active={language === "hi"}>
                  हिं
                </span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Mobile Top Action & Hamburger Toggle */}
        <div className="mobile-nav-toggle-wrap">
          <a
            href={resumeProps.href}
            target={resumeProps.target}
            rel={resumeProps.rel}
            className="nav-download-cv-btn mobile-cv-pill"
            data-testid="mobile-top-download-resume-btn"
            data-cursor="disable"
            aria-label="Download Resume (opens PDF in new tab)"
          >
            <FiDownload className="nav-cv-icon" />
            <span>{t.nav.downloadResume}</span>
          </a>
          <button
            type="button"
            onClick={toggleLanguage}
            className={`nav-lang-switcher-btn mobile-lang-btn lang-${language}`}
            data-testid="mobile-language-switcher-btn"
            data-lang-active={language}
            data-cursor="disable"
            aria-label={t.switchButtonTitle}
            title={t.switchButtonTitle}
          >
            <FiGlobe className="nav-lang-icon" />
            <span>{language === "en" ? "हिं" : "EN"}</span>
          </button>
          {onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              className={`nav-sound-toggle-btn mobile-sound-btn ${
                soundEnabled ? "sound-on" : "sound-off"
              }`}
              data-testid="mobile-sound-toggle-btn"
              data-cursor="disable"
              aria-label={
                soundEnabled ? "Mute click sound" : "Enable click sound"
              }
              aria-pressed={soundEnabled}
            >
              {soundEnabled ? <FiVolume2 /> : <FiVolumeX />}
            </button>
          )}
          <button
            type="button"
            className="mobile-hamburger-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            data-cursor="disable"
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`mobile-menu-drawer ${isMobileMenuOpen ? "open" : ""}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="mobile-menu-inner">
          <div className="mobile-menu-brand">
            <span className="navbar-monogram">DM</span>
            <div className="mobile-menu-brand-text">
              <h4>{PROFILE_INFO.name}</h4>
              <p>{t.hero.roleTitle}</p>
            </div>
          </div>

          <nav
            className="mobile-nav-links"
            role="navigation"
            aria-label="Mobile Navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`mobile-nav-item ${
                  activeSection === item.id ? "active" : ""
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
              >
                <span>{item.label}</span>
                <FiArrowUpRight className="mobile-nav-arrow" />
              </a>
            ))}
          </nav>

          <div className="mobile-menu-footer">
            <a
              href={resumeProps.href}
              target={resumeProps.target}
              rel={resumeProps.rel}
              className="mobile-menu-resume-btn"
              onClick={() => {
                setIsMobileMenuOpen(false);
              }}
            >
              <FiDownload />
              <span>{t.nav.downloadResume} (PDF)</span>
              <FiArrowUpRight />
            </a>

            <a
              href={`mailto:${PROFILE_INFO.email}`}
              className="mobile-menu-email-link"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FiMail />
              <span>{PROFILE_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Backdrop overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="mobile-menu-backdrop"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Bottom Quick-Navigation Bar for Thumb Ergonomics */}
      <nav
        className="mobile-bottom-nav"
        data-testid="mobile-bottom-nav"
        aria-label="Mobile quick navigation"
      >
        <a
          href="#landingDiv"
          className={`mobile-bottom-nav-item ${
            activeSection === "landing" || activeSection === "about"
              ? "active"
              : ""
          }`}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#landingDiv");
          }}
        >
          <FiHome />
          <span>{t.nav.home}</span>
        </a>
        <a
          href="#work"
          className={`mobile-bottom-nav-item ${
            activeSection === "work" ? "active" : ""
          }`}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#work");
          }}
        >
          <FiGrid />
          <span>{t.nav.projects}</span>
        </a>
        <a
          href="#tech"
          className={`mobile-bottom-nav-item ${
            activeSection === "tech" ? "active" : ""
          }`}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#tech");
          }}
        >
          <FiCpu />
          <span>{t.nav.skills}</span>
        </a>
        <a
          href={resumeProps.href}
          target={resumeProps.target}
          rel={resumeProps.rel}
          className="mobile-bottom-nav-item resume-accent"
          aria-label="Open PDF Resume in new tab"
        >
          <FiDownload />
          <span>{t.nav.resume}</span>
        </a>
        <a
          href="#contact"
          className={`mobile-bottom-nav-item ${
            activeSection === "contact" ? "active" : ""
          }`}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#contact");
          }}
        >
          <FiMail />
          <span>{t.nav.contact}</span>
        </a>
      </nav>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
