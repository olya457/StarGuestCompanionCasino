import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import {colors, radius} from '../theme';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'muted' | 'outline';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function PrimaryButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
}: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({pressed}) => [
        styles.button,
        variant === 'muted' && styles.muted,
        variant === 'outline' && styles.outline,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}>
      <Text
        style={[
          styles.buttonText,
          variant !== 'primary' && styles.secondaryText,
          disabled && styles.disabledText,
        ]}>
        {title}
      </Text>
    </Pressable>
  );
}

export function ChipButton({
  title,
  active,
  onPress,
  style,
}: {
  title: string;
  active: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.chip,
        active && styles.chipActive,
        pressed && styles.pressed,
        style,
      ]}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>
        {title}
      </Text>
    </Pressable>
  );
}

export function BackLink({onPress}: {onPress: () => void}) {
  return (
    <Pressable onPress={onPress} style={styles.backLink}>
      <Text style={styles.backText}>← Back</Text>
    </Pressable>
  );
}

export function SwitchPill({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{checked: value}}
      onPress={() => onChange(!value)}
      style={[styles.switchTrack, value && styles.switchTrackActive]}>
      <View style={[styles.switchKnob, value && styles.switchKnobActive]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.gold,
    paddingHorizontal: 18,
  },
  muted: {
    backgroundColor: colors.panelMuted,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.gold,
  },
  disabled: {
    opacity: 0.45,
  },
  pressed: {
    opacity: 0.78,
  },
  buttonText: {
    color: '#070707',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryText: {
    color: colors.text,
  },
  disabledText: {
    color: colors.dim,
  },
  chip: {
    minHeight: 36,
    minWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: colors.panel,
    paddingHorizontal: 16,
  },
  chipActive: {
    backgroundColor: colors.gold,
  },
  chipText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#070707',
  },
  backLink: {
    alignSelf: 'flex-start',
    marginBottom: 18,
    paddingVertical: 4,
  },
  backText: {
    color: colors.gold,
    fontSize: 14,
    fontWeight: '700',
  },
  switchTrack: {
    width: 44,
    height: 26,
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.panelMuted,
    paddingHorizontal: 4,
  },
  switchTrackActive: {
    backgroundColor: colors.gold,
  },
  switchKnob: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#817d70',
  },
  switchKnobActive: {
    alignSelf: 'flex-end',
    backgroundColor: '#090b10',
  },
});
