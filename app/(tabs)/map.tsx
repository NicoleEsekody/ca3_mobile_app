import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapScreen() {
  // 1. Add state to track the marker's position
  const [markerCoords, setMarkerCoords] = useState({
    latitude: 6.4854,
    longitude: 3.8645,
  });

  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={{
           latitude: 6.4716, // La Campagne Tropicana Resort
    longitude: 3.9669, 
    latitudeDelta: 0.01,
    longitudeDelta: 0.01
   }}
          // 2. Add the onPress event to update state
          onPress={(e) => setMarkerCoords(e.nativeEvent.coordinate)}
        >
          <Marker
            coordinate={markerCoords} // Use the state variable here
            title="you wanna be here but your're actaually not here 🥲"
            pinColor="red"
          />
        </MapView>
      </View>

      <View style={styles.overlayHeader}>
        <Text style={styles.headerTitle}>PARTIALLY ACCURATE MAP</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000', padding: 20 },
  mapContainer: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1F1F1F',
    overflow: 'hidden',
    marginTop: 80,
  },
  map: { width: '100%', height: '100%' },
  overlayHeader: {
    position: 'absolute',
    top: 60,
    left: 20,
    backgroundColor: '#121212',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 12,
    borderLeftWidth: 6,
    borderLeftColor: '#FF0000',
    borderWidth: 1,
    borderColor: '#1F1F1F',
  },
  headerTitle: { color: '#FFF', fontSize: 16, fontWeight: '900', letterSpacing: 3 },
});