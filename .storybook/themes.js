import { themes } from "storybook/theming";

import lightLogo from "./cocon-logo-light.svg";
import darkLogo from "./cocon-logo-dark.svg";

const common = {
  fontBase: '"LBC Denim INK", sans-serif',
  fontCode: "monospace",
  brandTitle: "Cocon UI design system",
  brandUrl: "https://TODO.com",
  brandTarget: "_self",
};

const light = {
  ...themes.light,
  ...common,
  brandImage: lightLogo,
};

const dark = {
  ...themes.dark,
  ...common,
  brandImage: darkLogo,
};

export default {
  light,
  dark,
};
