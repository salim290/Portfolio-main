import { createGlobalStyle } from "styled-components";

// Exposes the active theme as CSS variables so plain CSS files can use it.
export const GlobalStyles = createGlobalStyle`
  :root {
    --bg: ${({ theme }) => theme.body};
    --text: ${({ theme }) => theme.text};
    --muted: ${({ theme }) => theme.secondaryText};
    --accent: ${({ theme }) => theme.accentColor};
    --accent-strong: ${({ theme }) => theme.accentBright};
    --accent-soft: ${({ theme }) => theme.accentSoft};
    --card: ${({ theme }) => theme.projectCard};
    --border: ${({ theme }) => theme.border};
    --header-bg: ${({ theme }) => theme.headerBg};
    --shadow: ${({ theme }) => theme.shadow};
    --shadow-hover: ${({ theme }) => theme.shadowHover};
    color-scheme: ${({ theme }) => theme.name};
  }

  *,
  *::after,
  *::before {
    box-sizing: border-box;
  }

  body {
    background: var(--bg);
    color: var(--text);
    transition: background 0.25s linear, color 0.25s linear;
  }
`;
