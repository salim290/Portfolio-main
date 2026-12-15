// Theme Presets
// The keys skinColor, imageDark, imageClothes, avatarMisc and avatarShoes are
// used by the SVG illustrations, so keep them when changing colors.

const lightTheme = {
  name: "light",
  body: "#F6F7FB",
  text: "#161A23",
  dark: "#000000",
  secondaryText: "#566074",
  accentColor: "#4F46E5",
  accentBright: "#4F46E5",
  accentSoft: "rgba(79, 70, 229, 0.10)",
  projectCard: "#FFFFFF",
  border: "#E3E6EE",
  headerBg: "rgba(246, 247, 251, 0.82)",
  shadow: "0 1px 2px rgba(16, 24, 40, 0.04), 0 8px 24px rgba(16, 24, 40, 0.06)",
  shadowHover:
    "0 2px 4px rgba(16, 24, 40, 0.06), 0 16px 40px rgba(79, 70, 229, 0.16)",
  skinColor: "#F7B799",
  skinColor2: "#FCB696",
  imageDark: "#DCE1F0",
  imageClothes: "#DCE1F0",
  avatarMisc: "#E9ECF4",
  avatarShoes: "#CCD2E3",
};

const darkTheme = {
  name: "dark",
  body: "#0D1017",
  text: "#E8EBF2",
  dark: "#000000",
  secondaryText: "#9AA3B5",
  accentColor: "#A5B4FC",
  accentBright: "#4F46E5",
  accentSoft: "rgba(165, 180, 252, 0.12)",
  projectCard: "#151A24",
  border: "#252C3B",
  headerBg: "rgba(13, 16, 23, 0.80)",
  shadow: "0 1px 2px rgba(0, 0, 0, 0.3), 0 8px 24px rgba(0, 0, 0, 0.25)",
  shadowHover:
    "0 2px 4px rgba(0, 0, 0, 0.3), 0 16px 40px rgba(99, 102, 241, 0.22)",
  skinColor: "#F7B799",
  skinColor2: "#FCB696",
  imageDark: "#1C2230",
  imageClothes: "#000000",
  avatarMisc: "#1A1F2B",
  avatarShoes: "#2B3140",
};

export const themes = { light: lightTheme, dark: darkTheme };
