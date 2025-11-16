import React from 'react';
import { render } from '@testing-library/react-native';
import BinauralPlayerScreen from '../../src/screens/BinauralPlayerScreen';

test('renders BinauralPlayerScreen without crashing', () => {
  const { getByText } = render(<BinauralPlayerScreen />);
  expect(getByText('Binaural Beats')).toBeTruthy();
});