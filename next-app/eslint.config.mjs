import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Migrated pages reproduce the live site exactly: plain <a> links force full page loads so the
    // original scripts re-run, and the original <img>, stylesheet and font tags are kept as they were.
    // These files are replaced by the redesign, step by step; new code keeps every rule.
    files: [
      'app/(site)/**',
      'app/(blog)/**',
      'components/layout/**',
      'components/sections/**',
      'components/case-study/**',
      'components/modals/**',
      // The site footer is used on the migrated pages, so it follows the same rules.
      'components/site/**',
      // So do the redesigned pages: every link out of them leads to a migrated page.
      'components/ds/**',
      'components/agent-builder/**',
      'components/assessment/**',
      'components/eis/**',
      'components/agent-studio/**', 'components/mission-control/**',
      'components/home/**',
      'components/blog/**',
      // The Mission Control, Agent Studio and RecodeIT campaign pages under /lu/, copied markup for markup.
      'components/lu/**',
      'components/RawHtml.tsx',
      'components/runtime/**',
      'components/seo/**',
    ],
    rules: {
      '@next/next/no-html-link-for-pages': 'off',
      '@next/next/no-img-element': 'off',
      '@next/next/no-css-tags': 'off',
      '@next/next/no-page-custom-font': 'off',
    },
  },
  globalIgnores(['.next/**', 'out/**', 'node_modules/**', 'public/**', 'next-env.d.ts']),
]);
