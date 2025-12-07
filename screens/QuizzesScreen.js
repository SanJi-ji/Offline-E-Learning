import React from "react";
import { View, Text, StyleSheet, FlatList, Button } from "react-native";

const quizzes = [
  { id:'1', title:"Math Quiz 1", subject:"Math 101", date:"Sept 11" },
  { id:'2', title:"Physics Quiz 1", subject:"Physics 102", date:"Sept 13" },
  { id:'3', title:"English Quiz 1", subject:"English 103", date:"Sept 16" },
];

export default function QuizzesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📝 Quizzes</Text>
      <FlatList
        data={quizzes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>Subject: {item.subject}</Text>
            <Text>Date: {item.date}</Text>
            <Button title="Take Quiz" onPress={() => alert(`Taking ${item.title}`)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#f0f8ff"},
  header:{fontSize:24,fontWeight:"bold",marginBottom:15},
  card:{backgroundColor:"#fff",padding:15,borderRadius:10,marginBottom:10,shadowColor:"#000",shadowOpacity:0.1,shadowRadius:4},
  title:{fontSize:16,fontWeight:"600",marginBottom:5},
});
