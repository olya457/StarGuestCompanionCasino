import React, {useMemo, useState} from 'react';
import {PanResponder, StyleSheet, View} from 'react-native';
import {colors} from '../theme';

type Props = {
  value: number;
  onChange: (value: number) => void;
};

export function RangeSlider({value, onChange}: Props) {
  const [width, setWidth] = useState(1);
  const responder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: event => {
          const next = Math.round((event.nativeEvent.locationX / width) * 100);
          onChange(Math.max(0, Math.min(100, next)));
        },
        onPanResponderMove: event => {
          const next = Math.round((event.nativeEvent.locationX / width) * 100);
          onChange(Math.max(0, Math.min(100, next)));
        },
      }),
    [onChange, width],
  );

  return (
    <View
      style={styles.track}
      onLayout={event => setWidth(event.nativeEvent.layout.width)}
      {...responder.panHandlers}>
      <View style={[styles.fill, {width: `${value}%`}]} />
      <View style={[styles.thumb, {left: `${value}%`}]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 22,
    justifyContent: 'center',
  },
  fill: {
    height: 4,
    borderRadius: 4,
    backgroundColor: colors.gold,
  },
  thumb: {
    position: 'absolute',
    width: 20,
    height: 20,
    marginLeft: -10,
    borderRadius: 10,
    backgroundColor: colors.gold,
    borderWidth: 3,
    borderColor: colors.panel,
  },
});
