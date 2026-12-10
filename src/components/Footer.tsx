import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUpRight,
  FiArrowUp,
  FiCopy,
  FiCheck,
  FiFileText,
  FiCode,
} from "react-icons/fi";
import "./styles/Footer.css";
import {
  getFooterContactData,
  getResumeNewTabProps,
  copyTextToClipboard,
} from "../data/portfolioData";
import { useLanguage } from "../context/LanguageContext";
import {
  smoothScrollToSelector,
  smoothScrollToY,
} from "../utils/smoothScroll";

const Footer = () => {
  const { t } = useLanguage();
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const footerData = getFooterContactData();
  const resumeProps = getResumeNewTabProps();

  const handleCopy = async (value: string, field: "email" | "phone") => {
    await copyTextToClipboard(value);
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 2200);
  };

  const scrollToTop = () => {
    smoothScrollToY(0);
  };

  const handleFooterAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    smoothScrollToSelector(href, { offsetPx: 78 });
  };

  return (
    <footer
      className="site-footer-section scroll-reveal-section"
      id="footer"
      data-scroll-section="footer"
      data-testid="portfolio-footer"
      role="contentinfo"
      aria-label="Portfolio Footer with Contact Information and Social Links"
    >
      <div className="site-footer-glow" aria-hidden="true" />
      <div className="site-footer-container section-container">
        {/* Top Grid: Brand Bio | Contact Info & Email | LinkedIn & GitHub Profiles | Quick Nav */}
        <div className="site-footer-grid">
          {/* Column 1: Brand & Resume */}
          <div className="site-footer-col site-footer-brand-col">
            <div className="site-footer-brand-header">
              <span className="site-footer-monogram">DM</span>
              <div>
                <h3 className="site-footer-name">{footerData.name}</h3>
                <p className="site-footer-role">{t.footer.role}</p>
              </div>
            </div>
            <p className="site-footer-bio">{t.footer.bio}</p>
            <div className="site-footer-cta-row">
              <a
                href={resumeProps.href}
                target={resumeProps.target}
                rel={resumeProps.rel}
                className="site-footer-resume-btn"
                data-testid="footer-download-resume-btn"
                data-cursor="disable"
                aria-label="Open Daksh Mehra PDF Resume in a new browser tab"
              >
                <FiFileText />
                <span>{t.nav.downloadResume} (PDF)</span>
                <FiArrowUpRight />
              </a>
            </div>
          </div>

          {/* Column 2: Direct Contact Information & Email Address */}
          <div
            className="site-footer-col site-footer-contact-col"
            data-testid="footer-contact-info"
          >
            <h4 className="site-footer-col-title">
              {t.footer.contactInfoTitle}
            </h4>
            <ul className="site-footer-contact-list">
              <li className="site-footer-contact-item">
                <div className="site-footer-contact-icon">
                  <FiMail />
                </div>
                <div className="site-footer-contact-body">
                  <span className="site-footer-contact-label">
                    {t.footer.emailLabel}
                  </span>
                  <div className="site-footer-contact-value-row">
                    <a
                      href={`mailto:${footerData.email}`}
                      className="site-footer-contact-link"
                      data-testid="footer-email-link"
                      data-cursor="disable"
                    >
                      {footerData.email}
                    </a>
                    <button
                      type="button"
                      className={`site-footer-copy-chip ${
                        copiedField === "email" ? "copied" : ""
                      }`}
                      onClick={() => handleCopy(footerData.email, "email")}
                      data-testid="footer-copy-email-btn"
                      data-cursor="disable"
                      aria-label="Copy email address"
                      title="Copy email address"
                    >
                      {copiedField === "email" ? <FiCheck /> : <FiCopy />}
                      <span>
                        {copiedField === "email"
                          ? t.footer.copied
                          : t.footer.copy}
                      </span>
                    </button>
                  </div>
                </div>
              </li>

              <li className="site-footer-contact-item">
                <div className="site-footer-contact-icon">
                  <FiPhone />
                </div>
                <div className="site-footer-contact-body">
                  <span className="site-footer-contact-label">
                    {t.footer.phoneLabel}
                  </span>
                  <div className="site-footer-contact-value-row">
                    <a
                      href={`tel:${footerData.phone}`}
                      className="site-footer-contact-link"
                      data-testid="footer-phone-link"
                      data-cursor="disable"
                    >
                      {footerData.phone}
                    </a>
                    <button
                      type="button"
                      className={`site-footer-copy-chip ${
                        copiedField === "phone" ? "copied" : ""
                      }`}
                      onClick={() => handleCopy(footerData.phone, "phone")}
                      data-cursor="disable"
                      aria-label="Copy phone number"
                      title="Copy phone number"
                    >
                      {copiedField === "phone" ? <FiCheck /> : <FiCopy />}
                      <span>
                        {copiedField === "phone"
                          ? t.footer.copied
                          : t.footer.copy}
                      </span>
                    </button>
                  </div>
                </div>
              </li>

              <li className="site-footer-contact-item">
                <div className="site-footer-contact-icon">
                  <FiMapPin />
                </div>
                <div className="site-footer-contact-body">
                  <span className="site-footer-contact-label">
                    {t.footer.locationLabel}
                  </span>
                  <span className="site-footer-contact-text">
                    {footerData.location}
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 3: LinkedIn & GitHub Profile Cards */}
          <div className="site-footer-col site-footer-profiles-col">
            <h4 className="site-footer-col-title">{t.footer.profilesTitle}</h4>
            <div className="site-footer-profile-cards">
              <a
                href={footerData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-profile-card"
                data-testid="footer-linkedin-link"
                data-cursor="disable"
                aria-label="Visit Daksh Mehra LinkedIn Profile"
              >
                <span className="site-footer-profile-icon linkedin">
                  <FaLinkedinIn />
                </span>
                <span className="site-footer-profile-meta">
                  <strong>LinkedIn Profile</strong>
                  <small>linkedin.com/in/daksh-mehra</small>
                </span>
                <FiArrowUpRight className="site-footer-profile-arrow" />
              </a>

              <a
                href={footerData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-profile-card"
                data-testid="footer-github-link"
                data-cursor="disable"
                aria-label="Visit Daksh Mehra GitHub Profile"
              >
                <span className="site-footer-profile-icon github">
                  <FaGithub />
                </span>
                <span className="site-footer-profile-meta">
                  <strong>GitHub Profile</strong>
                  <small>github.com/daksh-mehra-12</small>
                </span>
                <FiArrowUpRight className="site-footer-profile-arrow" />
              </a>

              <a
                href={footerData.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-profile-card"
                data-testid="footer-leetcode-link"
                data-cursor="disable"
                aria-label="Visit Daksh Mehra LeetCode Profile"
              >
                <span className="site-footer-profile-icon leetcode">
                  <FiCode />
                </span>
                <span className="site-footer-profile-meta">
                  <strong>LeetCode Profile</strong>
                  <small>leetcode.com/u/CkddHtBNWB</small>
                </span>
                <FiArrowUpRight className="site-footer-profile-arrow" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Quick Links, Social Media Icon Buttons with Scale Hover, & Copyright */}
        <div className="site-footer-bottom-bar">
          <div
            className="site-footer-quick-links"
            aria-label="Footer navigation"
          >
            <a
              href="#about"
              onClick={(e) => handleFooterAnchor(e, "#about")}
              data-cursor="disable"
            >
              {t.nav.about}
            </a>
            <a
              href="#career"
              onClick={(e) => handleFooterAnchor(e, "#career")}
              data-cursor="disable"
            >
              {t.nav.experience}
            </a>
            <a
              href="#work"
              onClick={(e) => handleFooterAnchor(e, "#work")}
              data-cursor="disable"
            >
              {t.nav.projects}
            </a>
            <a
              href="#tech"
              onClick={(e) => handleFooterAnchor(e, "#tech")}
              data-cursor="disable"
            >
              {t.nav.skills}
            </a>
            <a
              href="#education"
              onClick={(e) => handleFooterAnchor(e, "#education")}
              data-cursor="disable"
            >
              {t.nav.education}
            </a>
            <a
              href="#contact"
              onClick={(e) => handleFooterAnchor(e, "#contact")}
              data-cursor="disable"
            >
              {t.nav.contact}
            </a>
          </div>

          <div
            className="footer-social-icons"
            data-testid="footer-social-icons"
            aria-label="Social media profiles"
          >
            <a
              href={footerData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-icon-link"
              aria-label="GitHub Profile"
              title="GitHub — @daksh-mehra-12"
              data-cursor="disable"
            >
              <FaGithub />
            </a>
            <a
              href={footerData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-icon-link"
              aria-label="LinkedIn Profile"
              title="LinkedIn — /in/daksh-mehra"
              data-cursor="disable"
            >
              <FaLinkedinIn />
            </a>
            <a
              href={footerData.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-icon-link"
              aria-label="LeetCode Profile"
              title="LeetCode — /u/CkddHtBNWB"
              data-cursor="disable"
            >
              <FiCode />
            </a>
            <a
              href={`mailto:${footerData.email}`}
              className="footer-social-icon-link"
              aria-label="Email Daksh Mehra"
              title={`Email — ${footerData.email}`}
              data-cursor="disable"
            >
              <FiMail />
            </a>
          </div>

          <div className="site-footer-copyright-group">
            <span className="site-footer-copyright">
              &copy; {new Date().getFullYear()} {footerData.name}.{" "}
              {t.footer.allRightsReserved}
            </span>
            <button
              type="button"
              className="site-footer-top-btn"
              onClick={scrollToTop}
              data-cursor="disable"
              aria-label="Back to top"
            >
              <FiArrowUp />
              <span>{t.footer.backToTop}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
