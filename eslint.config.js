const babelParser = require('@babel/eslint-parser');
const globals = require('globals');
const importPlugin = require('eslint-plugin-import');
const js = require('@eslint/js');
const reactPlugin = require('eslint-plugin-react');

module.exports = [
  js.configs.recommended,
  reactPlugin.configs.flat.recommended,
  importPlugin.flatConfigs.errors,
  importPlugin.flatConfigs.warnings,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      parser: babelParser,
      globals: {
        ...globals.browser,
        ...globals.es2015,
        ...globals.node,
        APP_VERSION: true,
        getQueryVariable: true
      }
    },
    linterOptions: {
      reportUnusedDisableDirectives: 'off'
    },
    settings: {
      'import/resolver': {
        webpack: {
          config: 'scripts/webpack.dev.config.js'
        }
      },
      'import/ignore': ['node_modules'],
      react: {
        version: 'detect'
      }
    },
    rules: {
      curly: ['warn', 'all'],
      'linebreak-style': ['error', 'unix'],
      'no-console': ['error', { allow: ['warn', 'error', 'info'] }],
      'prefer-const': 'error',
      quotes: ['error', 'single', 'avoid-escape'],
      semi: ['error', 'always'],
      'sort-imports': [
        'warn',
        {
          ignoreCase: false,
          ignoreMemberSort: false,
          memberSyntaxSortOrder: ['none', 'all', 'multiple', 'single']
        }
      ],
      'no-useless-escape': 'off',
      'no-unused-vars': ['error', { caughtErrors: 'none' }],
      'no-empty': ['warn', { allowEmptyCatch: true }],
      'import/no-named-as-default-member': 'off',
      'react/prop-types': 'off'
    }
  }
];
