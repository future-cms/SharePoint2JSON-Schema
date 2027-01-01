'use strict';

const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  {
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
    rules: {
      'no-unused-expressions': 'warn',
      'no-unused-vars': 'warn',
      indent: ['warn', 2],
      quotes: ['warn', 'single'],
      semi: ['warn', 'always']
    }
  }
];
