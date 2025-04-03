const { merge } = require('webpack-merge');

const path = require('path');

// eslint-disable-next-line import/extensions
const common = require('./webpack.common.js');

module.exports = merge(common, {
  mode: 'development',
  devtool: 'cheap-module-source-map',
  cache: false,
  optimization: {
    minimize: false,
  },
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    port: 4001,
    historyApiFallback: { disableDotRule: true },
    hot: true,
    allowedHosts: ['all'],
    // proxy: [
    //   {
    //     context: ['/auth'],
    //     pathRewrite: { '^/auth': '' },
    //     target: 'https://keycloak-sumcore.dvsumd-kbc004lk.apps.innodev.local',
    //     secure: false,
    //     changeOrigin: true,
    //   },
    // ],
  },
});

