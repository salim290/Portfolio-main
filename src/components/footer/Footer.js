import React from "react";
import "./Footer.css";
import { greeting, ui } from "../../portfolio.js";
import SocialMedia from "../socialMedia/SocialMedia";
import { useLang } from "../../i18n";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-text">
          © {new Date().getFullYear()} {greeting.full_name} ·{" "}
          {t(ui.footer.builtWith)}
        </p>
        <SocialMedia />
      </div>
    </footer>
  );
}
