import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("กรุณากรอก Username และ Password");
      return;
    }

    // 🔹 ตรวจสอบ username/password แบบ mock (ต้องตรงตัวพิมพ์ใหญ่/เล็ก)
    if (username === "Admin" && password === "1234") {
      try {
        await AsyncStorage.setItem("username", username);
        Alert.alert("Login Success", `Welcome, ${username}!`);
        navigation.navigate("NetworkScreen");
      } catch (error) {
        Alert.alert("Error", "ไม่สามารถบันทึกข้อมูลได้");
        console.log(error);
      }
    } else {
      Alert.alert("Login Failed", "Username หรือ Password ไม่ถูกต้อง ❌");
    }
  };

  const handleLineLogin = () => {
    navigation.navigate("NetworkScreen");
  };

  const handleGoogleLogin = () => {
    navigation.navigate("NetworkScreen");
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 30,
        backgroundColor: "#fff",
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          color: "#1877F2",
          marginBottom: 40,
        }}
      >
        Login
      </Text>

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={{
          width: "100%",
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 25,
          paddingHorizontal: 20,
          paddingVertical: 12,
          marginBottom: 15,
        }}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          width: "100%",
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 25,
          paddingHorizontal: 20,
          paddingVertical: 12,
          marginBottom: 20,
        }}
      />

      {/* Login Button */}
      <TouchableOpacity
        onPress={handleLogin}
        style={{
          backgroundColor: "#1877F2",
          width: "100%",
          paddingVertical: 15,
          borderRadius: 25,
          marginBottom: 15,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>
          Login
        </Text>
      </TouchableOpacity>

      {/* LINE Login */}
      <TouchableOpacity
        onPress={handleLineLogin}
        style={{
          backgroundColor: "#00C300",
          width: "100%",
          paddingVertical: 15,
          borderRadius: 25,
          marginBottom: 15,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>
          Login with LINE
        </Text>
      </TouchableOpacity>

      {/* Google Login */}
      <TouchableOpacity
        onPress={handleGoogleLogin}
        style={{
          backgroundColor: "#DB4437",
          width: "100%",
          paddingVertical: 15,
          borderRadius: 25,
          marginBottom: 20,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>
          Login with Google
        </Text>
      </TouchableOpacity>

      {/* Back Button */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{
          backgroundColor: "#ff4d4d",
          width: "100%",
          paddingVertical: 15,
          borderRadius: 25,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>
          ← Back
        </Text>
      </TouchableOpacity>
    </View>
  );
}
