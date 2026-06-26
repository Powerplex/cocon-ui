export default ({ name }) => `# ${name
  .split("-")
  .map((str) => str.charAt(0).toUpperCase() + str.slice(1))
  .join(" ")}
> /${name}

[![storybook](https://img.shields.io/badge/storybook-black?logo=storybook)](https://DOMAIN_TO_UPDATE/?path=/docs/utils-${name
  .split("-")
  .join("")}--docs)
[![issue](https://img.shields.io/badge/report%20a%20bug-black?logo=openbugbounty&logoColor=red)](https://github.com/Powerplex/cocon-ui/issues/new?&projects=4&template=bug-report.yml&assignees=&labels=util,${name})
[![npm](https://img.shields.io/npm/dt/%40cocon-ui/${name}?logo=npm&labelColor=black)](https://www.npmjs.com/package//${name})


This package is part of the [\`@cocon-ui\`](https://github.com/Powerplex/cocon-ui) react-js user interface component library project.

[![Issues open](https://img.shields.io/github/issues-search/Powerplex/cocon-ui?query=is%3Aopen%20label%3Autil%20label%3A${name}&logo=openbugbounty&logoColor=red&label=issues%20open&color=red)](https://github.com/Powerplex/cocon-ui/issues?q=is%3Aopen+label%3Autil+label%3A${name})
[![NPM](https://img.shields.io/npm/l/%40cocon-ui%2F${name})](https://github.com/Powerplex/cocon-ui/blob/main/packages/utils/${name}/LICENSE.md)
`;
