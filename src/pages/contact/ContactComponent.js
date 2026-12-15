import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import { Fade } from "react-reveal";
import "./ContactComponent.css";
import {
  greeting,
  contactPageData,
  socialMediaLinks,
  ui,
} from "../../portfolio.js";
import { useLang } from "../../i18n";

const ContactData = contactPageData.contactSection;

function Contact(props) {
  const theme = props.theme;
  const { t } = useLang();

  return (
    <div className="page">
      <Header theme={theme} setTheme={props.setTheme} />
      <main className="section">
        <div className="container">
          <Fade bottom duration={800} distance="24px">
            <div className="card contact-card">
              <div className="contact-photo-wrap">
                <img
                  className="contact-photo"
                  src={require(`../../assests/images/${ContactData.profile_image_path}`)}
                  alt={greeting.full_name}
                />
              </div>
              <div className="contact-text">
                <span className="badge">
                  <span className="badge-dot" />
                  {t(greeting.availability)}
                </span>
                <h1 className="contact-title">{t(ContactData.title)}</h1>
                <p className="contact-description">
                  {t(ContactData.description)}
                </p>
                <a
                  className="contact-mail"
                  href={`mailto:${socialMediaLinks.gmail}`}
                >
                  <i className="fas fa-envelope" aria-hidden="true" />
                  {socialMediaLinks.gmail}
                </a>
                <p className="contact-location">
                  <i className="fas fa-map-marker-alt" aria-hidden="true" />
                  {greeting.location}
                </p>
                <div className="contact-actions">
                  <a
                    className="btn btn-primary"
                    href={`mailto:${socialMediaLinks.gmail}`}
                  >
                    {t(ui.buttons.sendMail)}
                  </a>
                  <a
                    className="btn btn-outline"
                    href={greeting.resumeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t(ui.buttons.resume)}
                  </a>
                </div>
                <SocialMedia />
              </div>
            </div>
          </Fade>
        </div>
      </main>
      <Footer theme={theme} />
    </div>
  );
}

export default Contact;
