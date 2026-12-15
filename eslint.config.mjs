import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // public/assets holds the taste kit's files, copied unchanged: not ours to lint.
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'public/assets/**']),
]);
