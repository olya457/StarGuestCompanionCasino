import React, {useEffect, useState} from 'react';
import {Modal, Pressable, StyleSheet, Text, View} from 'react-native';
import {AppScreen} from '../components/AppScreen';
import {ChipButton, PrimaryButton, SwitchPill} from '../components/Buttons';
import {PageTitle, SectionHeader} from '../components/SectionHeader';
import {readJson, storageKeys, writeJson} from '../storage/persistence';
import type {ClimateSettings} from '../types';
import {colors, radius} from '../theme';

const modes = ['Cool', 'Heat', 'Auto', 'Fan'];
const presets = ['Sleep', 'Comfort', 'Energy'];

const defaultSettings: ClimateSettings = {
  temperature: 22,
  mode: 'Cool',
  preset: 'Comfort',
  ecoMode: false,
  autoOff: false,
};

export function ClimateScreen() {
  const [settings, setSettings] = useState(defaultSettings);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    readJson(storageKeys.climate, defaultSettings).then(setSettings);
  }, []);

  const update = (patch: Partial<ClimateSettings>) => {
    setSettings(current => ({...current, ...patch}));
  };

  const apply = async () => {
    await writeJson(storageKeys.climate, settings);
    setConfirm(false);
  };

  return (
    <>
      <AppScreen>
        <PageTitle>Climate</PageTitle>

        <View style={styles.tempCard}>
          <Text style={styles.meta}>Current Temperature</Text>
          <View style={styles.tempRow}>
            <Pressable
              onPress={() =>
                update({temperature: Math.max(16, settings.temperature - 1)})
              }
              style={styles.tempButton}>
              <Text style={styles.tempButtonText}>−</Text>
            </Pressable>
            <View style={styles.tempValueWrap}>
              <Text style={styles.tempValue}>{settings.temperature}</Text>
              <Text style={styles.tempUnit}>°C</Text>
            </View>
            <Pressable
              onPress={() =>
                update({temperature: Math.min(30, settings.temperature + 1)})
              }
              style={styles.tempButton}>
              <Text style={styles.tempButtonText}>+</Text>
            </Pressable>
          </View>
        </View>

        <SectionHeader>Mode</SectionHeader>
        <View style={styles.optionRow}>
          {modes.map(mode => (
            <ChipButton
              key={mode}
              title={mode}
              active={settings.mode === mode}
              onPress={() => update({mode})}
              style={styles.optionButton}
            />
          ))}
        </View>

        <SectionHeader>Quick Presets</SectionHeader>
        <View style={styles.optionRow}>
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

        <View style={styles.rows}>
          <ClimateToggle
            title="Eco Mode"
            subtitle="Reduces energy usage"
            value={settings.ecoMode}
            onChange={ecoMode => update({ecoMode})}
          />
          <ClimateToggle
            title="Auto Off"
            subtitle="After 2 hours"
            value={settings.autoOff}
            onChange={autoOff => update({autoOff})}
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
            <Text style={styles.modalTitle}>Apply Climate Settings?</Text>
            <Text style={styles.modalText}>
              Your climate preferences will be applied to your room.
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

function ClimateToggle({
  title,
  subtitle,
  value,
  onChange,
}: {
  title: string;
  subtitle: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <View style={styles.toggleRow}>
      <View>
        <Text style={styles.toggleTitle}>{title}</Text>
        <Text style={styles.toggleSubtitle}>{subtitle}</Text>
      </View>
      <SwitchPill value={value} onChange={onChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  tempCard: {
    alignItems: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  meta: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  tempRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 18,
  },
  tempButton: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 23,
    backgroundColor: colors.panelMuted,
  },
  tempButtonText: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
  },
  tempValueWrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  tempValue: {
    color: '#f7dc83',
    fontSize: 48,
    lineHeight: 54,
    fontWeight: '900',
  },
  tempUnit: {
    color: colors.muted,
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 8,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  optionButton: {
    flex: 1,
    minWidth: 0,
    borderRadius: radius.sm,
  },
  presetButton: {
    flex: 1,
    minWidth: 0,
    borderRadius: radius.sm,
  },
  rows: {
    overflow: 'hidden',
    marginTop: 16,
    borderRadius: radius.md,
    backgroundColor: colors.panel,
  },
  toggleRow: {
    minHeight: 64,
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
    fontWeight: '800',
  },
  toggleSubtitle: {
    marginTop: 6,
    color: colors.rose,
    fontSize: 11,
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
