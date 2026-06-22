import {Platform} from 'react-native';

export const colors = {
  background: '#21001f',
  panel: '#11141c',
  panelSoft: '#171b26',
  panelMuted: '#202636',
  border: 'rgba(255, 255, 255, 0.08)',
  text: '#fff7f4',
  muted: '#c9bfc6',
  dim: '#8f8891',
  gold: '#e3c35a',
  goldSoft: 'rgba(227, 195, 90, 0.16)',
  rose: '#ef7fd0',
  violet: '#7d2f92',
  danger: '#ff7d8a',
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
};

export const spacing = {
  screenX: 18,
  androidEdge: 30,
  iosTabGap: 20,
  androidTabGap: 30,
};

export const typography = {
  title: 24,
  heading: 20,
  body: 15,
  small: 12,
  tiny: 10,
};

export const tabBottomGap = Platform.OS === 'ios' ? spacing.iosTabGap : spacing.androidTabGap;
export const tabBarHeight = 74;
