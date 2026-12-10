import React, { useState } from "react";
import "./styles/ProjectVisual.css";

interface ProjectVisualProps {
  projectId: string;
  title: string;
  inView?: boolean;
  imageUrl?: string;
  imageAlt?: string;
  badgeText?: string;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  projectId,
  title,
  inView = true,
  imageUrl,
  imageAlt,
  badgeText,
}) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const hasRealScreenshot =
    Boolean(imageUrl) &&
    imageUrl !== "/images/placeholder.webp" &&
    !imgError;

  if (!inView) {
    return (
      <div
        className="project-visual-canvas project-visual-placeholder"
        aria-hidden="true"
        data-lazy-loaded="false"
      >
        <div className="visual-shimmer-pulse" />
        <div className="visual-badge">Loading Preview…</div>
      </div>
    );
  }

  if (hasRealScreenshot && imageUrl) {
    return (
      <div
        className="project-visual-canvas project-visual-screenshot-mode visual-is-active"
        data-lazy-loaded="true"
      >
        {!imgLoaded && <div className="visual-shimmer-pulse" aria-hidden="true" />}
        <img
          src={imageUrl}
          alt={imageAlt || `${title} deployed web application screenshot`}
          loading="lazy"
          decoding="async"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
          className={`visual-screenshot-img ${imgLoaded ? "loaded" : ""}`}
        />
        <div className="visual-screenshot-vignette" aria-hidden="true" />
        {badgeText && <div className="visual-badge visual-badge-live">{badgeText}</div>}
      </div>
    );
  }

  switch (projectId) {
    case "lablens-ai":
      return (
        <div
          className="project-visual-canvas lablens-visual visual-is-active"
          aria-hidden="true"
          data-lazy-loaded="true"
        >
          <div className="visual-glow-bg" />
          <svg
            className="visual-svg visual-svg-enter"
            viewBox="0 0 400 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="lablens-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(53, 214, 231, 0.08)"
                  strokeWidth="0.8"
                />
              </pattern>
            </defs>
            <rect width="400" height="200" fill="url(#lablens-grid)" />
            <rect
              x="28"
              y="32"
              width="148"
              height="136"
              rx="10"
              fill="rgba(14, 18, 28, 0.92)"
              stroke="rgba(53, 214, 231, 0.3)"
            />
            <text x="44" y="58" fill="#35d6e7" fontSize="11" fontFamily="monospace" fontWeight="700">
              BIOMARKER ENGINE
            </text>
            <rect x="44" y="74" width="116" height="16" rx="4" fill="rgba(16, 185, 129, 0.16)" />
            <text x="52" y="85" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">
              HbA1c · IN RANGE
            </text>
            <rect x="44" y="100" width="116" height="16" rx="4" fill="rgba(245, 158, 11, 0.16)" />
            <text x="52" y="111" fill="#fcd34d" fontSize="9.5" fontFamily="monospace">
              LDL · ABOVE RANGE
            </text>
            <rect x="44" y="126" width="116" height="16" rx="4" fill="rgba(53, 214, 231, 0.14)" />
            <text x="52" y="137" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">
              TSH · VERIFIED
            </text>
            <path
              d="M 176 100 L 208 100"
              stroke="#35d6e7"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <rect
              x="210"
              y="46"
              width="162"
              height="108"
              rx="10"
              fill="rgba(17, 14, 24, 0.92)"
              stroke="rgba(194, 164, 255, 0.3)"
            />
            <text x="224" y="72" fill="#c2a4ff" fontSize="10.5" fontFamily="monospace" fontWeight="600">
              DETERMINISTIC RULES
            </text>
            <text x="224" y="96" fill="#e5e7eb" fontSize="10" fontFamily="sans-serif">
              AI explains context
            </text>
            <text x="224" y="116" fill="#9ca3af" fontSize="10" fontFamily="sans-serif">
              Rules classify ranges
            </text>
            <text x="224" y="136" fill="#35d6e7" fontSize="10" fontFamily="sans-serif">
              Doctors diagnose
            </text>
          </svg>
          <div className="visual-badge">LabLens AI · FastAPI &amp; Gemini</div>
        </div>
      );

    case "aarogya-x":
    case "aarogyax":
      return (
        <div
          className="project-visual-canvas aarogyax-visual visual-is-active"
          aria-hidden="true"
          data-lazy-loaded="true"
        >
          <div className="visual-glow-bg" />
          <svg
            className="visual-svg visual-svg-enter"
            viewBox="0 0 400 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="amr-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(194, 164, 255, 0.08)"
                  strokeWidth="0.8"
                />
              </pattern>
              <linearGradient id="dnaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c2a4ff" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
            <rect width="400" height="200" fill="url(#amr-grid)" />
            <circle cx="100" cy="100" r="70" stroke="rgba(194, 164, 255, 0.15)" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="100" cy="100" r="45" stroke="rgba(194, 164, 255, 0.25)" strokeWidth="1" />
            <circle cx="100" cy="100" r="20" stroke="rgba(194, 164, 255, 0.4)" strokeWidth="1.2" />
            <polygon
              points="100,40 140,85 125,135 65,120 70,75"
              fill="rgba(194, 164, 255, 0.2)"
              stroke="#c2a4ff"
              strokeWidth="1.8"
            />
            <path
              d="M 200 60 C 230 40, 260 80, 290 60 C 320 40, 350 80, 380 60"
              stroke="url(#dnaGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 200 80 C 230 100, 260 60, 290 80 C 320 100, 350 60, 380 80"
              stroke="url(#dnaGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <g transform="translate(200, 110)">
              <rect x="0" y="0" width="180" height="26" rx="6" fill="rgba(17, 14, 24, 0.9)" stroke="rgba(194, 164, 255, 0.3)" />
              <text x="12" y="17" fill="#c2a4ff" fontSize="10.5" fontFamily="monospace" fontWeight="600">
                ML AMR RISK PREDICTION
              </text>
            </g>
            <g transform="translate(200, 145)">
              <rect x="0" y="0" width="180" height="26" rx="6" fill="rgba(17, 14, 24, 0.9)" stroke="rgba(56, 189, 248, 0.3)" />
              <text x="12" y="17" fill="#38bdf8" fontSize="10.5" fontFamily="monospace" fontWeight="600">
                STEWARDSHIP &amp; ADR ENGINE
              </text>
            </g>
          </svg>
          <div className="visual-badge">Healthcare AI · Python &amp; Scikit-learn</div>
        </div>
      );

    case "hirelogix":
      return (
        <div
          className="project-visual-canvas hirelogix-visual visual-is-active"
          aria-hidden="true"
          data-lazy-loaded="true"
        >
          <div className="visual-glow-bg" />
          <svg
            className="visual-svg visual-svg-enter"
            viewBox="0 0 400 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="hire-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(194, 164, 255, 0.08)"
                  strokeWidth="0.8"
                />
              </pattern>
            </defs>
            <rect width="400" height="200" fill="url(#hire-grid)" />
            <circle cx="90" cy="100" r="54" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="8" />
            <circle
              cx="90"
              cy="100"
              r="54"
              stroke="#c2a4ff"
              strokeWidth="8"
              strokeDasharray="339.29"
              strokeDashoffset="34"
              strokeLinecap="round"
              transform="rotate(-90 90 100)"
            />
            <text x="90" y="96" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="700" fontFamily="sans-serif">
              ATS
            </text>
            <text x="90" y="114" textAnchor="middle" fill="#c2a4ff" fontSize="10" fontWeight="600" letterSpacing="0.8">
              NLP ENGINE
            </text>
            <line x1="160" y1="100" x2="190" y2="100" stroke="#c2a4ff" strokeWidth="1.5" strokeDasharray="3 3" />
            <g transform="translate(190, 45)">
              <rect width="185" height="34" rx="6" fill="rgba(17, 14, 24, 0.9)" stroke="rgba(194, 164, 255, 0.25)" />
              <text x="12" y="21" fill="#fff" fontSize="11" fontWeight="600" fontFamily="sans-serif">
                PDF / DOCX Resume Parser
              </text>
            </g>
            <g transform="translate(190, 88)">
              <rect width="185" height="34" rx="6" fill="rgba(17, 14, 24, 0.9)" stroke="rgba(194, 164, 255, 0.25)" />
              <text x="12" y="21" fill="#c2a4ff" fontSize="11" fontWeight="600" fontFamily="sans-serif">
                TF-IDF Keyword Analysis
              </text>
            </g>
            <g transform="translate(190, 131)">
              <rect width="185" height="34" rx="6" fill="rgba(17, 14, 24, 0.9)" stroke="rgba(56, 189, 248, 0.25)" />
              <text x="12" y="21" fill="#38bdf8" fontSize="11" fontWeight="600" fontFamily="sans-serif">
                Gemini Career Intelligence
              </text>
            </g>
          </svg>
          <div className="visual-badge">Career Intelligence · React &amp; Gemini AI</div>
        </div>
      );

    case "bhumi-ai":
      return (
        <div
          className="project-visual-canvas bhumi-visual visual-is-active"
          role="img"
          aria-label={
            imageAlt ||
            "BHUMI AI project illustration showcasing voice-first anime companion, floating desktop companion, control center, and hybrid Gemini and Ollama architecture"
          }
          data-lazy-loaded="true"
        >
          <div className="visual-glow-bg bhumi-glow-bg" />
          <svg
            className="visual-svg visual-svg-enter"
            viewBox="0 0 400 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <pattern id="bhumi-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(53, 214, 231, 0.08)"
                  strokeWidth="0.8"
                />
              </pattern>
              <linearGradient id="bhumiWaveGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c2a4ff" />
                <stop offset="50%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#35d6e7" />
              </linearGradient>
              <linearGradient id="bhumiOrbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="52%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#35d6e7" />
              </linearGradient>
            </defs>
            <rect width="400" height="200" fill="url(#bhumi-grid)" />

            {/* Left Companion Avatar & Voice Aura */}
            <circle cx="96" cy="88" r="52" stroke="rgba(168, 85, 247, 0.25)" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="96" cy="88" r="37" stroke="url(#bhumiOrbGrad)" strokeWidth="1.8" opacity="0.85" />
            <circle cx="96" cy="88" r="24" fill="rgba(17, 15, 30, 0.92)" stroke="rgba(53, 214, 231, 0.45)" strokeWidth="1.2" />
            {/* Minimal Expressive Companion Glyph */}
            <circle cx="88" cy="84" r="2.6" fill="#35d6e7" />
            <circle cx="104" cy="84" r="2.6" fill="#35d6e7" />
            <path d="M 88 94 Q 96 100 104 94" stroke="#c2a4ff" strokeWidth="1.8" strokeLinecap="round" fill="none" />

            {/* Live Audio Waveform Bars */}
            {[0, 12, 24, 36, 48, 60, 72, 84, 96].map((offset, i) => {
              const h = [16, 30, 44, 26, 52, 38, 46, 28, 18][i];
              return (
                <rect
                  key={i}
                  x={168 + offset}
                  y={64 - h / 2}
                  width="6"
                  height={h}
                  rx="3"
                  fill="url(#bhumiWaveGrad)"
                  className="wave-bar"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              );
            })}

            {/* Interface Modes & Hybrid Intelligence Panel */}
            <g transform="translate(282, 26)">
              <rect width="100" height="24" rx="6" fill="rgba(14, 16, 29, 0.92)" stroke="rgba(194, 164, 255, 0.36)" />
              <text x="10" y="15.5" fill="#c2a4ff" fontSize="8.8" fontFamily="monospace" fontWeight="600">
                ANIME AVATAR
              </text>
            </g>
            <g transform="translate(282, 57)">
              <rect width="100" height="24" rx="6" fill="rgba(14, 16, 29, 0.92)" stroke="rgba(96, 165, 250, 0.36)" />
              <text x="10" y="15.5" fill="#93c5fd" fontSize="8.8" fontFamily="monospace" fontWeight="600">
                DESKTOP FLOAT
              </text>
            </g>
            <g transform="translate(282, 88)">
              <rect width="100" height="24" rx="6" fill="rgba(14, 16, 29, 0.92)" stroke="rgba(53, 214, 231, 0.36)" />
              <text x="10" y="15.5" fill="#67e8f9" fontSize="8.8" fontFamily="monospace" fontWeight="600">
                CONTROL CENTER
              </text>
            </g>

            {/* Bottom Architecture Strip */}
            <g transform="translate(166, 122)">
              <rect width="216" height="30" rx="7" fill="rgba(13, 14, 26, 0.92)" stroke="rgba(168, 85, 247, 0.3)" />
              <text x="10" y="13" fill="#e9ddff" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                GEMINI + OLLAMA · FASTAPI · WS
              </text>
              <text x="10" y="24" fill="#67e8f9" fontSize="8" fontFamily="monospace">
                VOICE-FIRST · SQLITE MEMORY · OCR
              </text>
            </g>
          </svg>
          <div className="visual-badge visual-badge-bhumi">
            {badgeText || "Project Illustration · Voice-First Companion"}
          </div>
        </div>
      );

    case "programming-fundamentals":
      return (
        <div
          className="project-visual-canvas prog-visual visual-is-active"
          aria-hidden="true"
          data-lazy-loaded="true"
        >
          <div className="visual-glow-bg" />
          <svg
            className="visual-svg visual-svg-enter"
            viewBox="0 0 400 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="25" y="30" width="165" height="140" rx="8" fill="rgba(17, 14, 24, 0.9)" stroke="rgba(194, 164, 255, 0.3)" />
            <text x="40" y="55" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="600">class Algorithm:</text>
            <text x="50" y="75" fill="#a78bfa" fontSize="10" fontFamily="monospace">def solve(self, data):</text>
            <text x="50" y="95" fill="#9d96a0" fontSize="10" fontFamily="monospace">return optimize(data)</text>
            <text x="40" y="115" fill="#38bdf8" fontSize="11" fontFamily="monospace"># Modular OOP Design</text>
            <text x="40" y="135" fill="#c2a4ff" fontSize="10" fontFamily="monospace">Python · Java · OOP</text>
            <text x="40" y="152" fill="#10b981" fontSize="10" fontFamily="monospace">Clean Architecture</text>
            <path d="M 190 100 L 230 100" stroke="#c2a4ff" strokeWidth="1.5" strokeDasharray="3 3" />
            <polygon points="230,96 238,100 230,104" fill="#c2a4ff" />
            <rect x="240" y="30" width="135" height="140" rx="8" fill="rgba(17, 14, 24, 0.9)" stroke="rgba(255, 255, 255, 0.1)" />
            <text x="255" y="55" fill="#ffffff" fontSize="11" fontWeight="700">OOP Pillars</text>
            <text x="255" y="80" fill="#cfcbcf" fontSize="10">· Encapsulation</text>
            <text x="255" y="102" fill="#cfcbcf" fontSize="10">· Inheritance</text>
            <text x="255" y="124" fill="#cfcbcf" fontSize="10">· Polymorphism</text>
            <text x="255" y="146" fill="#cfcbcf" fontSize="10">· Abstraction</text>
          </svg>
          <div className="visual-badge">Python &amp; Java OOP Core</div>
        </div>
      );

    case "dsa-extra-questions":
    default:
      return (
        <div
          className="project-visual-canvas dsa-visual visual-is-active"
          aria-hidden="true"
          data-lazy-loaded="true"
        >
          <div className="visual-glow-bg" />
          <svg
            className="visual-svg visual-svg-enter"
            viewBox="0 0 400 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="200" cy="40" r="16" fill="rgba(194, 164, 255, 0.25)" stroke="#c2a4ff" strokeWidth="2" />
            <text x="200" y="44" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">50</text>
            <line x1="188" y1="52" x2="135" y2="88" stroke="rgba(194, 164, 255, 0.4)" strokeWidth="1.5" />
            <line x1="212" y1="52" x2="265" y2="88" stroke="rgba(194, 164, 255, 0.4)" strokeWidth="1.5" />
            <circle cx="125" cy="100" r="14" fill="rgba(56, 189, 248, 0.2)" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="125" y="104" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">25</text>
            <circle cx="275" cy="100" r="14" fill="rgba(194, 164, 255, 0.2)" stroke="#c2a4ff" strokeWidth="1.8" />
            <text x="275" y="104" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">75</text>
            <line x1="115" y1="112" x2="80" y2="148" stroke="rgba(194, 164, 255, 0.3)" strokeWidth="1.2" />
            <line x1="135" y1="112" x2="160" y2="148" stroke="rgba(194, 164, 255, 0.3)" strokeWidth="1.2" />
            <line x1="265" y1="112" x2="240" y2="148" stroke="rgba(194, 164, 255, 0.3)" strokeWidth="1.2" />
            <line x1="285" y1="112" x2="315" y2="148" stroke="rgba(194, 164, 255, 0.3)" strokeWidth="1.2" />
            <circle cx="75" cy="158" r="11" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.2" />
            <text x="75" y="161" textAnchor="middle" fill="#cfcbcf" fontSize="9">12</text>
            <circle cx="165" cy="158" r="11" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.2" />
            <text x="165" y="161" textAnchor="middle" fill="#cfcbcf" fontSize="9">37</text>
            <circle cx="235" cy="158" r="11" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.2" />
            <text x="235" y="161" textAnchor="middle" fill="#cfcbcf" fontSize="9">62</text>
            <circle cx="320" cy="158" r="11" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.2" />
            <text x="320" y="161" textAnchor="middle" fill="#cfcbcf" fontSize="9">88</text>
            <g transform="translate(20, 20)">
              <rect width="90" height="22" rx="4" fill="rgba(17, 14, 24, 0.85)" stroke="rgba(194, 164, 255, 0.3)" />
              <text x="10" y="15" fill="#c2a4ff" fontSize="10" fontFamily="monospace" fontWeight="600">
                O(log N) SEARCH
              </text>
            </g>
          </svg>
          <div className="visual-badge">Algorithms &amp; Data Structures</div>
        </div>
      );
  }
};
