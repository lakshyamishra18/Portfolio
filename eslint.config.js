import globals from 'globals';
import react from 'eslint-plugin-react';

export default [
  {
    files: ['src/**/*.{js,jsx}', 'vite.config.js'],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { react },
    rules: {
      'no-undef': 'error',
      'no-unused-vars': 'error',
      'react/jsx-no-undef': 'error',
      'react/jsx-uses-vars': 'error',
    },
  },
  {
    files: ['vite.config.js', 'src/**/*.test.js'],
    languageOptions: { globals: globals.node },
  },
];
