const path = require('path');

module.exports = {
  configureWebpack: {
    resolve: {
      alias: {
        'squeeze-utils': path.resolve(__dirname, '../squeeze-utils/src/index.ts'),
      },
    },
  },
  chainWebpack: (config) => {
    config.plugins.delete('fork-ts-checker');
  },
};
