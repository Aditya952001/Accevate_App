import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/Login';
import OtpValidate from '../screens/OtpValidate';
import Dashboard from '../screens/Dashboard';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createNativeStackNavigator();

export default function AppNavigator({ token, setToken }) {

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
      {token ? (
        <Stack.Screen name="Dashboard">
          {(props) => <Dashboard {...props} setToken={setToken} />}
        </Stack.Screen>
      ) : (
        <>
          <Stack.Screen name="Login">
            {(props) => <Login {...props} setToken={setToken} />}
          </Stack.Screen>

          <Stack.Screen name="OtpValidate">
            {(props) => <OtpValidate {...props} setToken={setToken} />}
          </Stack.Screen>
        </>
      )}
    </Stack.Navigator>
    </NavigationContainer>
  );
}
