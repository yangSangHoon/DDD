module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module:react-native-config/babel-plugin',
      {
        envName: 'APP_ENV',
      },
    ],
    'react-native-reanimated/plugin', // Must be last
  ],
};
