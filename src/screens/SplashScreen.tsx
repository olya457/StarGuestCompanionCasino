import React, {useEffect} from 'react';
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {images} from '../assets/images';
import {colors} from '../theme';
import {readFlag, storageKeys} from '../storage/persistence';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({navigation}: Props) {
  useEffect(() => {
    let mounted = true;
    const timer = setTimeout(async () => {
      const complete = await readFlag(storageKeys.onboarding);
      if (mounted) {
        navigation.reset({
          index: 0,
          routes: [{name: complete ? 'Main' : 'Onboarding'}],
        });
      }
    }, 5000);

    return () => {
      mounted = false;
      clearTimeout(timer);
    };
  }, [navigation]);

  return (
    <ImageBackground source={images.splash} resizeMode="cover" style={styles.bg}>
      <StatusBar
        translucent
        barStyle="light-content"
        backgroundColor="transparent"
      />
      <View style={styles.overlay} />
      <View style={styles.center}>
        <Text style={styles.title}>Star Guest</Text>
        <Text style={styles.title}>Companion Casino</Text>
        <Text style={styles.subtitle}>Your Personal Resort Guide</Text>
        <Image source={images.logo} style={styles.logo} resizeMode="cover" />
      </View>
      <ActivityIndicator color={colors.rose} size="large" style={styles.loader} />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: '#020712',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  title: {
    color: colors.text,
    textAlign: 'center',
    fontSize: 28,
    fontWeight: '400',
  },
  subtitle: {
    marginTop: 14,
    marginBottom: 32,
    color: colors.text,
    textAlign: 'center',
    fontSize: 16,
    fontStyle: 'italic',
  },
  logo: {
    width: 200,
    height: 200,
    borderRadius: 28,
  },
  loader: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: 48,
  },
});
