import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import SplashScreen from "./screens/SplashScreen";

// Screens
import SignupScreen from "./screens/SignupScreen";
import LoginScreen from "./screens/LoginScreen";
import RoleScreen from "./screens/RoleScreen";
import ScanScreen from "./screens/ScanScreen";
import FormScreen from "./screens/FormScreen";

// Drawer navigators
import TeacherDrawer from "./screens/TeacherDrawer";
import StudentDrawer from "./screens/StudentDrawer";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        {/* Splash screen */}
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />

        {/* Auth screens */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Signup"
          component={SignupScreen}
          options={{ headerShown: false }}
        />

        {/* Role selection, scanning, form */}
        <Stack.Screen
          name="Role"
          component={RoleScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Scan"
          component={ScanScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Form"
          component={FormScreen}
          options={{ headerShown: false }}
        />

        {/* Final dashboards with drawer navigation */}
        <Stack.Screen
          name="StudentDrawer"
          component={StudentDrawer}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="TeacherDrawer"
          component={TeacherDrawer}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
