import React from 'react';
import { Dimensions, Image, StyleSheet, Text, View, ScrollView } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.outerContainer} contentContainerStyle={styles.scrollContent}>
      
      {/* --- POLISHED CIRCLE IMAGE BLOCK --- */}
      <View style={styles.circleWrapper}>
        <Image 
          source={require('../../assets/images/background.png')} 
          style={styles.profileImage}
        />
        {/* Sleek Border Overlay */}
        <View style={styles.borderOverlay} />
      </View>

      {/* FOOTER SECTION: Solid Polished Style */}
      <View style={styles.footerBox}>
        <Text style={styles.mainTitle}>GROUP 5</Text>
        <Text style={styles.subTitle}>CA3 MOBILE APP</Text>
        <View style={styles.divider} />
        <Text style={styles.footerNote}>NICOLE ESEKODY & GROUP</Text>
      </View>

    </ScrollView>
  );
}

const { width } = Dimensions.get('window');
const circleSize = width * 0.85;

const styles = StyleSheet.create({
  outerContainer: { 
    flex: 1, 
    backgroundColor: '#000000' 
  },
  scrollContent: { 
    paddingBottom: 40, 
    alignItems: 'center' 
  },
  
  // --- POLISHED CIRCLE ---
  circleWrapper: {
    width: circleSize,
    height: circleSize,
    borderRadius: circleSize / 2,
    marginTop: 60,
    marginBottom: 40,
    borderWidth: 4,
    borderColor: '#FF0000', // Crisp Red Border
    overflow: 'hidden',
    backgroundColor: '#121212', // Midnight Grey backing
  },
  profileImage: { 
    width: '100%', 
    height: '100%' 
  },
  borderOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: circleSize / 2,
  },
  
  // --- POLISHED FOOTER BOX ---
  footerBox: {
    padding: 30,
    width: '90%',
    borderRadius: 20,
    alignItems: 'center',
    backgroundColor: '#121212', // Midnight Grey
    borderLeftWidth: 6,
    borderLeftColor: '#FF0000', // Polished Red Accent
    borderWidth: 1,
    borderColor: '#1F1F1F',
  },
  mainTitle: { 
    fontSize: 32, 
    fontWeight: '900', 
    color: '#FFFFFF', 
    letterSpacing: 8 
  },
  subTitle: { 
    fontSize: 10, 
    color: '#FF0000', 
    letterSpacing: 4, 
    marginTop: 5 
  },
  divider: {
    width: 40,
    height: 1,
    backgroundColor: '#333',
    marginVertical: 15,
  },
  footerNote: {
    color: '#A0A0A0',
    fontSize: 10,
    letterSpacing: 2,
    textTransform: 'uppercase'
  }
});