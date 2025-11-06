// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import importPlugin from 'eslint-plugin-import';

export default tseslint.config(
  // Global ignores
  {
    ignores: [
      'eslint.config.mjs',
      'dist/**',
      'node_modules/**',
      'src/db/migrations/**',
    ],
  },
  // Base recommended
  eslint.configs.recommended,
  // TS strict/recommended with type-checking
  ...tseslint.configs.recommendedTypeChecked,
  // Prettier integration
  eslintPluginPrettierRecommended,
  // TypeScript files rules
  {
    files: ['**/*.ts'],
    plugins: {
      import: importPlugin,
    },
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.es2023,
        ...globals.jest,
      },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    settings: {
      'import/resolver': {
        typescript: {
          project: './tsconfig.json',
        },
      },
    },
    rules: {
      // Prettier formatting as source of truth
      'prettier/prettier': [
        'error',
        {
          printWidth: 120,
          semi: true,
          singleQuote: false,
          tabWidth: 2,
          useTabs: false,
          endOfLine: 'lf',
        },
      ],

      // Style basics
      quotes: ['error', 'double', { avoidEscape: true }],
      semi: ['error', 'always'],

      // Naming conventions
      camelcase: 'off',
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: 'default',
          format: ['camelCase'],
          leadingUnderscore: 'allowSingleOrDouble',
        },
        {
          selector: 'variable',
          format: ['camelCase', 'UPPER_CASE'],
          leadingUnderscore: 'allowSingleOrDouble',
        },
        {
          selector: 'function',
          format: ['camelCase'],
          leadingUnderscore: 'allowSingleOrDouble',
        },
        { selector: 'class', format: ['PascalCase'] },
        { selector: ['typeLike', 'enumMember'], format: ['PascalCase'] },
      ],

      // Typing discipline
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/explicit-function-return-type': [
        'error',
        {
          allowExpressions: false,
          allowHigherOrderFunctions: true,
          allowTypedFunctionExpressions: true,
        },
      ],
      '@typescript-eslint/typedef': [
        'error',
        {
          arrayDestructuring: true,
          arrowParameter: true,
          memberVariableDeclaration: true,
          objectDestructuring: true,
          parameter: true,
          propertyDeclaration: true,
          variableDeclaration: true,
          variableDeclarationIgnoreFunction: false,
        },
      ],

      // Unused code
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      // Empty functions
      'no-empty-function': 'off',
      '@typescript-eslint/no-empty-function': ['error'],

      // Console usage (forbid console.log; allow warn/error)
      'no-console': ['error', { allow: ['warn', 'error'] }],

      // Function size (soft warning)
      'max-lines-per-function': [
        'warn',
        { max: 40, skipBlankLines: true, skipComments: true, IIFE: true },
      ],

      // Import rules
      'import/no-unresolved': 'error',
      'import/named': 'error',
      'import/order': [
        'warn',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
            'object',
            'type',
          ],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],

      // Prevent fragile Model.create casts like `as Partial<Model>` or double casts
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'CallExpression[callee.property.name="create"] TSAsExpression[typeAnnotation.typeName.name="Partial"]',
          message:
            'Do not assert to Partial<Model> when calling Model.create. Build a plain attributes object instead.',
        },
        {
          selector: 'TSAsExpression TSAsExpression',
          message:
            'Avoid double type assertions (e.g., `as unknown as X`). Use proper typing.',
        },
      ],
    },
  },
  // JS files (tooling) basic env
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.es2023,
      },
    },
  },
  // Entities: allow decorators that look unused
  {
    files: ['src/db/entities/**/*.ts'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
);
