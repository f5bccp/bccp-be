/**
 * @param {import('webpack').Configuration} options
 * @param {typeof import('webpack')} webpack
 */
module.exports = (options, webpack) => ({
  plugins: [
    ...(options.plugins ?? []),
    new webpack.DefinePlugin({
      __BUILD_VERSION__: JSON.stringify(
        process.env.APP_BUILD_VERSION || 'local',
      ),
    }),
  ],
});
