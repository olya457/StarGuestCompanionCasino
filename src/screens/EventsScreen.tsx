import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppScreen} from '../components/AppScreen';
import {BackLink} from '../components/Buttons';
import {PageTitle, SectionHeader} from '../components/SectionHeader';
import {events, getEventById, getVenueById} from '../data/resortData';
import type {EventsStackParamList, VenuesStackParamList} from '../navigation/types';
import {colors, radius, spacing} from '../theme';

type EventsProps = NativeStackScreenProps<EventsStackParamList, 'EventsHome'>;
type EventInEventsProps = NativeStackScreenProps<
  EventsStackParamList,
  'EventDetail'
>;
type EventInVenuesProps = NativeStackScreenProps<
  VenuesStackParamList,
  'EventDetail'
>;

export function EventsScreen({navigation}: EventsProps) {
  const {width} = useWindowDimensions();
  const columns = width < 380 ? 1 : 2;
  const gap = 10;
  const cardWidth =
    (width - spacing.screenX * 2 - gap * (columns - 1)) / columns;

  return (
    <AppScreen>
      <PageTitle>Events</PageTitle>
      <View style={styles.grid}>
        {events.map(event => (
          <Pressable
            key={event.id}
            onPress={() =>
              navigation.navigate('EventDetail', {eventId: event.id})
            }
            style={[styles.card, {width: cardWidth}]}>
            <Image source={event.image} style={styles.cardImage} />
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle} numberOfLines={2}>
                {event.title}
              </Text>
              <Text style={styles.goldText} numberOfLines={2}>
                {event.dateTime} · {event.location}
              </Text>
              <Text style={styles.bodyText} numberOfLines={2}>
                {event.shortDescription}
              </Text>
            </View>
          </Pressable>
        ))}
      </View>
    </AppScreen>
  );
}

export function EventDetailInEventsScreen({
  navigation,
  route,
}: EventInEventsProps) {
  return (
    <EventDetailBase
      eventId={route.params.eventId}
      onBack={navigation.goBack}
      onVenuePress={venueId => navigation.navigate('VenueDetail', {venueId})}
    />
  );
}

export function EventDetailInVenuesScreen({
  navigation,
  route,
}: EventInVenuesProps) {
  return (
    <EventDetailBase
      eventId={route.params.eventId}
      onBack={navigation.goBack}
      onVenuePress={venueId => navigation.navigate('VenueDetail', {venueId})}
    />
  );
}

function EventDetailBase({
  eventId,
  onBack,
  onVenuePress,
}: {
  eventId: string;
  onBack: () => void;
  onVenuePress: (venueId: string) => void;
}) {
  const event = getEventById(eventId);
  const venue = getVenueById(event.venueId);

  return (
    <AppScreen>
      <BackLink onPress={onBack} />
      <Image source={event.image} style={styles.heroImage} />
      <Text style={styles.detailTitle}>{event.title}</Text>
      <Text style={styles.detailDate}>{event.dateTime}</Text>
      <Text style={styles.location}>📍 {event.location}</Text>
      <Text style={styles.paragraph}>{event.description[0]}</Text>
      <Text style={styles.paragraph}>{event.description[1]}</Text>

      <SectionHeader>This Event's Venue</SectionHeader>
      <Pressable
        onPress={() => onVenuePress(venue.id)}
        style={styles.venueCard}>
        <Image source={venue.image} style={styles.venueImage} />
        <View style={styles.venueText}>
          <Text style={styles.cardTitle}>{venue.name}</Text>
          <Text style={styles.bodyText}>{venue.hours}</Text>
          <Text style={styles.dimText}>{venue.phone}</Text>
        </View>
      </Pressable>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  card: {
    overflow: 'hidden',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
  },
  cardImage: {
    width: '100%',
    height: 112,
  },
  cardBody: {
    padding: 12,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
  },
  goldText: {
    marginTop: 7,
    color: colors.gold,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '800',
  },
  bodyText: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  heroImage: {
    width: '100%',
    height: 206,
    borderRadius: radius.md,
  },
  detailTitle: {
    marginTop: 20,
    color: colors.text,
    fontSize: 23,
    fontWeight: '900',
  },
  detailDate: {
    marginTop: 14,
    color: colors.gold,
    fontSize: 14,
    fontWeight: '800',
  },
  location: {
    marginTop: 10,
    color: colors.muted,
    fontSize: 14,
    fontWeight: '700',
  },
  paragraph: {
    marginTop: 22,
    color: colors.muted,
    fontSize: 14,
    lineHeight: 24,
  },
  venueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    padding: 12,
    gap: 12,
  },
  venueImage: {
    width: 58,
    height: 58,
    borderRadius: radius.sm,
  },
  venueText: {
    flex: 1,
  },
  dimText: {
    marginTop: 4,
    color: colors.dim,
    fontSize: 12,
  },
});
