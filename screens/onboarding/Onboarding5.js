import React, { useRef } from "react";
import { SafeAreaView, StyleSheet, Image } from "react-native";
import OnboardingSlide from "../../components/OnboardingSlide";
import ProgressBar from "../../components/ProgressBar";
import ConfettiCannon from "react-native-confetti-cannon";

export default function Onboarding5({ navigation }) {
  const confettiRef = useRef(null);

  const handleDone = () => {
    confettiRef.current.start();
    setTimeout(() => navigation.navigate("Home"), 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require("../../assets/app-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <ProgressBar step={5} totalSteps={5} />

      <OnboardingSlide
        imageSource={require("../../assets/end-ride.jpg")}
        title="End Your Ride"
        imageStyle={{ width: 430, height: 460, borderRadius: 30 }} 
        description="Park responsibly in a designated spot and lock the bike in the app to finish your trip."
        buttonLabel="Done" 
        onNext={handleDone} 
      />

      <ConfettiCannon
        ref={confettiRef}
        count={120}
        origin={{ x: -10, y: 0 }}
        autoStart={false}
        fadeOut={true}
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
