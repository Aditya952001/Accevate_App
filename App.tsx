import React, { useState, useEffect } from "react";
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import AppNavigator from "./src/navigation/AppNavigator";
import { getToken } from "./src/storage/storage";


function App() {
  const isDarkMode = useColorScheme() === 'dark';
const [token, setToken] = useState(null);

  useEffect(() => {
    (async () => {
      const t = await getToken();
      setToken(t);
    })();
  }, []);
  return (
    <SafeAreaProvider style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
    <AppNavigator token={token} setToken={setToken} />
    </SafeAreaProvider>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
