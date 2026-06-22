import React from 'react';
import {StyleSheet} from 'react-native';
import MapView, {Marker} from 'react-native-maps';
import type {Venue} from '../types';

export function VenueMap({venue}: {venue: Venue}) {
  return (
    <MapView
      style={styles.map}
      scrollEnabled={false}
      zoomEnabled={false}
      rotateEnabled={false}
      pitchEnabled={false}
      initialRegion={{
        latitude: venue.coordinate.latitude,
        longitude: venue.coordinate.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}>
      <Marker coordinate={venue.coordinate} title={venue.name} />
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    height: 150,
    borderRadius: 12,
    overflow: 'hidden',
  },
});
