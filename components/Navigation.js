import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../pages/HomeScreen";
import WelcomeScreen from "../pages/Welcome";
import LoginScreen from "../pages/LoginScreen";
import NetworkScreen from "../pages/NetworkScreen";

const Stack = createStackNavigator();

export default function Navigation() {
  return (
    <Stack.Navigator
      initialRouteName="Home" // เปลี่ยนจาก "Welcome" เป็น "Home"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="NetworkScreen" component={NetworkScreen} />
    </Stack.Navigator>
  );
}
