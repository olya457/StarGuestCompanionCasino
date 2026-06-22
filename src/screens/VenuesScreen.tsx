import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppScreen} from '../components/AppScreen';
import {BackLink} from '../components/Buttons';
import {PageTitle, SectionHeader} from '../components/SectionHeader';
import {VenueMap} from '../components/VenueMap';
import {getEventById, getVenueById, getVenueEvents, venues} from '../data/resortData';
import type {EventsStackParamList, VenuesStackParamList} from '../navigation/types';
import {colors, radius, spacing} from '../theme';

type VenuesProps = NativeStackScreenProps<VenuesStackParamList, 'VenuesHome'>;
type VenueInVenuesProps = NativeStackScreenProps<
  VenuesStackParamList,
  'VenueDetail'
>;
type VenueInEventsProps = NativeStackScreenProps<
  EventsStackParamList,
  'VenueDetail'
>;

export function VenuesScreen({navigation}: VenuesProps) {
  const {width} = useWindowDimensions();
  const columns = width < 380 ? 1 : 2;
  const gap = 10;
  const cardWidth =
    (width - spacing.screenX * 2 - gap * (columns - 1)) / columns;

  return (
    <AppScreen>
      <PageTitle>Venues</PageTitle>
      <View style={styles.grid}>
        {venues.map(venue => (
          <Pressable
            key={venue.id}
            onPress={() =>
              navigation.navigate('VenueDetail', {venueId: venue.id})
            }
            style={[styles.card, {width: cardWidth}]}>
            <Image source={venue.image} style={styles.cardImage} />
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle} numberOfLines={2}>
                {venue.name}
              </Text>
              <Text style={styles.bodyText}>{venue.hours}</Text>
              <Text style={styles.dimText}>{venue.phone}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </AppScreen>
  );
}

export function VenueDetailInVenuesScreen({
  navigation,
  route,
}: VenueInVenuesProps) {
  return (
    <VenueDetailBase
      venueId={route.params.venueId}
      onBack={navigation.goBack}
      onEventPress={eventId => navigation.navigate('EventDetail', {eventId})}
    />
  );
}

export function VenueDetailInEventsScreen({
  navigation,
  route,
}: VenueInEventsProps) {
  return (
    <VenueDetailBase
      venueId={route.params.venueId}
      onBack={navigation.goBack}
      onEventPress={eventId => navigation.navigate('EventDetail', {eventId})}
    />
  );
}

function VenueDetailBase({
  venueId,
  onBack,
  onEventPress,
}: {
  venueId: string;
  onBack: () => void;
  onEventPress: (eventId: string) => void;
}) {
  const venue = getVenueById(venueId);
  const venueEvents = getVenueEvents(venue.events);

  return (
    <AppScreen>
      <BackLink onPress={onBack} />
      <Image source={venue.image} style={styles.heroImage} />
      <Text style={styles.detailTitle}>{venue.name}</Text>
      <Text style={styles.goldText}>{venue.hours}</Text>
      <Text style={styles.phone}>{venue.phone}</Text>
      <Text style={styles.paragraph}>{venue.description[0]}</Text>
      <Text style={styles.paragraph}>{venue.description[1]}</Text>

      <SectionHeader>Photo Gallery</SectionHeader>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.gallery}>
        {venue.gallery.map((image, index) => (
          <Image key={index} source={image} style={styles.galleryImage} />
        ))}
      </ScrollView>

      <SectionHeader>Location</SectionHeader>
      <VenueMap venue={venue} />

      <SectionHeader>Upcoming Events Here</SectionHeader>
      <View style={styles.eventList}>
        {venueEvents.map(event => (
          <Pressable
            key={event.id}
            onPress={() => onEventPress(event.id)}
            style={styles.eventRow}>
            <Image source={event.image} style={styles.eventImage} />
            <View style={styles.eventText}>
              <Text style={styles.cardTitle}>{event.title}</Text>
              <Text style={styles.goldText}>{getEventById(event.id).dateTime}</Text>
              <Text style={styles.bodyText}>{event.shortDescription}</Text>
            </View>
          </Pressable>
        ))}
      </View>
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
    height: 100,
  },
  cardBody: {
    minHeight: 96,
    padding: 12,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '800',
  },
  bodyText: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  dimText: {
    marginTop: 6,
    color: colors.dim,
    fontSize: 12,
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
  goldText: {
    marginTop: 8,
    color: colors.gold,
    fontSize: 13,
    fontWeight: '800',
  },
  phone: {
    marginTop: 10,
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  paragraph: {
    marginTop: 22,
    color: colors.muted,
    fontSize: 14,
    lineHeight: 24,
  },
  gallery: {
    gap: 10,
    paddingRight: 18,
  },
  galleryImage: {
    width: 118,
    height: 118,
    borderRadius: radius.md,
  },
  eventList: {
    gap: 10,
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    padding: 12,
    gap: 12,
  },
  eventImage: {
    width: 74,
    height: 74,
    borderRadius: radius.sm,
  },
  eventText: {
    flex: 1,
  },
});
