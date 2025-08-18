import React, { useEffect, useRef } from "react";
import { View, Image, Animated, Easing } from "react-native";

export default function QRScannerMock() {
  const scanAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(scanAnim, {
          toValue: 0,
          duration: 2000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const translateY = scanAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 200], // matches image height
  });

  return (
    <View style={{ width: 250, height: 250, alignSelf: "center" }}>
      <Image
        source={require("../assets/qr-code.jpg")}
        style={{ width: "100%", height: "100%", marginTop:"1", borderRadius: 16 }}
      />
      <Animated.View
        style={{
          position: "absolute",
          width: "100%",
          height: 6,
          backgroundColor: "lime",
          opacity: 0.8,
          transform: [{ translateY }],
        }}
      />
    </View>
  );
}
