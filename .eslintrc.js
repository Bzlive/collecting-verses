module.exports={
  "parserOptions": {
    ecmaFeatures: {
      jsx: true,
   },
  },
  "plugins": [],
  "rules": {},
  "settings": {
    'import/resolver': {
      webpack: {
        config: {
          resolve: {
            alias: {
              '@': require('path').resolve('src'),
            },
            extensions: ['.ts', '.tsx'],
          },
        }
      }
    }
  },
  globals: {
    SENTRY_CONFIG: 'readonly',
    wx: true,
    definePageConfig: true,
    __non_webpack_require__: 'readonly',
  },
  ignorePatterns: ['mock/**/*.ts'],
}