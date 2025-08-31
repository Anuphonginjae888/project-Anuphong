import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function LaunchScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <Text style={styles.logo}>facebook</Text>

      {/* Next Button */}
      <TouchableOpacity onPress={() => navigation.navigate("Welcome")}>
        <LinearGradient colors={["#0000ff", "#00aaff"]} style={styles.nextButton}>
          <Text style={styles.nextText}>Next →</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0066ff",
    marginBottom: 50, // เว้นระยะด้านล่าง
  },
  nextButton: {
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 3,
  },
  nextText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
