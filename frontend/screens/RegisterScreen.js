import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';
import axios from 'axios';

const API_URL = 'http://localhost:5000';

export default function RegisterScreen({ onRegisterSuccess, onGoLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'All fields required');
      return;
    }

    try {
      setLoading(true);

      await axios.post(`${API_URL}/api/auth/register`, {
        name,
        email,
        password
      });
      const loginRes = await axios.post(`${API_URL}/api/auth/login`, {
      email,
      password
    });
      const userId = loginRes.data.user.id; 


      Alert.alert('Success', 'Account created');
      onRegisterSuccess(userId); // go Home
    } catch (err) {
      Alert.alert(
        'Registration Failed',
        err.response?.data?.message || 'Something went wrong'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.btn} onPress={handleRegister}>
        <Text style={styles.btnText}>
          {loading ? 'Registering...' : 'Register'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onGoLogin}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#0f4c3a',
    justifyContent: 'center',
    padding: 24
  },
  title: {
    fontSize: 32,
    color: 'white',
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: 'bold'
  },
  input: {
    backgroundColor: '#f5f5f5',
    padding: 14,
    borderRadius: 10,
    marginBottom: 14
  },
  btn: {
    backgroundColor: '#1b7f5c',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },
  btnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  link: {
    color: '#a8e6cf',
    textAlign: 'center',
    marginTop: 20
  }
});
