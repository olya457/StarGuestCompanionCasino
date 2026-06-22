import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, typography} from '../theme';

export function PageTitle({children}: {children: string}) {
  return <Text style={styles.title}>{children}</Text>;
}

export function SectionHeader({children}: {children: string}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionText}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.text,
    fontSize: typography.title,
    fontWeight: '800',
    marginBottom: 24,
  },
  section: {
    marginTop: 22,
    marginBottom: 10,
  },
  sectionText: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
});
