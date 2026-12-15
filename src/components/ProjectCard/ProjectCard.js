import React from "react";
import "./ProjectCard.css";
import { Fade } from "react-reveal";
import { ui } from "../../portfolio";
import { useLang } from "../../i18n";

export default function ProjectCard({ repo }) {
  const { t } = useLang();

  return (
    <Fade bottom duration={700} distance="20px">
      <a
        className="card card-hover project-card"
        href={repo.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="project-card-header">
          <i className="far fa-folder-open project-card-icon" aria-hidden="true" />
          <i className="fas fa-external-link-alt project-card-arrow" aria-hidden="true" />
        </div>
        <h3 className="project-card-title">{repo.name}</h3>
        <p className="project-card-description">{t(repo.description)}</p>
        <ul className="chip-list project-card-tags">
          {repo.languages.map((lang) => (
            <li key={lang.name} className="chip">
              <span
                className="iconify"
                data-icon={lang.iconifyClass}
                data-inline="false"
                aria-hidden="true"
                style={lang.color ? { color: lang.color } : undefined}
              />
              {lang.name}
            </li>
          ))}
        </ul>
        <span className="sr-only">{t(ui.buttons.viewCode)}</span>
      </a>
    </Fade>
  );
}
