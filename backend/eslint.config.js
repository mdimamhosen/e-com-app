import js from '@eslint/js';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export default [
  {
    ignores: [
      'node_modules/',
      'dist/',
      '.env'
    ]
  },
  {
    ...js.configs.recommended,
    languageOptions: {
      ...js.configs.recommended.languageOptions,
      globals: {
        ...js.configs.recommended.languageOptions?.globals,
        process: 'readonly'
      }
    }
  }
];
