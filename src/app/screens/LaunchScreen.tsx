import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import appLogo from "../utils/Constants/appLogo";

const LAUNCH_DELAY_MS = 1800;

const LaunchScreen: React.FC<any> = ({ navigation }) => {
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.92)).current;
  const navigatedRef = useRef(false);

  const proceedNext = () => {
    if (navigatedRef.current) return;
    navigatedRef.current = true;
    navigation.replace("Home");
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 550,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 7,
        tension: 45,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(proceedNext, LAUNCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <Pressable style={styles.container} onPress={proceedNext}>
        <Animated.View
          style={[
            styles.logoWrapper,
            {
              opacity: opacityAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.logoCard}>
            <Image source={appLogo} style={styles.logo} resizeMode="contain" />
          </View>
          <Text style={styles.brandTitle}>Knowledge City</Text>
          <Text style={styles.tagline}>Learn · Build · Become a Mentor</Text>
        </Animated.View>

        <View style={styles.footer}>
          <ActivityIndicator size="small" color="#2563EB" />
        </View>
      </Pressable>
    </SafeAreaView>
  );
};

export default LaunchScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  logoWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },
  logoCard: {
    width: 140,
    height: 140,
    borderRadius: 34,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  logo: {
    width: 108,
    height: 108,
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: "900",
    color: "#0F172A",
    letterSpacing: -0.4,
  },
  tagline: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.6,
    color: "#2563EB",
  },
  footer: {
    position: "absolute",
    bottom: 56,
    alignItems: "center",
  },
});
