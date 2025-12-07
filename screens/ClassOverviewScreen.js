import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

const classes = [
  { id: '1', name: "Math 101", students: 25 },
  { id: '2', name: "Physics 102", students: 30 },
  { id: '3', name: "English 103", students: 20 },
];

export default function ClassOverviewScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📊 Class Overview</Text>
      <FlatList
        data={classes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.className}>{item.name}</Text>
            <Text style={styles.students}>Students: {item.students}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:"#f0f4f8" },
  header: { fontSize:24, fontWeight:"bold", marginBottom:15 },
  card: { backgroundColor:"#fff", padding:15, borderRadius:10, marginBottom:10, shadowColor:"#000", shadowOpacity:0.1, shadowRadius:4 },
  className: { fontSize:18, fontWeight:"600" },
  students: { fontSize:14, color:"#555" },
});
