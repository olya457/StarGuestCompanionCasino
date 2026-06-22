import React, {ReactNode} from 'react';
import {
  ImageBackground,
  Platform,
  ScrollView,
  StatusBar,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {images} from '../assets/images';
import {spacing, tabBarHeight, tabBottomGap} from '../theme';

type Props = {
  children: ReactNode;
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  withoutTabPadding?: boolean;
};

export function AppScreen({
  children,
  scroll = true,
  contentStyle,
  withoutTabPadding = false,
}: Props) {
  const insets = useSafeAreaInsets();
  const topPadding =
    insets.top + (Platform.OS === 'android' ? spacing.androidEdge : 22);
  const bottomPadding = withoutTabPadding
    ? insets.bottom + 26
    : tabBarHeight + tabBottomGap + 24;
  const computedStyle = [
    styles.content,
    {paddingTop: topPadding, paddingBottom: bottomPadding},
    contentStyle,
  ];

  return (
    <ImageBackground source={images.background} style={styles.background}>
      <StatusBar
        translucent
        barStyle="light-content"
        backgroundColor="transparent"
      />
      {scroll ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={computedStyle}>
          {children}
        </ScrollView>
      ) : (
        <View style={computedStyle}>{children}</View>
      )}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#21001f',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.screenX,
  },
});
