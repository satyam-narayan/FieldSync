const path = require('path');
const env =
  require('dotenv').config({
    path: path.resolve(__dirname, '.env'),
  }).parsed || {};

module.exports = {
  presets: ['module:@react-native/babel-preset'],

  //by own
  plugins: [
    [
      'transform-inline-environment-variables',
      { include: Object.keys(env) },
    ],
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@': './src',
        },
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
      },
    ],
    ['react-native-worklets/plugin'],
  ],
};
