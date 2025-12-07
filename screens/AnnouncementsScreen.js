import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

const announcements = [
  { id:'1', title:"Exam Schedule", content:"Math exam on 10th Sept" },
  { id:'2', title:"Project Submission", content:"Science project due 15th Sept" },
  { id:'3', title:"Holiday Notice", content:"School closed on 20th Sept" },
];

export default function AnnouncementsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📝 Announcements</Text>
      <FlatList
        data={announcements}
        keyExtractor={item=>item.id}
        renderItem={({item})=>(
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.content}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles=StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#f0f8ff"},
  header:{fontSize:24,fontWeight:"bold",marginBottom:15},
  card:{backgroundColor:"#fff",padding:15,borderRadius:10,marginBottom:10,shadowColor:"#000",shadowOpacity:0.1,shadowRadius:4},
  title:{fontSize:16,fontWeight:"600",marginBottom:5},
});
