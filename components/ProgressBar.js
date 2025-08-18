// components/ProgressBar.js
import React from "react";
import { View, Animated, StyleSheet } from "react-native";

const ProgressBar = ({ step, totalSteps }) => {
  const progress = (step / totalSteps) * 100;

  
  return (
    <View style={styles.container}>
      <Animated.View style={[styles.bar, { width: `${progress}%` }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 6,
    backgroundColor: "#E5E5E5", // light grey background
    borderRadius: 3,
    overflow: "hidden",
    marginHorizontal: 20,
    marginTop: 20,
  },
  bar: {
    height: "100%",
    backgroundColor: "#5fc3f1ff", // green progress
    borderRadius: 3,
  },
});

export default ProgressBar;
