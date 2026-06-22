import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import type {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {colors, radius, tabBarHeight, tabBottomGap} from '../theme';

const icons: Record<string, string> = {
  HomeTab: '🏠',
  EventsTab: '📅',
  VenuesTab: '📍',
  MenuTab: '🍴',
  LightingTab: '💡',
  ClimateTab: '🌡️',
};

export function FloatingTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  return (
    <View style={[styles.wrap, {bottom: tabBottomGap}]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const options = descriptors[route.key].options;

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={focused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={() => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!focused && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
            }}
            style={styles.item}>
            <View style={[styles.iconFrame, focused && styles.iconFrameActive]}>
              <Text style={[styles.icon, !focused && styles.iconMuted]}>
                {icons[route.name]}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 18,
    right: 18,
    height: tabBarHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: 'rgba(17, 20, 28, 0.97)',
  },
  item: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconFrame: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  iconFrameActive: {
    borderWidth: 1,
    borderColor: 'rgba(227, 195, 90, 0.46)',
    backgroundColor: colors.goldSoft,
  },
  icon: {
    fontSize: 22,
  },
  iconMuted: {
    opacity: 0.54,
  },
});
