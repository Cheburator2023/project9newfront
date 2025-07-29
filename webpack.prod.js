const webpack = require('webpack')
const { merge } = require('webpack-merge')

const { DefinePlugin } = webpack
const git_revision = require('child_process').execSync('git show --format="short" -s').toString().trim()

// eslint-disable-next-line import/extensions
const common = require('./webpack.common.js')

module.exports = merge(common, {
  mode: 'production',
  devtool: 'cheap-module-source-map',
  optimization: {
    minimize: false,
  },
  plugins: [
    new DefinePlugin({
      'process.env.GIT_REVISION': JSON.stringify(git_revision || ''),
    }),
  ],
})
