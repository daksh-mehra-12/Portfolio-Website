import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUpRight,
  FiSend,
  FiCopy,
  FiCheck,
  FiDownload,
  FiCode,
  FiBriefcase,
  FiAlertCircle,
  FiCheckCircle,
} from "react-icons/fi";
import "./styles/Contact.css";
import {
  PROFILE_INFO,
  getResumeNewTabProps,
  getRecruiterSocialLinks,
  copyTextToClipboard,
  validateContactForm,
  ContactFormErrors,
} from "../data/portfolioData";
import { useLanguage } from "../context/LanguageContext";

const Contact = () => {
  const { t } = useLanguage();
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState<{ email?: boolean; message?: boolean }>({});
  const [formErrors, setFormErrors] = useState<ContactFormErrors>({});
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const socialLinks = getRecruiterSocialLinks();
  const resumeProps = getResumeNewTabProps();

  const handleCopy = async (text: string, type: string) => {
    await copyTextToClipboard(text);
    setCopiedType(type);
    window.setTimeout(() => {
      setCopiedType((prev) => (prev === type ? null : prev));
    }, 2500);
  };

  const runValidation = (nextEmail: string, nextMessage: string) => {
    const result = validateContactForm({
      name,
      email: nextEmail,
      subject,
      message: nextMessage,
    });
    setFormErrors(result.errors);
    return result;
  };

  const handleEmailChange = (value: string) => {
    setSenderEmail(value);
    if (submittedSuccess) setSubmittedSuccess(false);
    if (touched.email) {
      runValidation(value, message);
    }
  };

  const handleMessageChange = (value: string) => {
    setMessage(value);
    if (submittedSuccess) setSubmittedSuccess(false);
    if (touched.message) {
      runValidation(senderEmail, value);
    }
  };

  const handleBlur = (field: "email" | "message") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    runValidation(senderEmail, message);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, message: true });
    const validation = runValidation(senderEmail, message);

    if (!validation.isValid) {
      setSubmittedSuccess(false);
      return;
    }

    setSubmittedSuccess(true);

    const mailtoSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || senderEmail.trim()}`
    );
    const mailtoBody = encodeURIComponent(
      `Hello Daksh,\n\n${message.trim()}\n\nFrom: ${name.trim() || "Visitor"}\nEmail: ${senderEmail.trim()}`
    );
    window.location.href = `mailto:${PROFILE_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <section
      className="contact-section section-container scroll-reveal-section"
      id="contact"
      data-scroll-section="contact"
      data-testid="contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="contact-container">
        <div className="contact-header">
          <span className="contact-kicker">
            <FiBriefcase /> {t.contact.kicker}
          </span>
          <h2 id="contact-heading">
            {t.contact.titleMain} <span>{t.contact.titleAccent}</span>
          </h2>
          <p className="contact-subtitle">{t.contact.subtitle}</p>
        </div>

        {/* Prominent Recruiter Quick-Action Bar: Copy Email + LinkedIn + GitHub */}
        <div className="recruiter-quick-bar" data-testid="recruiter-contact-bar">
          <div className="recruiter-email-spotlight">
            <div className="recruiter-email-meta">
              <span className="recruiter-email-badge">
                {t.contact.recruiterBadge}
              </span>
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="recruiter-email-address"
                data-cursor="disable"
              >
                <FiMail className="recruiter-mail-icon" />
                <span>{PROFILE_INFO.email}</span>
              </a>
            </div>

            <div className="recruiter-email-actions">
              <button
                type="button"
                className={`copy-email-cta-btn ${
                  copiedType === "email-hero" ? "copied" : ""
                }`}
                onClick={() => handleCopy(PROFILE_INFO.email, "email-hero")}
                data-cursor="disable"
                data-testid="copy-email-btn"
                aria-label="Copy Email Address"
              >
                {copiedType === "email-hero" ? (
                  <>
                    <FiCheck className="copy-cta-icon" />
                    <span>{t.contact.emailCopied}</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="copy-cta-icon" />
                    <span>{t.contact.copyEmail}</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE_INFO.email}?subject=${encodeURIComponent(
                  "Opportunity Inquiry — Daksh Mehra"
                )}`}
                className="send-email-direct-btn"
                data-cursor="disable"
              >
                <FiSend />
                <span>{t.contact.emailNow}</span>
              </a>
            </div>
          </div>

          {/* Prominent Social Media Cards (LinkedIn, GitHub, LeetCode) */}
          <div className="recruiter-socials-grid">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`recruiter-social-card social-card-${social.id}`}
                data-cursor="disable"
                data-testid={`contact-social-${social.id}`}
                aria-label={`${PROFILE_INFO.name} ${social.label} Profile`}
              >
                <div className="recruiter-social-icon">
                  {social.id === "linkedin" && <FaLinkedinIn />}
                  {social.id === "github" && <FaGithub />}
                  {social.id === "leetcode" && <FiCode />}
                </div>
                <div className="recruiter-social-info">
                  <div className="recruiter-social-top">
                    <strong>{social.label}</strong>
                    <span className="recruiter-social-tag">{social.badge}</span>
                  </div>
                  <span className="recruiter-social-handle">{social.handle}</span>
                </div>
                <FiArrowUpRight className="recruiter-social-arrow" />
              </a>
            ))}
          </div>
        </div>

        <div className="contact-main-grid">
          {/* Contact Details & Resume */}
          <div className="contact-info-panel">
            <h3>{t.contact.directChannels}</h3>

            <div className="contact-channel-card" data-cursor="disable">
              <div className="channel-icon">
                <FiMail />
              </div>
              <div className="channel-details">
                <span className="channel-label">{t.contact.officialEmail}</span>
                <a href={`mailto:${PROFILE_INFO.email}`} className="channel-value">
                  {PROFILE_INFO.email}
                </a>
              </div>
              <button
                type="button"
                className={`copy-btn ${copiedType === "email" ? "copied" : ""}`}
                onClick={() => handleCopy(PROFILE_INFO.email, "email")}
                aria-label="Copy email address"
                title="Copy email to clipboard"
              >
                {copiedType === "email" ? <FiCheck /> : <FiCopy />}
                <span className="copy-btn-text">
                  {copiedType === "email" ? t.footer.copied : t.contact.copyEmail}
                </span>
              </button>
            </div>

            <div className="contact-channel-card" data-cursor="disable">
              <div className="channel-icon">
                <FiPhone />
              </div>
              <div className="channel-details">
                <span className="channel-label">{t.contact.phoneWhatsapp}</span>
                <a href={`tel:${PROFILE_INFO.phone}`} className="channel-value">
                  {PROFILE_INFO.phone}
                </a>
              </div>
              <button
                type="button"
                className={`copy-btn ${copiedType === "phone" ? "copied" : ""}`}
                onClick={() => handleCopy(PROFILE_INFO.phone, "phone")}
                aria-label="Copy phone number"
                title="Copy phone to clipboard"
              >
                {copiedType === "phone" ? <FiCheck /> : <FiCopy />}
                <span className="copy-btn-text">
                  {copiedType === "phone" ? t.footer.copied : t.footer.copy}
                </span>
              </button>
            </div>

            <div className="contact-channel-card" data-cursor="disable">
              <div className="channel-icon">
                <FiMapPin />
              </div>
              <div className="channel-details">
                <span className="channel-label">{t.contact.locationInst}</span>
                <span className="channel-value">
                  {t.about.locationValue} &bull; JECRC Foundation
                </span>
              </div>
            </div>

            <h3 style={{ marginTop: "28px" }}>{t.contact.officialResumeProfiles}</h3>
            <div className="contact-social-row">
              <a
                href={resumeProps.href}
                target={resumeProps.target}
                rel={resumeProps.rel}
                className="contact-social-btn contact-resume-highlight"
                data-cursor="disable"
                aria-label="Download Daksh Mehra Official Resume PDF in new tab"
              >
                <FiDownload />
                <span>{t.contact.downloadOfficialResume}</span>
                <FiArrowUpRight />
              </a>
              <a
                href={PROFILE_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
                data-cursor="disable"
              >
                <FaLinkedinIn />
                <span>LinkedIn — /in/daksh-mehra</span>
                <FiArrowUpRight />
              </a>
              <a
                href={PROFILE_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
                data-cursor="disable"
              >
                <FaGithub />
                <span>GitHub — @daksh-mehra-12</span>
                <FiArrowUpRight />
              </a>
              <a
                href={PROFILE_INFO.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
                data-cursor="disable"
              >
                <FiCode />
                <span>LeetCode — /u/CkddHtBNWB</span>
                <FiArrowUpRight />
              </a>
            </div>
          </div>

          {/* Interactive Contact Me Form with Email & Message Validation */}
          <div className="contact-form-panel">
            <h3>{t.contact.sendMessageTitle}</h3>
            <form
              onSubmit={handleSubmit}
              className="contact-form"
              noValidate
              data-testid="contact-me-form"
            >
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="contact-name">{t.contact.yourName}</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder={t.contact.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">
                    {t.contact.yourEmail} <span className="required-star">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="recruiter@company.com"
                    value={senderEmail}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    onBlur={() => handleBlur("email")}
                    aria-invalid={Boolean(touched.email && formErrors.email)}
                    aria-describedby={
                      touched.email && formErrors.email
                        ? "contact-email-error"
                        : undefined
                    }
                    className={
                      touched.email
                        ? formErrors.email
                          ? "input-error"
                          : senderEmail.trim()
                          ? "input-valid"
                          : ""
                        : ""
                    }
                  />
                  {touched.email && formErrors.email && (
                    <span
                      id="contact-email-error"
                      className="form-error-msg"
                      role="alert"
                      data-testid="contact-email-error"
                    >
                      <FiAlertCircle />
                      <span>{formErrors.email}</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">{t.contact.subject}</label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder={t.contact.subjectPlaceholder}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="form-group">
                <div className="form-label-row">
                  <label htmlFor="contact-message">
                    {t.contact.messageLabel} <span className="required-star">*</span>
                  </label>
                  <span
                    className={`form-char-hint ${
                      message.trim().length >= 10 ? "char-valid" : ""
                    }`}
                  >
                    {message.trim().length} / 10+ chars
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Hi Daksh, we would love to connect with you regarding..."
                  value={message}
                  onChange={(e) => handleMessageChange(e.target.value)}
                  onBlur={() => handleBlur("message")}
                  aria-invalid={Boolean(touched.message && formErrors.message)}
                  aria-describedby={
                    touched.message && formErrors.message
                      ? "contact-message-error"
                      : undefined
                  }
                  className={
                    touched.message
                      ? formErrors.message
                        ? "input-error"
                        : message.trim()
                        ? "input-valid"
                        : ""
                      : ""
                  }
                />
                {touched.message && formErrors.message && (
                  <span
                    id="contact-message-error"
                    className="form-error-msg"
                    role="alert"
                    data-testid="contact-message-error"
                  >
                    <FiAlertCircle />
                    <span>{formErrors.message}</span>
                  </span>
                )}
              </div>

              {submittedSuccess && (
                <div
                  className="form-success-banner"
                  role="status"
                  data-testid="contact-form-success"
                >
                  <FiCheckCircle className="form-success-icon" />
                  <span>
                    Validation passed! Your message is ready and your email client has been launched.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="contact-submit-btn"
                data-cursor="disable"
                data-testid="contact-submit-btn"
              >
                <span>{t.contact.sendBtn}</span>
                <FiSend />
              </button>
              <p className="form-note">{t.contact.formNote}</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

