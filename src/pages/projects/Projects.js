import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/pageHeader/PageHeader";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import { projectsHeader, projects, socialMediaLinks, ui } from "../../portfolio.js";
import "./Projects.css";
import ProjectsImg from "./ProjectsImg";
import { useLang } from "../../i18n";

function Projects(props) {
  const theme = props.theme;
  const { t } = useLang();

  return (
    <div className="page">
      <Header theme={theme} setTheme={props.setTheme} />
      <main>
        <PageHeader
          eyebrow="Portfolio"
          title={t(projectsHeader.title)}
          description={t(projectsHeader.description)}
          image={<ProjectsImg theme={theme} />}
        />
        <section className="section projects-section">
          <div className="container">
            <div className="projects-grid">
              {projects.data.map((repo) => (
                <ProjectCard key={repo.id} repo={repo} theme={theme} />
              ))}
            </div>
            <div className="projects-more">
              <a
                className="btn btn-primary"
                href={socialMediaLinks.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-github" aria-hidden="true" />
                {t(ui.buttons.github)}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer theme={theme} />
    </div>
  );
}

export default Projects;
