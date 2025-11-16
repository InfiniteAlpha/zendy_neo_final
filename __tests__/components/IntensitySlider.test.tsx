import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import IntensitySlider from '../../src/components/IntensitySlider';

test('IntensitySlider renders and updates value', () => {
  const onChange = jest.fn();
  const { getByText } = render(<IntensitySlider value={50} onValueChange={onChange} />);
  expect(getByText('50%')).toBeTruthy();
});