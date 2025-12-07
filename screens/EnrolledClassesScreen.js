import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

const classes = [
  { id: '1', name: "Math 101", teacher: "Mr. Smith" },
  { id: '2', name: "Physics 102", teacher: "Ms. Johnson" },
  { id: '3', name: "English 103", teacher: "Mrs. Lee" },
];

export default function EnrolledClassesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📚 Enrolled Classes</Text>
      <FlatList
        data={classes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.className}>{item.name}</Text>
            <Text>Teacher: {item.teacher}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:"#eef6ff" },
  header: { fontSize:24, fontWeight:"bold", marginBottom:15 },
  card: { backgroundColor:"#fff", padding:15, borderRadius:10, marginBottom:10, shadowColor:"#000", shadowOpacity:0.1, shadowRadius:4 },
  className: { fontSize:18, fontWeight:"600" },
});
