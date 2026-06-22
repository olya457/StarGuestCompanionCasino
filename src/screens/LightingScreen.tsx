import React, {useEffect, useState} from 'react';
import {Modal, StyleSheet, Text, View} from 'react-native';
import {AppScreen} from '../components/AppScreen';
import {ChipButton, PrimaryButton, SwitchPill} from '../components/Buttons';
import {RangeSlider} from '../components/RangeSlider';
import {PageTitle, SectionHeader} from '../components/SectionHeader';
import {readJson, storageKeys, writeJson} from '../storage/persistence';
import type {LightingSettings} from '../types';
import {colors, radius} from '../theme';

const presets = ['Relax', 'Work', 'Sleep', 'Bright', 'Movie', 'Romance'];

const defaultSettings: LightingSettings = {
  brightness: 70,
  preset: 'Relax',
  bedroom: true,
  lounge: true,
  balcony: false,
  nightLight: false,
  autoDim: true,
};

export function LightingScreen() {
  const [settings, setSettings] = useState(defaultSettings);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    readJson(storageKeys.lighting, defaultSettings).then(setSettings);
  }, []);

  const update = (patch: Partial<LightingSettings>) => {
    setSettings(current => ({...current, ...patch}));
  };

  const apply = async () => {
    await writeJson(storageKeys.lighting, settings);
    setConfirm(false);
  };

  return (
    <>
      <AppScreen>
        <PageTitle>Lighting</PageTitle>

        <View style={styles.brightnessCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.meta}>Master Brightness</Text>
            <Text style={styles.percent}>{settings.brightness}%</Text>
          </View>
          <RangeSlider
            value={settings.brightness}
            onChange={brightness => update({brightness})}
          />
        </View>

        <SectionHeader>Scene Presets</SectionHeader>
        <View style={styles.presetGrid}>
          {presets.map(preset => (
            <ChipButton
              key={preset}
              title={preset}
              active={settings.preset === preset}
              onPress={() => update({preset})}
              style={styles.presetButton}
            />
          ))}
        </View>

        <SectionHeader>Zone Controls</SectionHeader>
        <View style={styles.rows}>
          <ToggleRow
            title="Bedroom"
            value={settings.bedroom}
            onChange={bedroom => update({bedroom})}
          />
          <ToggleRow
            title="Lounge"
            value={settings.lounge}
            onChange={lounge => update({lounge})}
          />
          <ToggleRow
            title="Balcony"
            value={settings.balcony}
            onChange={balcony => update({balcony})}
          />
          <ToggleRow
            title="Night Light"
            value={settings.nightLight}
            onChange={nightLight => update({nightLight})}
          />
          <ToggleRow
            title="Auto Dim"
            value={settings.autoDim}
            onChange={autoDim => update({autoDim})}
          />
        </View>

        <PrimaryButton
          title="Apply Settings"
          onPress={() => setConfirm(true)}
          style={styles.applyButton}
        />
      </AppScreen>

      <Modal visible={confirm} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Apply Lighting Settings?</Text>
            <Text style={styles.modalText}>
              Your lighting preferences will be applied to your room.
            </Text>
            <View style={styles.modalButtons}>
              <PrimaryButton
                title="Cancel"
                variant="muted"
                onPress={() => setConfirm(false)}
                style={styles.modalButton}
              />
              <PrimaryButton
                title="Apply"
                onPress={apply}
                style={styles.modalButton}
              />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

function ToggleRow({
  title,
  value,
  onChange,
}: {
  title: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <View style={styles.toggleRow}>
      <Text style={styles.toggleTitle}>{title}</Text>
      <SwitchPill value={value} onChange={onChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  brightnessCard: {
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  meta: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  percent: {
    color: colors.gold,
    fontSize: 13,
    fontWeight: '900',
  },
  presetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  presetButton: {
    flexBasis: '31%',
    flexGrow: 1,
    borderRadius: radius.sm,
  },
  rows: {
    overflow: 'hidden',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
  },
  toggleRow: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: 14,
  },
  toggleTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  applyButton: {
    marginTop: 16,
  },
  modalOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.42)',
    paddingHorizontal: 28,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    borderRadius: radius.lg,
    backgroundColor: colors.panelSoft,
    padding: 24,
  },
  modalTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
  },
  modalText: {
    marginTop: 14,
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  modalButton: {
    flex: 1,
  },
});
