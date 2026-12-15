import React from "react";
import "./PageHeader.css";
import { Fade } from "react-reveal";
import { renderToStaticMarkup } from "react-dom/server";

// React 16 creates inline <svg> elements in the wrong namespace in recent
// Chrome versions, so they stay invisible. Rendering the illustration to a
// string and letting the browser parse it avoids that.
function StaticSvg({ element }) {
  return (
    <div
      className="page-header-svg"
      dangerouslySetInnerHTML={{ __html: renderToStaticMarkup(element) }}
    />
  );
}

// Title block used at the top of every sub page.
export default function PageHeader({ eyebrow, title, description, image }) {
  return (
    <section className="page-header">
      <div className="container page-header-inner">
        <Fade bottom duration={800} distance="24px">
          <div className="page-header-text">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h1 className="page-header-title">{title}</h1>
            {description && (
              <p className="page-header-description">{description}</p>
            )}
          </div>
        </Fade>
        {image && (
          <Fade duration={1000}>
            <div className="page-header-image">
              <StaticSvg element={image} />
            </div>
          </Fade>
        )}
      </div>
    </section>
  );
}
