/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('react-native-maps', () => {
  const mockReact = require('react');
  const {View} = require('react-native');
  const MapView = (props: object) => mockReact.createElement(View, props);
  const Marker = (props: object) => mockReact.createElement(View, props);
  return {
    __esModule: true,
    default: MapView,
    Marker,
  };
});

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
