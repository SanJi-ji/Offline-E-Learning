import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

const grades = [
  { id:'1', subject:"Math 101", grade:"A" },
  { id:'2', subject:"Physics 102", grade:"B+" },
  { id:'3', subject:"English 103", grade:"A-" },
];

export default function GradesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📊 Grades</Text>
      <FlatList
        data={grades}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.subject}>{item.subject}</Text>
            <Text>Grade: {item.grade}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#f7f7f7"},
  header:{fontSize:24,fontWeight:"bold",marginBottom:15},
  card:{backgroundColor:"#fff",padding:15,borderRadius:10,marginBottom:10,shadowColor:"#000",shadowOpacity:0.1,shadowRadius:4},
  subject:{fontSize:16,fontWeight:"600",marginBottom:5},
});
