import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';

export default function ProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);
  
  // 1. Initialized with unique data for each of the 10 containers
  const [profileItems, setProfileItems] = useState(
    Array.from({ length: 10 }, (_, i) => ({
      id: i,
      name: `User ${i + 1}`,
      matric: `PAU/ISM/21/00${i}`,
      course: 'ISM 210',
      uni: 'Pan-Atlantic University',
      role: 'Student'
    }))
  );

  const updateField = (index, field, value) => {
    const updatedItems = [...profileItems];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    setProfileItems(updatedItems);
  };

  return (
    <ScrollView style={styles.outerContainer} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>PROFILE</Text>
        <TouchableOpacity style={styles.editButton} onPress={() => setIsEditing(!isEditing)}>
          <Text style={styles.editButtonText}>{isEditing ? 'SAVE' : 'EDIT'}</Text>
        </TouchableOpacity>
      </View>

      {profileItems.map((item, index) => (
        <View key={item.id} style={styles.glassContainer}>
          
          
          {/* Each row is independently editable based on the specific index */}
          {['name', 'matric', 'course', 'uni', 'role'].map((field) => (
            <View key={field} style={styles.row}>
              <Text style={styles.label}>{field.toUpperCase()}:</Text>
              {isEditing ? (
                <TextInput
                  style={styles.input}
                  value={item[field]}
                  onChangeText={(val) => updateField(index, field, val)}
                />
              ) : (
                <Text style={styles.value}>{item[field]}</Text>
              )}
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  outerContainer: { flex: 1, backgroundColor: '#000000' },
  scrollContent: { padding: 20, paddingTop: 60, paddingBottom: 40 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  header: { fontSize: 24, fontWeight: '900', color: '#FFFFFF', letterSpacing: 4 },
  editButton: { backgroundColor: '#FF0000', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  editButtonText: { color: '#FFF', fontWeight: 'bold' },
  glassContainer: { backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: 20, marginBottom: 15, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.1)' },
  containerTitle: { color: '#FF0000', fontSize: 8, fontWeight: '900', marginBottom: 10, letterSpacing: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8, alignItems: 'center' },
  label: { color: '#A0A0A0', fontSize: 9, fontWeight: 'bold', letterSpacing: 1, width: 60 },
  value: { color: '#FFFFFF', fontSize: 12, textAlign: 'right', flex: 1 },
  input: { color: '#FFF', backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 10, borderRadius: 5, fontSize: 12, flex: 1, textAlign: 'right' }
});