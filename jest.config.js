module.exports = {
  preset: 'react-native',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.(css|less|scss|sass)$': '<rootDir>/__mocks__/styleMock.js',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|nativewind|react-native-css-interop|react-native-reanimated|react-native-gesture-handler|@shopify|react-native-svg|@notifee|react-native-mmkv|react-native-keychain|react-native-haptic-feedback|react-native-bootsplash|react-native-safe-area-context|react-native-screens|react-native-worklets|@react-native-vector-icons|@d11|victory-native)/)',
  ],
};
