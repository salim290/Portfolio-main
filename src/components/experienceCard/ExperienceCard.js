import React from "react";
import "./ExperienceCard.css";
import { Fade } from "react-reveal";
import { useLang } from "../../i18n";

function ExperienceCard({ experience }) {
  const { t } = useLang();

  return (
    <li className="timeline-item">
      <span
        className="timeline-dot"
        style={{ borderColor: experience.color }}
        aria-hidden="true"
      />
      <Fade bottom duration={700} distance="20px">
        <article className="card card-hover experience-card">
          <div className="experience-card-logo-div">
            <img
              className="experience-card-logo"
              src={require(`../../assests/images/${experience.logo_path}`)}
              alt={experience.company}
            />
          </div>
          <div className="experience-card-body">
            <div className="experience-card-header">
              <div>
                <h3 className="experience-card-title">
                  {t(experience.title)}
                </h3>
                <a
                  className="experience-card-company"
                  href={experience.company_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {experience.company}
                </a>
              </div>
              <div className="experience-card-meta">
                <span className="chip">{t(experience.duration)}</span>
                <span className="experience-card-location">
                  <i className="fas fa-map-marker-alt" aria-hidden="true" />{" "}
                  {t(experience.location)}
                </span>
              </div>
            </div>
            <p className="experience-card-description">
              {t(experience.description)}
            </p>
          </div>
        </article>
      </Fade>
    </li>
  );
}

export default ExperienceCard;
