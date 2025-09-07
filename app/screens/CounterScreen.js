// app/screens/CounterScreen.js
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useThemeColor } from '../../hooks/useThemeColor';

export default function CounterScreen() {
  const [count, setCount] = useState(0);
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const buttonColor = useThemeColor({}, 'primary');

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={{ color: textColor, fontSize: 28, marginBottom: 20 }}>Counter: {count}</Text>
      <Button title="Increment (+)" color={buttonColor} onPress={() => setCount(count + 1)} />
      <Button title="Decrement (-)" color={buttonColor} onPress={() => setCount(count - 1)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 , gap: 10},
});
