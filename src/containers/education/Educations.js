import React from "react";
import "./Educations.css";
import DegreeCard from "../../components/degreeCard/DegreeCard.js";
import { degrees, ui } from "../../portfolio";
import { useLang } from "../../i18n";

function Educations(props) {
  const { t } = useLang();

  return (
    <section className="section educations-section" id="educations">
      <div className="container">
        <h2 className="section-title">{t(ui.sections.degrees)}</h2>
        <div className="educations-list">
          {degrees.degrees.map((degree, i) => (
            <DegreeCard key={i} degree={degree} theme={props.theme} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Educations;
