import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, Text, View, Card, UIProvider } from '@gostevoy-dom-luxe/ui';
import { clamp } from '@gostevoy-dom-luxe/shared';

export default function App() {
  const value = clamp(10, 0, 5);
  return (
    <UIProvider>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Card>
          <Text>Welcome to gostevoy-dom-luxe (Expo)</Text>
          <Text>clamp(10,0,5) = {value}</Text>
          <Button onPress={() => console.log('Hello from UI package!')}>Tap me</Button>
        </Card>
        <StatusBar style="auto" />
      </View>
    </UIProvider>
  );
}


