import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, Image, ScrollView } from 'react-native';
import Button from '../components/Button';
import OtpInput from '../components/OtpInput';
import { POST_API } from '../api/apiService';
import { getUserId, saveToken } from '../storage/storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OtpValidate({ navigation, setToken }) {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const onVerify = async () => {
    if (otp.length !== 6) {
      Alert.alert('Validation', 'Please enter 6 digit OTP');
      return;
    }

    try {
      setLoading(true);

      const userId = await getUserId();
      if (!userId) throw new Error('UserId missing, login again');

      const payload = { userid: userId, otp };

      const res = await POST_API('/flutter-api/verify_otp.php', payload);
      console.log('res ---', res);

      if (!res?.token) throw new Error(res?.msg);

      await saveToken(res.token);
      setToken(res.token);
      navigation.replace('Dashboard');
    } catch (err) {
      Alert.alert('OTP Failed', err.message);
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
        <Text style={styles.title}>OTP Verification</Text>
        <Text style={styles.sub}>Enter the 6-digit OTP sent to you</Text>
        <View style={styles.OtpContainer}>
          <OtpInput otp={otp} setOtp={setOtp} />
        </View>
        <Button title="Verify OTP" onPress={onVerify} loading={loading} />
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
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
  },
  sub: {
    fontSize: 14,
    marginTop: 6,
    color: '#555',
  },
  OtpContainer: {
    marginVertical: '10%',
  },
});
