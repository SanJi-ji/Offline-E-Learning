import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

const schedule = [
  { id:'1', day:"Monday", class:"Math 101", time:"8:00 AM - 9:30 AM" },
  { id:'2', day:"Tuesday", class:"Physics 102", time:"9:45 AM - 11:15 AM" },
  { id:'3', day:"Wednesday", class:"English 103", time:"10:00 AM - 11:30 AM" },
];

export default function ScheduleScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📅 Schedule</Text>
      <FlatList
        data={schedule}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.day}>{item.day}</Text>
            <Text>Class: {item.class}</Text>
            <Text>Time: {item.time}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#eef6ff"},
  header:{fontSize:24,fontWeight:"bold",marginBottom:15},
  card:{backgroundColor:"#fff",padding:15,borderRadius:10,marginBottom:10,shadowColor:"#000",shadowOpacity:0.1,shadowRadius:4},
  day:{fontSize:16,fontWeight:"600",marginBottom:5},
});
