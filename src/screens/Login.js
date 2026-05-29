import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import api from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Login({ navigation }) {

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  async function logar() {
    try {

      const response = await api.post('/login-api', {
        email,
        senha
      });

      const token = response.data.token;

      await AsyncStorage.setItem('token', token);

      navigation.navigate('Home');

    } catch (error) {
      console.log(error.response?.data || error.message);
      Alert.alert('Erro', 'Login inválido');
    }
  }

  return (
    <View style={{ padding: 20 }}>
      <Text>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Text>Senha</Text>
      <TextInput
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button title="Entrar" onPress={logar} />
    </View>
  );
}