'use client';
import React from 'react';
import { Button, Text, View, Card } from '@gostevoy-dom-luxe/ui';
import { clamp } from '@gostevoy-dom-luxe/shared';

export default function Page() {
  const value = clamp(10, 0, 5);
  return (
    <View style={{ padding: 24 }}>
      <Card>
        <Text>Welcome to gostevoy-dom-luxe</Text>
        <Text>clamp(10,0,5) = {value}</Text>
        <Button onPress={() => alert('Hello from UI package!')}>Click me</Button>
      </Card>
    </View>
  );
}


