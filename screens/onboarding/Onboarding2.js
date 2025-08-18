import React, { useEffect } from "react";
import { SafeAreaView, Image, StyleSheet } from "react-native";
import OnboardingSlide from "../../components/OnboardingSlide";
import ProgressBar from "../../components/ProgressBar";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

export default function Onboarding2({ navigation }) {
 

  
  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require("../../assets/app-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <ProgressBar step={2} totalSteps={5} />

      <Animated.Image
        source={require("../../assets/bike-status.jpg")} // placeholder
        style={[styles.statusIcon]}
        resizeMode="contain"
      />

      <OnboardingSlide
        imageSource={require("../../assets/map.png")} // placeholder map
        title="Locate a Bike"
        imageStyle={{ width: 400, height: 280 }} // ✅ wider just for this slide

        description="Pick a free Aldin Cycle near you. Available bikes appear as pins on the map."
        onNext={() => navigation.navigate("Onboarding3")}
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

  statusIcon: {
    width: 310,
    height: 100,
    alignSelf: "center",
    marginVertical: 10,
  },
  
  
});
