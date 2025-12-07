import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function FormScreen({ route, navigation }) {
  const { role } = route.params || {}; // role = "student" or "teacher"

  // form fields
  const [name, setName] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [yearLevel, setYearLevel] = useState("");
  const [department, setDepartment] = useState("");
  const [subjects, setSubjects] = useState("");

  const handleSubmit = () => {
    if (role === "student") {
      navigation.navigate("StudentDrawer", {
        screen: "StudentDashboard",
        params: { name, idNumber, email, course, yearLevel },
      });
    } else if (role === "teacher") {
      navigation.navigate("TeacherDrawer", {
        screen: "TeacherDashboard",
        params: { name, idNumber, email, department, subjects },
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{role === "student" ? "Student Form" : "Teacher Form"}</Text>

      <TextInput style={styles.input} placeholder="Full Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="ID Number" value={idNumber} onChangeText={setIdNumber} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />

      {role === "student" ? (
        <>
          <TextInput style={styles.input} placeholder="Course" value={course} onChangeText={setCourse} />
          <TextInput style={styles.input} placeholder="Year Level" value={yearLevel} onChangeText={setYearLevel} />
        </>
      ) : (
        <>
          <TextInput style={styles.input} placeholder="Department" value={department} onChangeText={setDepartment} />
          <TextInput style={styles.input} placeholder="Subjects" value={subjects} onChangeText={setSubjects} />
        </>
      )}

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 50 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 8,
    borderRadius: 5,
  },
});
