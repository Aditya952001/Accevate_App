import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import Button from '../components/Button';
import { POST_API } from '../api/apiService';
import { getToken, getUserId, saveUserId } from '../storage/storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Login({ navigation }) {
  const [userid, setUserid] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const token = await getToken();
      const userId = await getUserId();

      console.log('token, userId -----', token, userId);
    })();
  }, []);

  const onLogin = async () => {
    if (!userid || !password) {
      Alert.alert('Validation', 'Please enter userid and password');
      return;
    }

    try {
      setLoading(true);

      const payload = { userid: userid, password: password };

      const res = await POST_API('/flutter-api/login.php', payload);

      if (!res?.userid) throw new Error(res?.msg);

      await saveUserId(String(res.userid));
      navigation.replace('OtpValidate');
    } catch (err) {
      Alert.alert('Login Failed', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        automaticallyAdjustKeyboardInsets={true}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Image
          source={require('../assets/Logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.sub}>Login to continue</Text>

        <TextInput
          placeholder="User Name"
          style={styles.input}
          value={userid}
          onChangeText={setUserid}
          placeholderTextColor="#667085"
        />

        <TextInput
          placeholder="Password"
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          placeholderTextColor="#667085"
        />

        <Button title="Login" onPress={onLogin} loading={loading} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingBottom: 20,
  },
  logo: {
    width: '100%',
    height: 140,
    marginVertical: '20%',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111',
  },
  sub: {
    fontSize: 14,
    color: '#555',
    marginTop: 6,
    marginBottom: 18,
  },
  input: {
    height: 52,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E2E2E2',
    marginTop: 12,
    color:"black"
  },
});
