import React, {useState} from 'react';
import {
  ImageBackground,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {images} from '../assets/images';
import {PrimaryButton} from '../components/Buttons';
import type {RootStackParamList} from '../navigation/types';
import {writeFlag, storageKeys} from '../storage/persistence';
import {colors, radius, spacing} from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const slides = [
  {
    title: 'Welcome to Your Stay',
    text: 'Access resort services, events, dining, and room controls from one elegant app.',
  },
  {
    title: "Discover What's On",
    text: 'Browse resort events, view locations, and explore activities happening during your visit.',
  },
  {
    title: 'Order With Ease',
    text: 'Explore menus, add items to your cart, and send dining orders in just a few taps.',
  },
  {
    title: 'Control Your Room',
    text: 'Adjust lighting and climate settings to create the perfect atmosphere anytime.',
  },
];

export function OnboardingScreen({navigation}: Props) {
  const [index, setIndex] = useState(0);
  const insets = useSafeAreaInsets();
  const {height} = useWindowDimensions();
  const compact = height < 720;
  const slide = slides[index];

  const finish = async () => {
    await writeFlag(storageKeys.onboarding, true);
    navigation.reset({index: 0, routes: [{name: 'Main'}]});
  };

  const next = () => {
    if (index === slides.length - 1) {
      finish();
      return;
    }
    setIndex(value => value + 1);
  };

  return (
    <ImageBackground
      source={images.onboarding[index]}
      resizeMode="cover"
      style={styles.bg}>
      <StatusBar
        translucent
        barStyle="light-content"
        backgroundColor="transparent"
      />
      <View style={styles.overlay} />
      <View style={[styles.progress, {top: insets.top + 46}]}>
        {slides.map((_, progressIndex) => (
          <Pressable
            key={progressIndex}
            onPress={() => setIndex(progressIndex)}
            style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                progressIndex <= index && styles.progressFillActive,
              ]}
            />
          </Pressable>
        ))}
      </View>
      <View style={[styles.copy, compact ? styles.copyCompact : styles.copyTall]}>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.text}>{slide.text}</Text>
      </View>
      <PrimaryButton
        title={index === slides.length - 1 ? 'Start' : 'Continue'}
        onPress={next}
        style={[
          styles.button,
          {
            bottom:
              insets.bottom +
              (Platform.OS === 'ios' ? spacing.iosTabGap : spacing.androidEdge),
          },
        ]}
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: '#050712',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(9, 0, 12, 0.28)',
  },
  progress: {
    position: 'absolute',
    left: 34,
    right: 34,
    flexDirection: 'row',
    gap: 7,
  },
  progressTrack: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  progressFill: {
    height: '100%',
    width: 0,
    borderRadius: 2,
  },
  progressFillActive: {
    width: '100%',
    backgroundColor: colors.gold,
  },
  copy: {
    position: 'absolute',
    left: 32,
    right: 32,
  },
  copyCompact: {
    bottom: 126,
  },
  copyTall: {
    bottom: 168,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
  },
  text: {
    marginTop: 18,
    color: colors.text,
    fontSize: 16,
    lineHeight: 25,
    fontWeight: '600',
  },
  button: {
    position: 'absolute',
    left: 32,
    right: 32,
    borderRadius: radius.md,
  },
});
