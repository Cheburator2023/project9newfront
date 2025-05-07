const { merge } = require('webpack-merge')

// eslint-disable-next-line import/extensions
const common = require('./webpack.common.js')

module.exports = merge(common, {
  mode: 'production',
  devtool: 'cheap-module-source-map',
  optimization: {
    minimize: false,
  },
})

