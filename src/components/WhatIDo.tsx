import { useState } from "react";
import "./styles/WhatIDo.css";
import { FiCpu, FiServer, FiTerminal } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";

const PILLAR_CONFIG = [
  {
    id: "ai-ml",
    icon: FiCpu,
    skills: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Machine Learning",
      "Data Analytics",
      "OpenCV",
      "Speech Recognition",
    ],
  },
  {
    id: "backend-fullstack",
    icon: FiServer,
    skills: [
      "Python",
      "FastAPI",
      "Flask",
      "SQLAlchemy",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "SQL",
    ],
  },
  {
    id: "systems-automation",
    icon: FiTerminal,
    skills: [
      "Python",
      "pyttsx3",
      "JobSpy",
      "BeautifulSoup",
      "pypdf",
      "Threading",
      "Git & GitHub",
      "Postman",
    ],
  },
] as const;

const WhatIDo = () => {
  const { t } = useLanguage();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);

  const handleCardToggle = (index: number) => {
    setPinnedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div
      className="whatIDO scroll-reveal-section"
      id="what-i-do"
      data-scroll-section="what-i-do"
    >
      <div className="what-box what-title-box">
        <h2 className="what-main-title">
          <span className="what-title-line">
            {t.whatIDo.titleLine1Prefix}
            <span className="hat-h2">{t.whatIDo.titleLine1Accent}</span>{" "}
          </span>
          <span className="what-title-line">
            {t.whatIDo.titleLine2Prefix}
            <span className="do-h2">{t.whatIDo.titleLine2Accent}</span>
          </span>
        </h2>
      </div>

      <div className="what-box">
        <div
          className={`what-box-in ${
            hoveredIndex !== null || pinnedIndex !== null ? "has-active-card" : ""
          }`}
        >
          {PILLAR_CONFIG.map((config, index) => {
            const pillar = t.whatIDo.pillars[index];
            const IconComponent = config.icon;
            const isExpanded = hoveredIndex === index || pinnedIndex === index;
            const isDimmed =
              (hoveredIndex !== null && hoveredIndex !== index) ||
              (hoveredIndex === null && pinnedIndex !== null && pinnedIndex !== index);

            return (
              <div
                key={config.id}
                className={`what-content what-noTouch ${
                  isExpanded ? "what-content-active" : ""
                } ${isDimmed ? "what-sibling" : ""}`}
                data-cursor="disable"
                data-testid={`what-card-${index}`}
                data-expanded={isExpanded ? "true" : "false"}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() =>
                  setHoveredIndex((prev) => (prev === index ? null : prev))
                }
              >
                <div className="what-border1">
                  <svg height="100%">
                    {index === 0 && (
                      <line
                        x1="0"
                        y1="0"
                        x2="100%"
                        y2="0"
                        stroke="white"
                        strokeWidth="2"
                        strokeDasharray="6,6"
                      />
                    )}
                    <line
                      x1="0"
                      y1="100%"
                      x2="100%"
                      y2="100%"
                      stroke="white"
                      strokeWidth="2"
                      strokeDasharray="6,6"
                    />
                  </svg>
                </div>
                <div className="what-corner"></div>

                <div className="what-content-in">
                  <button
                    type="button"
                    className="what-card-trigger"
                    aria-expanded={isExpanded}
                    aria-controls={`what-panel-${config.id}`}
                    onClick={() => handleCardToggle(index)}
                  >
                    <div className="what-card-heading">
                      <div className="what-icon-header">
                        <IconComponent className="what-icon" aria-hidden="true" />
                        <h3>{pillar.title}</h3>
                      </div>
                      <h4>{pillar.subtitle}</h4>
                    </div>
                    <span className="what-arrow" aria-hidden="true"></span>
                  </button>

                  <div
                    id={`what-panel-${config.id}`}
                    className="what-expand-wrapper"
                    aria-hidden={!isExpanded}
                  >
                    <div className="what-expand-inner">
                      <div className="what-expand-body">
                        <p>{pillar.description}</p>
                        <h5>{t.whatIDo.skillsetHeading}</h5>
                        <div className="what-content-flex">
                          {config.skills.map((skill) => (
                            <div className="what-tags" key={skill}>
                              {skill}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;
