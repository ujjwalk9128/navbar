import { Stack } from 'expo-router';
import React from 'react';
 
export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // hide headers if you want
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="explore" />
      {/* Add other screens here as needed */}
    </Stack>
  );
}