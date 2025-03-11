const HtmlWebpackPlugin = require('html-webpack-plugin');

// eslint-disable-next-line import/no-extraneous-dependencies
const { ModuleFederationPlugin } = require('webpack').container;

const path = require('path');

const federationConfig = require('./federation.config.json');

const deps = require('./package.json').dependencies;

const PUBLIC_PATH = process.env.PUBLIC_PATH || undefined;

module.exports = {
  entry: {
    app: './src/index',
  },
  plugins: [
    new ModuleFederationPlugin({
      ...federationConfig,
      filename: 'remoteEntry.js',
      shared: {
        ...deps,
        react: {
          singleton: true,
          eager: true,
          requiredVersion: deps.react,
        },
        'react-dom': {
          singleton: true,
          eager: true,
          requiredVersion: deps['react-dom'],
        },
        'react-router-dom': {
          singleton: true,
          eager: true,
          requiredVersion: deps['react-router-dom'],
        },
        '@mui/material': {
          singleton: true,
          eager: true,
          requiredVersion: deps['@mui/material'],
        },
        '@apollo/client': {
          singleton: true,
          eager: true,
          requiredVersion: deps['@apollo/client'],
        },
        'graphql-request': {
          singleton: true,
          eager: true,
          requiredVersion: deps['graphql-request'],
        },
        graphql: {
          singleton: true,
          eager: true,
          requiredVersion: deps.graphql,
        },
        swr: {
          singleton: true,
          eager: true,
          requiredVersion: deps.swr,
        },
      },
    }),
    new HtmlWebpackPlugin({
      template: './public/index.html',
      excludeChunks: ['sum'],
    }),
  ],
  output: {
    filename: '[name].bundle.js',
    path: path.resolve(__dirname, 'dist'),
    publicPath: PUBLIC_PATH,
    clean: true,
  },
  resolve: {
    extensions: ['.js', '.jsx'],
    alias: {
      src: path.resolve(__dirname, './src'),
    },
  },
  module: {
    rules: [
      {
        test: /bootstrap\.jsx$/,
        loader: 'bundle-loader',
        options: {
          lazy: true,
        },
      },
      {
        test: /\.jsx?$/,
        loader: 'babel-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.(sass|less|css)$/,
        use: ['style-loader', 'css-loader', 'sass-loader'],
      },
    ],
  },
};

