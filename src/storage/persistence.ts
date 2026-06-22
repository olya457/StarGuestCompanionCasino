import AsyncStorage from '@react-native-async-storage/async-storage';

const keys = {
  onboarding: 'sgcc:onboarding-complete',
  dnd: 'sgcc:do-not-disturb',
  lighting: 'sgcc:lighting',
  climate: 'sgcc:climate',
};

export const storageKeys = keys;

export async function readFlag(key: string) {
  const value = await AsyncStorage.getItem(key);
  return value === 'true';
}

export async function writeFlag(key: string, value: boolean) {
  await AsyncStorage.setItem(key, value ? 'true' : 'false');
}

export async function readJson<T>(key: string, fallback: T) {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) {
    return fallback;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function writeJson<T>(key: string, value: T) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}
