import { useState } from "react";
import "./styles/SkillsMarquee.css";
import {
  filterMarqueeSkills,
  getMarqueeSkillsTrack,
  MARQUEE_SKILLS,
  MarqueeDomainFilter,
  MarqueeSkillItem,
} from "../data/portfolioData";
import { useLanguage } from "../context/LanguageContext";
import {
  FiCode,
  FiCpu,
  FiDatabase,
  FiLayers,
  FiPause,
  FiPlay,
  FiServer,
  FiTerminal,
} from "react-icons/fi";

const SKILL_ICON_MAP: Record<string, React.ReactNode> = {
  Python: <FiTerminal />,
  TensorFlow: <FiCpu />,
  PyTorch: <FiCpu />,
  React: <FiLayers />,
  SQL: <FiDatabase />,
  "Scikit-learn": <FiCpu />,
  FastAPI: <FiServer />,
  Flask: <FiServer />,
  Pandas: <FiDatabase />,
  NumPy: <FiCpu />,
  TypeScript: <FiCode />,
  SQLAlchemy: <FiDatabase />,
  OpenCV: <FiCpu />,
  "Data Structures & Algorithms": <FiCode />,
};

interface SkillsMarqueeProps {
  variant?: "section" | "embedded";
}

const SkillsMarquee = ({ variant = "section" }: SkillsMarqueeProps) => {
  const { t } = useLanguage();
  const [domainFilter, setDomainFilter] = useState<MarqueeDomainFilter>("all");
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [selectedSkill, setSelectedSkill] = useState<MarqueeSkillItem>(
    MARQUEE_SKILLS[0]
  );

  const domainFilters: { label: string; value: MarqueeDomainFilter }[] = [
    { label: t.marquee.filterAll, value: "all" },
    { label: t.marquee.filterAi, value: "AI & ML" },
    { label: t.marquee.filterBackend, value: "Backend & Data" },
    { label: t.marquee.filterFrontend, value: "Frontend & CS" },
  ];

  const filteredSkills = filterMarqueeSkills(MARQUEE_SKILLS, domainFilter);
  const primaryTrack = getMarqueeSkillsTrack(filteredSkills, 2);

  const isSection = variant === "section";

  return (
    <section
      id={isSection ? "skills-marquee" : undefined}
      className={`skills-marquee-shell ${
        isSection
          ? "skills-marquee-section section-container scroll-reveal-section"
          : "skills-marquee-embedded"
      } ${isPaused ? "is-paused" : ""}`}
      data-scroll-section={isSection ? "skills-marquee" : undefined}
      data-testid={isSection ? "skills-marquee" : "techstack-skills-marquee"}
      aria-label="Technical skills horizontal marquee"
    >
      <div className="skills-marquee-top-bar">
        <div className="skills-marquee-title-group">
          <span className="skills-marquee-kicker">{t.marquee.kicker}</span>
          {isSection ? (
            <h2 className="skills-marquee-heading">
              {t.marquee.titleMain} <span>{t.marquee.titleAccent}</span>
            </h2>
          ) : (
            <h3 className="skills-marquee-subheading">
              Continuous Technical Skills Stream
            </h3>
          )}
        </div>

        <div className="skills-marquee-controls">
          <div
            className="skills-marquee-filter-group"
            role="group"
            aria-label="Filter marquee skills by domain"
          >
            {domainFilters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                className={`skills-marquee-filter-btn ${
                  domainFilter === filter.value ? "active" : ""
                }`}
                onClick={() => {
                  setDomainFilter(filter.value);
                  const nextList = filterMarqueeSkills(
                    MARQUEE_SKILLS,
                    filter.value
                  );
                  if (nextList.length > 0) {
                    setSelectedSkill(nextList[0]);
                  }
                }}
                data-cursor="disable"
              >
                {filter.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`skills-marquee-pause-btn ${isPaused ? "paused" : ""}`}
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            aria-label={
              isPaused ? "Resume skills marquee" : "Pause skills marquee"
            }
            data-testid={
              isSection ? "marquee-pause-btn" : "embedded-marquee-pause-btn"
            }
            data-cursor="disable"
          >
            {isPaused ? <FiPlay /> : <FiPause />}
            <span>{isPaused ? t.marquee.resume : t.marquee.pause}</span>
          </button>
        </div>
      </div>

      {/* Single Horizontal Auto-Scrolling Marquee Track */}
      <div className="skills-marquee-viewport">
        <div
          className="skills-marquee-track"
          data-testid={
            isSection
              ? "skills-marquee-track"
              : "embedded-skills-marquee-track"
          }
        >
          {primaryTrack.map((item) => {
            const isSelected = selectedSkill.name === item.name;
            return (
              <button
                key={item.id}
                type="button"
                className={`skills-marquee-pill accent-${item.accent} ${
                  isSelected ? "selected" : ""
                }`}
                data-skill-name={item.name}
                onClick={() => setSelectedSkill(item)}
                data-cursor="disable"
              >
                <span className="skills-marquee-icon" aria-hidden="true">
                  {SKILL_ICON_MAP[item.name] || <FiCode />}
                </span>
                <div className="skills-marquee-text">
                  <span className="skills-marquee-name">{item.name}</span>
                  <span className="skills-marquee-cat">
                    {item.category} · {item.domain}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Skill Spotlight Bar */}
      <div
        className="skills-marquee-spotlight"
        data-testid={
          isSection ? "skills-marquee-spotlight" : "embedded-marquee-spotlight"
        }
      >
        <div className="skills-marquee-spotlight-meta">
          <strong className="skills-marquee-spotlight-name">
            {selectedSkill.name}
          </strong>
          <span className="skills-marquee-spotlight-sep" aria-hidden="true">
            ·
          </span>
          <span className="skills-marquee-spotlight-domain">
            {selectedSkill.category} ({selectedSkill.domain})
          </span>
        </div>
        <p className="skills-marquee-spotlight-desc">
          {selectedSkill.highlight}
        </p>
      </div>
    </section>
  );
};

export default SkillsMarquee;
