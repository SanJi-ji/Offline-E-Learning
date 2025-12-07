import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function ScanScreen({ route, navigation }) {
  const role = route.params?.role ?? "Student"; // fallback

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📷 Camera Scanner</Text>
      <Text style={{ marginBottom: 20 }}>Simulated scan for {role}</Text>

      <Button
        title="Continue to Form"
        onPress={() => navigation.navigate("Form", { role })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
});
