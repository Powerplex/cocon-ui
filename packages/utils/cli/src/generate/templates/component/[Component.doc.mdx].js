import { pascalCase } from "pascal-case";

export default ({ name, description }) => {
  const componentName = pascalCase(name);

  return `import { Meta, Canvas } from '@storybook/addon-docs/blocks'
import { ArgTypes } from '@docs/helpers/ArgTypes'

import { ${componentName} } from '.'

import * as stories from './${componentName}.stories'

<Meta of={stories} />

# ${componentName}

${description}

## Install

\`\`\`sh
npm install /${name}
\`\`\`

## Import

\`\`\`tsx
import { ${componentName} } from "/${name}"
\`\`\`

## Props

<ArgTypes of={${componentName}} />

## Variants
<Canvas of={stories.Default} />
`;
};
