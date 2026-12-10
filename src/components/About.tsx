import "./styles/About.css";
import { useLanguage } from "../context/LanguageContext";
import { FiAward, FiBookOpen, FiCode, FiMapPin } from "react-icons/fi";

const About = () => {
  const { t } = useLanguage();

  return (
    <div
      className="about-section scroll-reveal-section"
      id="about"
      data-scroll-section="about"
    >
      <div className="about-me">
        <h3 className="title">{t.about.title}</h3>
        <p className="para">{t.about.para}</p>

        <div className="about-highlights-grid">
          <div className="about-highlight-card" data-cursor="disable">
            <div className="about-card-icon">
              <FiBookOpen />
            </div>
            <div>
              <h4>{t.about.btechTitle}</h4>
              <p>{t.about.btechSub}</p>
            </div>
          </div>

          <div className="about-highlight-card" data-cursor="disable">
            <div className="about-card-icon">
              <FiAward />
            </div>
            <div>
              <h4>{t.about.standingTitle}</h4>
              <p>
                {t.about.standingPrefix} <strong>8.54 / 10</strong>
              </p>
            </div>
          </div>

          <div className="about-highlight-card" data-cursor="disable">
            <div className="about-card-icon">
              <FiCode />
            </div>
            <div>
              <h4>{t.about.fullstackTitle}</h4>
              <p>{t.about.fullstackSub}</p>
            </div>
          </div>

          <div className="about-highlight-card" data-cursor="disable">
            <div className="about-card-icon">
              <FiMapPin />
            </div>
            <div>
              <h4>{t.about.locationTitle}</h4>
              <p>{t.about.locationValue}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
