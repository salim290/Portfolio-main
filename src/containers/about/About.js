import React from "react";
import "./About.css";
import { about, ui } from "../../portfolio";
import { Fade } from "react-reveal";
import { useLang } from "../../i18n";

export default function About() {
  const { t } = useLang();

  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <Fade bottom duration={800} distance="20px">
          <div>
            <span className="eyebrow">{t(ui.sections.about)}</span>
            {about.paragraphs.map((paragraph, i) => (
              <p key={i} className="about-text">
                {t(paragraph)}
              </p>
            ))}
          </div>
        </Fade>
        <div className="about-highlights">
          {about.highlights.map((item, i) => (
            <Fade key={i} bottom duration={800} delay={i * 120} distance="20px">
              <div className="card about-highlight">
                <span className="about-highlight-value">{item.value}</span>
                <span className="about-highlight-label">{t(item.label)}</span>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
