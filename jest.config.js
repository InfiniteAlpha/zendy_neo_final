module.exports = {
  preset: 'react-native',
  testEnvironment: 'jsdom',
  transform: {},
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect'],
};