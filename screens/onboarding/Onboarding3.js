import React from "react";
import { SafeAreaView, Image, StyleSheet } from "react-native";
import OnboardingSlide from "../../components/OnboardingSlide";
import ProgressBar from "../../components/ProgressBar";
import QRScannerMock from "../../components/QRScannerMock"; // ✅

export default function Onboarding3({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require("../../assets/app-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <ProgressBar step={3} totalSteps={5} />

     <Image
            source={require("../../assets/bike-scan.jpg")} // placeholder
            style={[styles.statusIcon]}
            resizeMode="contain"
          />
    
      <OnboardingSlide
        customMedia={<QRScannerMock />} // ✅ instead of imageSource
        title="Unlock with QR"
        description="Scan  the bike’s QR code to unlock it instantly. Feedback confirms when it’s ready to ride."
        onNext={() => navigation.navigate("Onboarding4")}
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
    width: 360,
    height: 120,
    alignSelf: "center",
    marginTop: 15,
    borderRadius: 30 
  },
});
