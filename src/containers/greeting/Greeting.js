import React from "react";
import "./Greeting.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import { greeting, ui } from "../../portfolio";
import { Fade } from "react-reveal";
import { Link } from "react-router-dom";
import { useLang } from "../../i18n";

const profilePhoto = greeting.profile_image_path;

export default function Greeting() {
  const { t } = useLang();

  return (
    <section className="hero" id="greeting">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <Fade bottom duration={900} distance="24px">
          <div className="hero-text">
            <span className="badge">
              <span className="badge-dot" />
              {t(greeting.availability)}
            </span>
            <h1 className="hero-title">
              {t(greeting.title)}
              {"\u00a0"}
              <span className="wave" role="img" aria-label="wave">
                👋
              </span>
            </h1>
            <p className="hero-role">{t(greeting.role)}</p>
            <p className="hero-subtitle">{t(greeting.subTitle)}</p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                {t(ui.buttons.contact)}
              </Link>
              <a
                href={greeting.resumeLink}
                className="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(ui.buttons.resume)}
              </a>
            </div>
            <SocialMedia className="hero-social" />
          </div>
        </Fade>
        <Fade duration={1200}>
          <div className="hero-photo-wrap">
            <img
              className="hero-photo"
              src={require(`../../assests/images/${profilePhoto}`)}
              alt={greeting.full_name}
              width="360"
              height="360"
            />
          </div>
        </Fade>
      </div>
    </section>
  );
}
