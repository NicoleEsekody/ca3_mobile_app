import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabLayout() {
  return (
    <Tabs 
      screenOptions={{ 
        // Aesthetic Theme Settings
        tabBarActiveTintColor: '#FF0000',      // Red
        tabBarInactiveTintColor: '#FFFFFF',    // White
        tabBarStyle: { 
          backgroundColor: '#000000',          // Black background
          borderTopWidth: 0,                   // Clean look
        },
        headerStyle: { 
          backgroundColor: '#000000',          // Black headers
        },
        headerTintColor: '#FFFFFF',            // White header text
        headerTitleStyle: { fontWeight: 'bold' }
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Welcome', 
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} /> 
        }} 
      />
      <Tabs.Screen 
        name="profile" 
        options={{ 
          title: 'Profile', 
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} /> 
        }} 
      />
      <Tabs.Screen 
        name="data" // Ensure this matches your file name (formerly 'data')
        options={{ 
          title: 'data', 
          tabBarIcon: ({ color }) => <Ionicons name="cloud-download" size={24} color={color} /> 
        }} 
      />
      <Tabs.Screen 
        name="list" // Ensure this matches your file name (formerly 'list')
        options={{ 
          title: 'List', 
          tabBarIcon: ({ color }) => <Ionicons name="list" size={24} color={color} /> 
        }} 
      />
      <Tabs.Screen 
        name="map" 
        options={{ 
          title: 'Map', 
          tabBarIcon: ({ color }) => <Ionicons name="map" size={24} color={color} /> 
        }} 
      />
    </Tabs>
  );
}