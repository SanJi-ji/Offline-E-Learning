// screens/ManageClassesScreen.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ManageClassesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manage Classes Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 20, fontWeight: "bold" },
});
