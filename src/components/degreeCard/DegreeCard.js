import React from "react";
import "./DegreeCard.css";
import { Fade } from "react-reveal";
import { ui } from "../../portfolio";
import { useLang } from "../../i18n";

function DegreeCard({ degree }) {
  const { t } = useLang();

  return (
    <Fade bottom duration={700} distance="20px">
      <article className="card card-hover degree-card">
        <div className="degree-logo">
          <img
            src={require(`../../assests/images/${degree.logo_path}`)}
            alt={degree.alt_name}
          />
        </div>
        <div className="degree-body">
          <div className="degree-header">
            <div>
              <h3 className="degree-subtitle">{t(degree.subtitle)}</h3>
              <p className="degree-title">{degree.title}</p>
            </div>
            <span className="chip">{t(degree.duration)}</span>
          </div>
          {degree.descriptions.map((sentence, i) => (
            <p key={i} className="degree-text">
              {t(sentence)}
            </p>
          ))}
          <a
            className="degree-link"
            href={degree.website_link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t(ui.buttons.website)}{" "}
            <i className="fas fa-external-link-alt" aria-hidden="true" />
          </a>
        </div>
      </article>
    </Fade>
  );
}

export default DegreeCard;
