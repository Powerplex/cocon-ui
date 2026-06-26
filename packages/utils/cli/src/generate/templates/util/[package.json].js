export default ({ name, description }) => `{
  "name": "/${name}",
  "version": "1.0.0",
  "description": "${description}",
  "publishConfig": {
    "access": "public"
  },
  "keywords": [
    "@cocon-ui",
    "util",
    "utility"
  ],
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "vite build"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/Powerplex/cocon-ui.git",
    "directory": "packages/utils/${name}"
  },
  "config": {
    "title": "${name}",
    "category": "utils"
  },
  "bugs": {
    "url": "https://github.com/Powerplex/cocon-ui/issues?q=is%3Aopen+label%3Autility+label%3A${name}"
  },
  "homepage": "https://DOMAIN_TO_UPDATE",
  "license": "MIT"
}
`;
