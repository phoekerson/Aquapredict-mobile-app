import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import React from 'react';
import { View, Text } from 'react-native';

import { isDemoMode } from '@/lib/api';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const [demo, setDemo] = React.useState(false);
  React.useEffect(() => {
    const id = setInterval(() => setDemo(isDemoMode()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack screenOptions={{ headerStyle: { backgroundColor: 'white' }, contentStyle: { backgroundColor: 'white' } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      {demo ? (
        <View style={{ position: 'absolute', top: 40, alignSelf: 'center', backgroundColor: 'hsl(142 30% 94%)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 }}>
          <Text style={{ color: 'hsl(142 72% 7%)', fontWeight: '600' }}>Mode démo</Text>
        </View>
      ) : null}
      <StatusBar style="dark" />
    </ThemeProvider>
  );
}
