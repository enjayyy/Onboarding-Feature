import React, { useEffect } from "react";
import { SafeAreaView, Image, StyleSheet } from "react-native";
import OnboardingSlide from "../../components/OnboardingSlide";
import ProgressBar from "../../components/ProgressBar";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

export default function Onboarding4({ navigation }) {
  const float = useSharedValue(0);

  useEffect(() => {
    float.value = withRepeat(
      withTiming(-10, { duration: 2000 }),
      true 
    );
  }, []);

  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: float.value }],
  }));

  return (
    <SafeAreaView style={styles.container}>
      {/* App Logo */}
      <Image
        source={require("../../assets/app-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Progress Bar */}
      <ProgressBar step={4} totalSteps={5} />

      {/* Main Slide with animated image */}
      <OnboardingSlide
        imageSource={require("../../assets/ride.jpg")}
        title="Ride Safely"
        description="Hop on and enjoy your trip. Don’t forget to wear a helmet and follow traffic rules."
        imageStyle={{ width: 310, height: 280, borderRadius: 30 }}
        ImageWrapper={(props) => (
          <Animated.View style={floatStyle}>{props.children}</Animated.View>
        )}
        onNext={() => navigation.navigate("Onboarding5")}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  logo: {
    width: 100,
    height: 40,
    alignSelf: "center",
    marginTop: 8,
  },
});
