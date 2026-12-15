import React from "react";
import "./Skills.css";
import { skills, ui } from "../../portfolio";
import { Fade } from "react-reveal";
import { useLang } from "../../i18n";

export default function Skills() {
  const { t } = useLang();

  return (
    <section className="section" id="skills">
      <div className="container">
        <Fade bottom duration={800} distance="20px">
          <h2 className="section-title">{t(ui.sections.skills)}</h2>
          <p className="section-subtitle">{t(ui.sections.skillsSubtitle)}</p>
        </Fade>
        <div className="skills-grid">
          {skills.categories.map((category, i) => (
            <Fade
              key={i}
              bottom
              duration={800}
              delay={i * 80}
              distance="20px"
            >
              <div className="card card-hover skill-card">
                <h3 className="skill-card-title">{t(category.title)}</h3>
                <p className="skill-card-text">{t(category.description)}</p>
                <ul className="chip-list">
                  {category.items.map((item) => (
                    <li key={item.name} className="chip">
                      <span
                        className="iconify"
                        data-icon={item.icon}
                        data-inline="false"
                        aria-hidden="true"
                        style={item.color ? { color: item.color } : undefined}
                      />
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
