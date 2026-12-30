import globals from 'globals';

export default [
  {
    files: ['src/**/*.{js,jsx}', 'vite.config.js'],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      'no-undef': 'error',
      'no-unused-vars': 'error',
    },
  },
  {
    files: ['vite.config.js', 'src/**/*.test.js'],
    languageOptions: { globals: globals.node },
  },
];
