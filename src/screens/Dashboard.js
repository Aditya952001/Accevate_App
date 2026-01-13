import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Alert, TouchableOpacity } from "react-native";
import { GET_API } from "../api/apiService";
import { clearAll, getToken } from "../storage/storage";

export default function Dashboard({ navigation }) {
    const [dynamicColor, setDynamicColor] = useState("#145CFF");
  const [dashData, setDashData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const token = await getToken();
      if (!token) throw new Error("Token missing, login again");

      // ✅ Direct call to common GET function
      const res = await GET_API("/flutter-api/dashboard.php", token);

      // ✅ Example expected: { dynamicColor: "#FF0000" }
      const apiColor = res?.dynamicColor || res?.color?.dynamic_color || "#145CFF";
      setDynamicColor(apiColor);
      setDashData(res);
    } catch (err) {
      Alert.alert("Dashboard Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const logout = async () => {
    await clearAll();
    navigation.replace("Login");
  };
  return (
    <View style={styles.container}>
      <View style={[styles.header, { backgroundColor: dynamicColor }]}>
        <Text style={styles.headerText}>Dashboard</Text>

        <TouchableOpacity onPress={logout}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Dynamic Color:</Text>
        <Text style={[styles.colorText, { color: dynamicColor }]}>{dynamicColor}</Text>

        <TouchableOpacity style={[styles.refreshBtn, { borderColor: dynamicColor }]} onPress={fetchDashboard}>
          <Text style={[styles.refreshText, { color: dynamicColor }]}>
            {loading ? "Loading..." : "Refresh Dashboard API"}
          </Text>
        </TouchableOpacity>

        {dashData ? (
          <Text style={styles.jsonText}>{JSON.stringify(dashData, null, 2)}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F9FF" },
  header: {
    paddingTop: 55,
    paddingBottom: 18,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerText: { fontSize: 20, color: "#fff", fontWeight: "700" },
  logout: { color: "#fff", fontWeight: "600" },

  card: {
    margin: 20,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#EEE",
  },
  title: { fontSize: 16, fontWeight: "700", marginBottom: 6 },
  colorText: { fontSize: 18, fontWeight: "800" },

  refreshBtn: {
    marginTop: 16,
    height: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    justifyContent: "center",
    alignItems: "center",
  },
  refreshText: { fontSize: 15, fontWeight: "700" },

  jsonText: { marginTop: 18, fontSize: 12, color: "#333" },
});
