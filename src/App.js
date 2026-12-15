import React, { useState, useEffect } from "react";
import "./App.css";
import Main from "./containers/Main";
import { ThemeProvider } from "styled-components";
import { themes } from "./theme";
import { GlobalStyles } from "./global";
import { CursorProvider } from "react-cursor-custom";
import { settings } from "./portfolio";
import { LanguageProvider } from "./i18n";
import ReactGA from "react-ga";

function initialTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved && themes[saved]) return saved;
  } catch (e) {
    // ignore
  }
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function App() {
  useEffect(() => {
    if (settings.googleTrackingID) {
      ReactGA.initialize(settings.googleTrackingID, {
        testMode: process.env.NODE_ENV === "test",
      });
      ReactGA.pageview(window.location.pathname + window.location.search);
    }
  }, []);

  const [theme, setTheme] = useState(initialTheme);
  const main = <Main theme={themes[theme]} setTheme={setTheme} />;

  return (
    <LanguageProvider>
      <ThemeProvider theme={themes[theme]}>
        <GlobalStyles />
        {settings.useCustomCursor ? (
          <CursorProvider
            color={themes[theme].secondaryText}
            ringSize={25}
            transitionTime={75}
          >
            {main}
          </CursorProvider>
        ) : (
          main
        )}
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;
