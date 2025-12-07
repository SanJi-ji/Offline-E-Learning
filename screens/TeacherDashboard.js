import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function TeacherDashboard({ route }) {
  const navigation = useNavigation(); // ensures navigation works

  const {
    name = "N/A",
    idNumber = "N/A",
    email = "N/A",
    department = "N/A",
    subjects = "N/A",
  } = route.params || {};

  const handleLogout = () => {
    navigation.navigate("Login"); // simple logout
  };

  return (
    <View style={styles.container}>
      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Text style={styles.title}>👨‍🏫 Teacher Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Full Name:</Text>
        <Text style={styles.value}>{name}</Text>

        <Text style={styles.label}>ID Number:</Text>
        <Text style={styles.value}>{idNumber}</Text>

        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{email}</Text>

        <Text style={styles.label}>Department:</Text>
        <Text style={styles.value}>{department}</Text>

        <Text style={styles.label}>Subjects:</Text>
        <Text style={styles.value}>{subjects}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9f9f9" },

 logoutBtn: {
  position: "absolute",
  bottom: 100,
  right: 170,
  padding: 12,
  backgroundColor: "#ff4b4b",
  borderRadius: 8,
 alignItems: "center",

},
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    marginTop: 50,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  label: { fontSize: 16, fontWeight: "600", marginTop: 10 },
  value: { fontSize: 16, color: "#333", marginTop: 5 },
});
