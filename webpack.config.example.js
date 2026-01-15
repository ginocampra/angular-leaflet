const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');
const AngularCompilerPlugin = require('@ngtools/webpack').AngularWebpackPlugin;

module.exports = {
  mode: 'production',
  entry: './example/src/main.ts',
  output: {
    path: path.resolve(__dirname, 'example/dist'),
    filename: 'bundle.js',
  },
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        loader: '@ngtools/webpack',
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.html$/,
        use: 'raw-loader',
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
  plugins: [
    new AngularCompilerPlugin({
      tsconfig: path.resolve(__dirname, 'example/tsconfig.json'),
    }),
    new CopyPlugin({
      patterns: [
        { from: 'example/src/index.html', to: 'index.html' },
      ],
    }),
  ],
  externals: {
    leaflet: 'L',
  },
  devtool: false,
};
