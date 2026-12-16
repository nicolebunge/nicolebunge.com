import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import perfectionist from 'eslint-plugin-perfectionist';
import { defineConfig, globalIgnores } from 'eslint/config';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  perfectionist.configs['recommended-natural'],
  globalIgnores(['.next/**', 'build/**', 'coverage/**', 'next-env.d.ts', 'out/**']),
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { fixStyle: 'separate-type-imports', prefer: 'type-imports' },
      ],
      'func-style': ['error', 'declaration'],
      'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
      'import/exports-last': 'error',
      'import/group-exports': 'error',
      'import/no-default-export': 'error',
      'padding-line-between-statements': [
        'error',
        { blankLine: 'always', next: ['return', 'if', 'expression'], prev: ['const', 'let'] },
        { blankLine: 'always', next: 'return', prev: '*' },
        { blankLine: 'always', next: ['block-like', 'multiline-expression'], prev: '*' },
        { blankLine: 'always', next: '*', prev: ['block-like', 'multiline-expression'] },
        { blankLine: 'never', next: ['const', 'let'], prev: ['const', 'let'] },
      ],
      'react/destructuring-assignment': ['error', 'always'],
    },
  },
  {
    files: [
      'src/app/**/*.{ts,tsx}',
      'src/loaders/cloudinary.ts',
      '**/*.stories.tsx',
      '*.config.{mjs,ts}',
    ],
    rules: {
      'import/no-default-export': 'off',
    },
  },
  {
    settings: {
      react: {
        version: '19',
      },
    },
  },
]);

export default eslintConfig;
