import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { GET_API } from '../api/apiService';
import { clearAll, getToken } from '../storage/storage';

export default function Dashboard({ navigation, setToken }) {
  const [dynamicColor, setDynamicColor] = useState('#145CFF');
  const [loading, setLoading] = useState(false);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const token = await getToken();
      if (!token) throw new Error('Token missing, login again');

      const res = await GET_API('/flutter-api/dashboard.php', token);
      if (res.status === false) {
        logout();
        throw new Error(res.msg);
      }
      const apiColor =
        res?.dashboard?.color?.dynamic_color ||
        res?.dashboard?.color?.dynamic_color ||
        '#145CFF';
      setDynamicColor(apiColor);
    } catch (err) {
      logout();
      Alert.alert('Dashboard Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const logout = async () => {
    await clearAll();
    setToken(null);
  };
  return (
    <View style={styles.container}>
      <View style={[styles.header, { backgroundColor: dynamicColor }]}>
        <Text style={styles.headerText}>Dashboard</Text>

        <TouchableOpacity onPress={logout}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 30 }}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={fetchDashboard} />
        }
      >
        <View style={styles.card}>
          <Text style={styles.title}>Dynamic Color:</Text>
          <Text style={[styles.colorText, { color: dynamicColor }]}>
            {dynamicColor}
          </Text>

          <TouchableOpacity
            style={[styles.refreshBtn, { borderColor: dynamicColor }]}
            onPress={fetchDashboard}
          >
            <Text style={[styles.refreshText, { color: dynamicColor }]}>
              {loading ? 'Loading...' : 'Refresh Dashboard API'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FF',
  },
  header: {
    paddingTop: 55,
    paddingBottom: 18,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '700',
  },
  logout: {
    color: '#fff',
    fontWeight: '600',
  },

  card: {
    margin: 20,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#EEE',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  colorText: {
    fontSize: 18,
    fontWeight: '800',
  },

  refreshBtn: {
    marginTop: 16,
    height: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  refreshText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
