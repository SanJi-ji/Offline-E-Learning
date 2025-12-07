import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

const grades = [
  { id:'1', student:"John Doe", subject:"Math 101", grade:"A" },
  { id:'2', student:"Jane Smith", subject:"Physics 102", grade:"B+" },
  { id:'3', student:"Alice Lee", subject:"English 103", grade:"A-" },
];

export default function GradeBookScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📘 Grade Book</Text>
      <FlatList
        data={grades}
        keyExtractor={item=>item.id}
        renderItem={({item})=>(
          <View style={styles.card}>
            <Text style={styles.student}>{item.student}</Text>
            <Text>Subject: {item.subject}</Text>
            <Text>Grade: {item.grade}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles=StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#f9f9f9"},
  header:{fontSize:24,fontWeight:"bold",marginBottom:15},
  card:{backgroundColor:"#fff",padding:15,borderRadius:10,marginBottom:10,shadowColor:"#000",shadowOpacity:0.1,shadowRadius:4},
  student:{fontSize:16,fontWeight:"600",marginBottom:5},
});
