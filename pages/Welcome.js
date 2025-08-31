import React, { useState } from "react";
import { View, Text, Button } from "react-native";

export default function WelcomeScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      emoji: ["🚆", "🚌", "📷", "✈️", "🎟️"],
      text: "ยินดีต้อนรับสู่ Facebook แอพเล่นโซเชียลที่ดีที่สุดอันดับที่ 1",
    },
    {
      emoji: ["📱", "💬", "🎵", "📺", "🛒"],
      text: "Explore social, posts, friends, reels and shopping with ease",
    },
    {
      emoji: ["🏖️", "🍔", "🎮", "🎬", "🛍️"],
      text: "Enjoy your favorite activities with friends online",
    },
  ];

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // ถ้าอยู่หน้าสุด → ไปหน้า Login
      navigation.navigate("Login");
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      {/* Title */}
      <Text style={{ fontSize: 28, fontWeight: "bold", color: "blue" }}>
        Facebook
      </Text>

      {/* Emoji Section */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          marginTop: 20,
        }}
      >
        {slides[currentIndex].emoji.map((e, idx) => (
          <Text key={idx} style={{ fontSize: 40, marginLeft: idx === 0 ? 0 : 15 }}>
            {e}
          </Text>
        ))}
      </View>

      {/* Description */}
      <View style={{ marginTop: 40, alignItems: "center", paddingHorizontal: 30 }}>
        <Text style={{ fontSize: 16, textAlign: "center" }}>
          {slides[currentIndex].text}
        </Text>
      </View>

      {/* Pagination Dots */}
      <View style={{ flexDirection: "row", marginTop: 30 }}>
        {slides.map((_, idx) => (
          <View
            key={idx}
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: currentIndex === idx ? "blue" : "lightgray",
              marginHorizontal: 3,
            }}
          />
        ))}
      </View>

      {/* Buttons */}
      <View style={{ marginTop: 30, flexDirection: "row", justifyContent: "space-between", width: "60%" }}>
        <Button title="← Back" color="red" onPress={handleBack} disabled={currentIndex === 0} />
        <Button
          title={currentIndex === slides.length - 1 ? "เริ่มใช้งาน →" : "Next →"}
          onPress={handleNext}
        />
      </View>
    </View>
  );
}
