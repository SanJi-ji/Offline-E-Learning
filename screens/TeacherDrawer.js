import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";

// New screens we created
import TeacherDashboard from "./TeacherDashboard";
import ClassOverviewScreen from "./ClassOverviewScreen";
import StudentSubmissionScreen from "./StudentSubmissionScreen";
import GradeBookScreen from "./GradeBookScreen";
import AnnouncementsScreen from "./AnnouncementsScreen";
import TeacherScheduleScreen from "./TeacherScheduleScreen";

const Drawer = createDrawerNavigator();

export default function TeacherDrawer() {
  return (
    <Drawer.Navigator initialRouteName="TeacherDashboard">
      <Drawer.Screen name="TeacherDashboard" component={TeacherDashboard} />
      <Drawer.Screen name="Class Overview" component={ClassOverviewScreen} />
      <Drawer.Screen name="Student Submissions" component={StudentSubmissionScreen} />
      <Drawer.Screen name="Grade Book" component={GradeBookScreen} />
      <Drawer.Screen name="Announcements" component={AnnouncementsScreen} />
      <Drawer.Screen name="Schedule" component={TeacherScheduleScreen} />
    </Drawer.Navigator>
  );
}
