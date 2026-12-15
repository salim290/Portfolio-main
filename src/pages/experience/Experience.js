import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/pageHeader/PageHeader";
import ExperienceCard from "../../components/experienceCard/ExperienceCard.js";
import "./Experience.css";
import { experience } from "../../portfolio.js";
import ExperienceImg from "./ExperienceImg";
import { useLang } from "../../i18n";

function Experience(props) {
  const theme = props.theme;
  const { t } = useLang();

  return (
    <div className="page">
      <Header theme={theme} setTheme={props.setTheme} />
      <main>
        <PageHeader
          eyebrow={t(experience.subtitle)}
          title={t(experience.title)}
          description={t(experience.description)}
          image={<ExperienceImg theme={theme} />}
        />
        {experience.sections.map((section, i) => (
          <section key={i} className="section experience-section">
            <div className="container">
              <h2 className="section-title">{t(section.title)}</h2>
              <ol className="timeline">
                {section.experiences.map((item) => (
                  <ExperienceCard
                    key={item.company + t(item.duration)}
                    experience={item}
                    theme={theme}
                  />
                ))}
              </ol>
            </div>
          </section>
        ))}
      </main>
      <Footer theme={theme} />
    </div>
  );
}

export default Experience;
