import React, { useEffect } from "react";
import {
  Route,
  Switch,
  HashRouter,
  Redirect,
  useLocation,
} from "react-router-dom";
import Home from "../pages/home/HomeComponent";
import Splash from "../pages/splash/Splash";
import Education from "../pages/education/EducationComponent";
import Experience from "../pages/experience/Experience";
import Contact from "../pages/contact/ContactComponent";
import Projects from "../pages/projects/Projects";
import Pictures from "../pages/pictures/Pictures";
import { settings, ui } from "../portfolio.js";
import { useLang } from "../i18n";

const pages = [
  { path: "/home", component: Home },
  { path: "/experience", component: Experience },
  { path: "/education", component: Education },
  { path: "/projects", component: Projects },
  { path: "/contact", component: Contact },
  { path: "/pictures", component: Pictures },
];

// Scrolls to the top on page change and keeps the document title in sync.
function PageEffects() {
  const { pathname } = useLocation();
  const { t, lang } = useLang();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    document.title = t(ui.pageTitle);
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}

export default function Main({ theme, setTheme }) {
  return (
    <HashRouter basename="/">
      <PageEffects />
      <Switch>
        <Route
          path="/"
          exact
          render={(props) =>
            settings.isSplash ? (
              <Splash {...props} theme={theme} setTheme={setTheme} />
            ) : (
              <Home {...props} theme={theme} setTheme={setTheme} />
            )
          }
        />
        <Route
          path="/splash"
          render={(props) =>
            settings.isSplash ? (
              <Splash {...props} theme={theme} setTheme={setTheme} />
            ) : (
              <Redirect to="/home" />
            )
          }
        />
        {pages.map(({ path, component: Page }) => (
          <Route
            key={path}
            path={path}
            render={(props) => (
              <Page {...props} theme={theme} setTheme={setTheme} />
            )}
          />
        ))}
        <Redirect to="/home" />
      </Switch>
    </HashRouter>
  );
}
