const webpack = require('webpack')
const { merge } = require('webpack-merge')

const git_revision = require('child_process').execSync('git show --format="short" -s').toString().trim()

const path = require('path')

// eslint-disable-next-line import/extensions
const common = require('./webpack.common.js')

const { DefinePlugin } = webpack

module.exports = merge(common, {
  mode: 'development',
  devtool: 'cheap-module-source-map',
  cache: false,
  optimization: {
    minimize: false,
  },
  plugins: [
    new DefinePlugin({
      'process.env.GIT_REVISION': JSON.stringify(git_revision || ''),
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    port: 8002,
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
})
