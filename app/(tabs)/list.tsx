import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';

export default function UserListScreen() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fake-json-api.mock.beeceptor.com/users')
      .then((response) => response.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <View style={styles.container}>
      {/* Title Header to match the Polished look */}
      <Text style={styles.header}>REMOTE RECORDS</Text>
      
      {loading ? (
        <ActivityIndicator size="large" color="#FF0000" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listPadding}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.company}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#000000', // Deep black
    paddingTop: 60,
  },
  header: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFF',
    letterSpacing: 4,
    marginLeft: 20,
    marginBottom: 20,
  },
  listPadding: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  item: {
    backgroundColor: '#121212', // Midnight Grey
    padding: 20,
    marginBottom: 12,
    borderRadius: 12,
    borderLeftWidth: 6,         // Iconic Red Accent
    borderLeftColor: '#FF0000',
    borderWidth: 1,
    borderColor: '#1F1F1F',     // Subtle edge
  },
  company: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 1,
    marginBottom: 5,
  },
  email: {
    fontSize: 13,
    color: '#A0A0A0',          // Muted Grey for readability
    letterSpacing: 1,
  }
});