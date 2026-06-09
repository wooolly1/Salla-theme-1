const path = require('path');
const glob = require('glob');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

/**
 * Collect every top-level JS entry under src/assets/js so that page-specific
 * bundles (app.js, home.js, ...) are emitted individually into /public.
 */
const jsEntries = glob.sync('./src/assets/js/*.js').reduce((entries, file) => {
  const name = path.basename(file, '.js');
  entries[name] = file;
  return entries;
}, {});

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';

  return {
    entry: {
      ...jsEntries,
      app: ['./src/assets/js/app.js', './src/assets/styles/app.scss'],
    },
    output: {
      path: path.resolve(__dirname, 'public'),
      filename: '[name].js',
      clean: true,
    },
    module: {
      rules: [
        {
          test: /\.m?js$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['@babel/preset-env'],
              plugins: ['@babel/plugin-transform-runtime'],
            },
          },
        },
        {
          test: /\.s[ac]ss$/i,
          use: [
            MiniCssExtractPlugin.loader,
            'css-loader',
            'postcss-loader',
            'sass-loader',
          ],
        },
      ],
    },
    plugins: [
      new MiniCssExtractPlugin({ filename: '[name].css' }),
      new CopyWebpackPlugin({
        patterns: [
          { from: 'src/assets/images', to: 'images', noErrorOnMissing: true },
        ],
      }),
    ],
    optimization: {
      minimizer: ['...', new CssMinimizerPlugin()],
    },
    devtool: isProduction ? false : 'source-map',
    watchOptions: {
      ignored: /node_modules/,
    },
  };
};
