import React from 'react';
import { SafeAreaView, ScrollView, View, Text } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
          <View key={n} style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 6 }}>
              Tabuada do {n}
            </Text>

            {Array.from({ length: 10 }, (_, j) => j + 1).map((m) => (
              <Text key={m} style={{ fontSize: 16 }}>
                {n} x {m} = {n * m}
              </Text>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
