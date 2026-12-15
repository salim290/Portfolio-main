import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/pageHeader/PageHeader";
import Educations from "../../containers/education/Educations";
import Certifications from "../../containers/certifications/Certifications";
import EducationImg from "./EducationImg";
import { degrees } from "../../portfolio";
import { useLang } from "../../i18n";

function Education(props) {
  const theme = props.theme;
  const { t } = useLang();

  return (
    <div className="page">
      <Header theme={theme} setTheme={props.setTheme} />
      <main>
        <PageHeader
          eyebrow={t(degrees.subtitle)}
          title={t(degrees.title)}
          description={t(degrees.description)}
          image={<EducationImg theme={theme} />}
        />
        <Educations theme={theme} />
        <Certifications theme={theme} />
      </main>
      <Footer theme={theme} />
    </div>
  );
}

export default Education;
