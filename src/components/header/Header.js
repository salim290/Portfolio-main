import React, { useState } from "react";
import "./Header.css";
import { NavLink, Link } from "react-router-dom";
import { greeting, settings, ui } from "../../portfolio.js";
import { useLang } from "../../i18n";

const links = [
  { to: "/home", label: ui.nav.home },
  { to: "/experience", label: ui.nav.experience },
  { to: "/projects", label: ui.nav.projects },
  { to: "/education", label: ui.nav.education },
  { to: "/contact", label: ui.nav.contact },
];

function Header(props) {
  const theme = props.theme;
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const isDark = theme.name === "dark";

  function changeTheme() {
    const next = isDark ? "light" : "dark";
    props.setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      // ignore
    }
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          to={settings.isSplash ? "/splash" : "/home"}
          className="logo"
          onClick={() => setOpen(false)}
        >
          <span className="logo-mark" aria-hidden="true">
            S
          </span>
          <span className="logo-name">{greeting.logo_name}</span>
        </Link>

        <nav
          className={`nav ${open ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          <ul className="nav-list">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className="nav-link"
                  activeClassName="nav-link-active"
                  onClick={() => setOpen(false)}
                >
                  {t(link.label)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn lang-btn"
            onClick={() => setLang(lang === "de" ? "en" : "de")}
            aria-label={t(ui.nav.language)}
            title={t(ui.nav.language)}
          >
            {lang === "de" ? "EN" : "DE"}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={changeTheme}
            aria-label={t(isDark ? ui.nav.themeToLight : ui.nav.themeToDark)}
            title={t(isDark ? ui.nav.themeToLight : ui.nav.themeToDark)}
          >
            <i
              className={isDark ? "fas fa-sun" : "fas fa-moon"}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            className={`icon-btn menu-toggle ${open ? "is-open" : ""}`}
            onClick={() => setOpen(!open)}
            aria-label={t(ui.nav.menu)}
            aria-expanded={open}
          >
            <span className="menu-bars" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
