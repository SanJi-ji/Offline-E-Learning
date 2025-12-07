import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";

import StudentDashboard from "./StudentDashboard";
import EnrolledClassesScreen from "./EnrolledClassesScreen";
import AssignmentsScreen from "./AssignmentsScreen";
import QuizzesScreen from "./QuizzesScreen";
import GradesScreen from "./GradesScreen";
import StudentScheduleScreen from "./StudentScheduleScreen";

const Drawer = createDrawerNavigator();

export default function StudentDrawer() {
  return (
    <Drawer.Navigator initialRouteName="StudentDashboard">
      <Drawer.Screen name="StudentDashboard" component={StudentDashboard} />
      <Drawer.Screen name="EnrolledClasses" component={EnrolledClassesScreen} />
      <Drawer.Screen name="Assignments" component={AssignmentsScreen} />
      <Drawer.Screen name="Quizzes" component={QuizzesScreen} />
      <Drawer.Screen name="Grades" component={GradesScreen} />
      <Drawer.Screen name="Schedule" component={StudentScheduleScreen} />
    </Drawer.Navigator>
  );
}
