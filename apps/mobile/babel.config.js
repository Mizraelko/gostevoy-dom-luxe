module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          extensions: ['.tsx', '.ts', '.js', '.jsx', '.json'],
          alias: {
            '@gostevoy-dom-luxe/ui': '../../packages/ui/src',
            '@gostevoy-dom-luxe/shared': '../../packages/shared/src'
          }
        }
      ],
      'react-native-reanimated/plugin'
    ]
  };
};




