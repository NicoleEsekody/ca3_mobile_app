import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DataScreen() {
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch('https://fake-json-api.mock.beeceptor.com/users')
      .then(res => res.json())
      .then(data => {
        setCount(data.length);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#FF0000" />
      ) : (
        /* The Midnight Polished Rectangle */
        <View style={styles.statusRectangle}>
          <Ionicons name="people-outline" size={32} color="#FF0000" />
          
          <Text style={styles.mainTitle}>REMOTE SYNC</Text>
          <Text style={styles.subTitle}>DATA RETRIEVED SUCCESSFULLY</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.countLabel}>PEOPLE RECORDED</Text>
          <Text style={styles.countNumber}>{count}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#000000', 
    justifyContent: 'center', 
    padding: 20 
  },
  statusRectangle: {
    backgroundColor: '#121212', // Midnight Grey backing
    padding: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1F1F1F',    // Subtle edge
    borderLeftWidth: 8,        // Polished Red Accent
    borderLeftColor: '#FF0000',
    alignItems: 'center',
    width: '100%',
  },
  mainTitle: { 
    color: '#FFF', 
    fontSize: 24, 
    fontWeight: '900', 
    letterSpacing: 4,
    marginTop: 20 
  },
  subTitle: { 
    color: '#FF0000', 
    fontSize: 10, 
    letterSpacing: 3,
    marginTop: 5,
    textTransform: 'uppercase'
  },
  divider: { 
    height: 1, 
    width: '60%', 
    backgroundColor: '#333', 
    marginVertical: 25 
  },
  countLabel: { 
    color: '#A0A0A0', // Muted Grey
    fontSize: 10, 
    letterSpacing: 2,
    textTransform: 'uppercase'
  },
  countNumber: { 
    color: '#FFF', 
    fontSize: 64, 
    fontWeight: '800', 
    marginTop: 10 
  }
});