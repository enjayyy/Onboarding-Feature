import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function OnboardingSlide({
  imageSource,
  title,
  description,
  onNext,
  buttonLabel = "Next",
  imageStyle,
  customMedia, // ✅ new
}) {
  return (
    <View style={styles.container}>
      {/* Top Illustration/Image or custom component */}
      {customMedia ? (
        <View style={styles.mediaWrapper}>{customMedia}</View>
      ) : (
        <Image source={imageSource} style={[styles.image, imageStyle]} />
      )}

      {/* Title */}
      <Text style={styles.title}>{title}</Text>

      {/* Description */}
      <Text style={styles.description}>{description}</Text>

      {/* CTA Button */}
      <TouchableOpacity style={styles.button} onPress={onNext}>
        <Text style={styles.buttonText}>{buttonLabel}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  mediaWrapper: {
    marginBottom: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    resizeMode: "contain",
    width: 380,
    height: 280,
    marginBottom: 40,
    borderRadius:30 
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    color: "#555",
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  button: {
    backgroundColor: "#5fc3f1ff",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
