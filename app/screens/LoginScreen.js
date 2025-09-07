// app/screens/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { useThemeColor } from '../../hooks/useThemeColor';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const buttonColor = useThemeColor({}, 'primary');

  const handleLogin = () => {
    Alert.alert('Login Info', `Email: ${email}\nPassword: ${password}`, [
      { text: 'OK', onPress: () => navigation.replace('Posts') },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.title, { color: textColor }]}>Login</Text>
      <TextInput
        placeholder="Email"
        placeholderTextColor={textColor}
        value={email}
        onChangeText={setEmail}
        style={[styles.input, { color: textColor, borderColor: textColor }]}
      />
      <TextInput
        placeholder="Password"
        placeholderTextColor={textColor}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={[styles.input, { color: textColor, borderColor: textColor }]}
      />
      <Button title="Login" color={buttonColor} onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 15 },
});
