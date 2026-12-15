import React from "react";
import "./SocialMedia.css";
import { socialMediaLinks } from "../../portfolio";

const items = [
  { key: "github", label: "GitHub", icon: "fab fa-github" },
  { key: "linkedin", label: "LinkedIn", icon: "fab fa-linkedin-in" },
  { key: "gmail", label: "E-Mail", icon: "fas fa-envelope", mail: true },
  { key: "instagram", label: "Instagram", icon: "fab fa-instagram" },
];

export default function SocialMedia({ className = "" }) {
  return (
    <div className={`social-media-div ${className}`}>
      {items
        .filter((item) => socialMediaLinks[item.key])
        .map((item) => (
          <a
            key={item.key}
            href={
              item.mail
                ? `mailto:${socialMediaLinks[item.key]}`
                : socialMediaLinks[item.key]
            }
            className="social-link"
            target={item.mail ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
          >
            <i className={item.icon} aria-hidden="true"></i>
          </a>
        ))}
    </div>
  );
}
