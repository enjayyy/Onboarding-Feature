import React, { useEffect } from "react";
import { SafeAreaView,  Image,
 StyleSheet } from "react-native";
import OnboardingSlide from "../../components/OnboardingSlide";
import ProgressBar from "../../components/ProgressBar";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from "react-native-reanimated";


export default function Onboarding1({ navigation }) {
 const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withSequence(
        withTiming(-1, { duration: 100 }),
        withTiming(1, { duration: 100 }),
        withTiming(0, { duration: 100 })
      ),
      -1,
      true
    );
  }, []);

  const walletStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));
 
  return (
    <SafeAreaView style={styles.container}>
        <Image
          source={require("../../assets/app-logo.png")} // placeholder app logo
          style={styles.logo}
          resizeMode="contain"
        />
      <ProgressBar step={1} totalSteps={5} />
         <Animated.Image
          source={require("../../assets/wallet-icon.png")} // placeholder wallet icon
          style={[styles.walletIcon, walletStyle]}
          resizeMode="contain"
        />
   

      <OnboardingSlide
        imageSource={require("../../assets/credits.jpg")}
        title="Add Credits to Start"
        description="Top up your wallet with MoMo or card. You’ll need at least ₵5.00 to begin riding."
        onNext={() => navigation.navigate("Onboarding2")}
      />

      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  
  walletIcon: {
    width: 350,
    height: 100,
    alignSelf: "center",
     },

       logo: { width: 100,     alignSelf: "center",
height: 40 },

});
