import React from "react";
import { View, Text, StyleSheet, FlatList, Button } from "react-native";

const submissions = [
  { id: '1', student: "John Doe", assignment: "Homework 1", status: "Submitted" },
  { id: '2', student: "Jane Smith", assignment: "Homework 1", status: "Pending" },
  { id: '3', student: "Alice Lee", assignment: "Homework 1", status: "Submitted" },
];

export default function StudentSubmissionScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>⬆ Student Submissions</Text>
      <FlatList
        data={submissions}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.student}>{item.student}</Text>
            <Text>Assignment: {item.assignment}</Text>
            <Text>Status: {item.status}</Text>
            <Button title="Grade" onPress={() => alert(`Grading ${item.student}`)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#f7f9fc"},
  header:{fontSize:24,fontWeight:"bold",marginBottom:15},
  card:{backgroundColor:"#fff",padding:15,borderRadius:10,marginBottom:10,shadowColor:"#000",shadowOpacity:0.1,shadowRadius:4},
  student:{fontSize:16,fontWeight:"600",marginBottom:5},
});
