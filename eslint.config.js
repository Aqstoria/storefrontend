import js from '@eslint/js';
import nextConfig from 'eslint-config-next/core-web-vitals.js';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default [
  js.configs.recommended,
  nextConfig,
  {
    rules: {
      'react-hooks/exhaustive-deps': 'off'
    }
  }
];
