import React from "react";
import { View, Text, StyleSheet, FlatList, Button } from "react-native";

const assignments = [
  { id: '1', title: "Homework 1", subject: "Math 101", due: "Sept 10" },
  { id: '2', title: "Lab Report", subject: "Physics 102", due: "Sept 12" },
  { id: '3', title: "Essay", subject: "English 103", due: "Sept 15" },
];

export default function AssignmentsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📖 Assignments</Text>
      <FlatList
        data={assignments}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>Subject: {item.subject}</Text>
            <Text>Due: {item.due}</Text>
            <Button title="Submit" onPress={() => alert(`Submitting ${item.title}`)} />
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
  title:{fontSize:16,fontWeight:"600",marginBottom:5},
});
