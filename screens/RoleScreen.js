import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function RoleScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>I AM A . . .</Text>

      <View style={styles.rolesContainer}>
        {/* Teacher */}
        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => navigation.navigate("Form", { role: "teacher" })}
        >
          <Image
            source={require("../assets/teacher.jpg")} // put teacher.jpg inside assets
            style={styles.roleImage}
          />
          <Text style={styles.roleText}>Teacher</Text>
        </TouchableOpacity>

        {/* Student */}
        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => navigation.navigate("Form", { role: "student" })}
        >
          <Image
            source={require("../assets/student.jpg")} // put student.jpg inside assets
            style={styles.roleImage}
          />
          <Text style={styles.roleText}>Student</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 30 },
  rolesContainer: { flexDirection: "row", justifyContent: "space-around", width: "100%" },
  roleCard: { alignItems: "center", marginHorizontal: 20 },
  roleImage: { width: 120, height: 120, borderRadius: 60, marginBottom: 10 },
  roleText: { fontSize: 18, fontWeight: "600" },
});
