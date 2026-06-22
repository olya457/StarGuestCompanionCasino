import React, {useEffect, useState} from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {AppScreen} from '../components/AppScreen';
import {PrimaryButton, SwitchPill} from '../components/Buttons';
import {PageTitle, SectionHeader} from '../components/SectionHeader';
import {events, menuItems, venues} from '../data/resortData';
import type {AppTabParamList} from '../navigation/types';
import {readFlag, storageKeys, writeFlag} from '../storage/persistence';
import {colors, radius} from '../theme';

type Props = BottomTabScreenProps<AppTabParamList, 'HomeTab'>;

const controlCards = [
  {label: 'Menu', icon: '🍴', tab: 'MenuTab' as const},
  {label: 'Lighting', icon: '💡', tab: 'LightingTab' as const},
  {label: 'Climate', icon: '🌡️', tab: 'ClimateTab' as const},
];

export function HomeScreen({navigation}: Props) {
  const [dnd, setDnd] = useState(false);
  const {width} = useWindowDimensions();
  const compact = width < 360;
  const featured = events[0];
  const special = menuItems.find(item => item.id === 'truffle-pasta')!;
  const popularVenues = venues.slice(0, 3);

  useEffect(() => {
    readFlag(storageKeys.dnd).then(setDnd);
  }, []);

  const changeDnd = (value: boolean) => {
    setDnd(value);
    writeFlag(storageKeys.dnd, value);
  };

  return (
    <AppScreen>
      <PageTitle>Home</PageTitle>

      <View style={styles.reservation}>
        <View style={styles.reservationCell}>
          <Text style={styles.meta}>Reservation</Text>
          <Text style={styles.value}>MRG-1024</Text>
        </View>
        <View style={styles.reservationCell}>
          <Text style={styles.meta}>Room</Text>
          <Text style={styles.value}>1208</Text>
        </View>
        <View style={styles.reservationCell}>
          <Text style={styles.meta}>Check In</Text>
          <Text style={styles.value}>Jun 20</Text>
        </View>
        <View style={styles.reservationCell}>
          <Text style={styles.meta}>Check Out</Text>
          <Text style={styles.value}>Jun 25</Text>
        </View>
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>
          {dnd ? 'Do Not Disturb (Active)' : 'Do Not Disturb'}
        </Text>
        <SwitchPill value={dnd} onChange={changeDnd} />
      </View>

      <Pressable
        onPress={() =>
          navigation.navigate('EventsTab', {
            screen: 'EventDetail',
            params: {eventId: featured.id},
          })
        }
        style={styles.featureCard}>
        <Image source={featured.image} style={styles.featureImage} />
        <View style={styles.featureBody}>
          <Text style={styles.cardTitle}>{featured.title}</Text>
          <Text style={styles.goldText}>{featured.dateTime}</Text>
          <Text style={styles.bodyText}>{featured.shortDescription}</Text>
        </View>
      </Pressable>

      <SectionHeader>Tonight's Special</SectionHeader>
      <View style={styles.specialCard}>
        <Image source={special.image} style={styles.specialImage} />
        <View style={styles.specialText}>
          <Text style={styles.cardTitle}>{special.name}</Text>
          <Text style={styles.bodyText} numberOfLines={1}>
            {special.ingredients}
          </Text>
          <Text style={styles.goldText}>${special.price}</Text>
        </View>
        <PrimaryButton
          title="Order"
          onPress={() => navigation.navigate('MenuTab', {screen: 'MenuHome'})}
          style={styles.orderButton}
        />
      </View>

      <SectionHeader>Room Controls</SectionHeader>
      <View style={[styles.controls, compact && styles.controlsCompact]}>
        {controlCards.map(card => (
          <Pressable
            key={card.label}
            onPress={() => {
              if (card.tab === 'MenuTab') {
                navigation.navigate('MenuTab', {screen: 'MenuHome'});
                return;
              }
              navigation.navigate(card.tab);
            }}
            style={styles.controlCard}>
            <Text style={styles.controlIcon}>{card.icon}</Text>
            <Text style={styles.controlLabel}>{card.label}</Text>
          </Pressable>
        ))}
      </View>

      <SectionHeader>Popular Venues</SectionHeader>
      <View style={styles.venueRow}>
        {popularVenues.map(venue => (
          <Pressable
            key={venue.id}
            onPress={() =>
              navigation.navigate('VenuesTab', {
                screen: 'VenueDetail',
                params: {venueId: venue.id},
              })
            }
            style={styles.miniVenue}>
            <Image source={venue.image} style={styles.miniVenueImage} />
            <Text style={styles.miniVenueTitle} numberOfLines={2}>
              {venue.name}
            </Text>
          </Pressable>
        ))}
      </View>

      <SectionHeader>Personal Recommendations</SectionHeader>
      <View style={styles.recommendation}>
        <Text style={styles.recommendationIcon}>✨</Text>
        <View style={styles.recommendationText}>
          <Text style={styles.cardTitle}>Sunset dining is trending</Text>
          <Text style={styles.bodyText}>
            Reserve Sky Lounge before 7 PM for the best terrace seating.
          </Text>
        </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  reservation: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    padding: 16,
    rowGap: 18,
  },
  reservationCell: {
    width: '50%',
  },
  meta: {
    color: colors.dim,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  value: {
    marginTop: 7,
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  switchRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    paddingHorizontal: 16,
  },
  switchText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  featureCard: {
    marginTop: 16,
    overflow: 'hidden',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
  },
  featureImage: {
    width: '100%',
    height: 136,
  },
  featureBody: {
    padding: 14,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
  },
  goldText: {
    marginTop: 6,
    color: colors.gold,
    fontSize: 13,
    fontWeight: '800',
  },
  bodyText: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  specialCard: {
    minHeight: 84,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    padding: 12,
    gap: 12,
  },
  specialImage: {
    width: 58,
    height: 58,
    borderRadius: radius.sm,
  },
  specialText: {
    flex: 1,
  },
  orderButton: {
    minHeight: 38,
    minWidth: 64,
    paddingHorizontal: 12,
  },
  controls: {
    flexDirection: 'row',
    gap: 10,
  },
  controlsCompact: {
    flexDirection: 'column',
  },
  controlCard: {
    flex: 1,
    minHeight: 92,
    justifyContent: 'space-between',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    padding: 14,
  },
  controlIcon: {
    fontSize: 22,
  },
  controlLabel: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '800',
  },
  venueRow: {
    flexDirection: 'row',
    gap: 10,
  },
  miniVenue: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
  },
  miniVenueImage: {
    width: '100%',
    height: 74,
  },
  miniVenueTitle: {
    minHeight: 42,
    color: colors.text,
    fontSize: 12,
    fontWeight: '800',
    padding: 10,
  },
  recommendation: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    padding: 16,
    gap: 12,
  },
  recommendationIcon: {
    fontSize: 28,
  },
  recommendationText: {
    flex: 1,
  },
});
