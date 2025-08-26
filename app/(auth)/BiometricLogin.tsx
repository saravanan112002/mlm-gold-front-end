import React, { useEffect, useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Alert, 
  ActivityIndicator 
} from "react-native";
import * as LocalAuthentication from "expo-local-authentication";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useAuth } from "@/contexts/AuthContext"; // ✅ hook from your project

export default function BiometricLogin() {
  const { login } = useAuth(); // <-- assumes you have a login function
  const [loading, setLoading] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);

  useEffect(() => {
    checkHardware();
  }, []);

  const checkHardware = async () => {
    const compatible = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    setBiometricAvailable(compatible && enrolled);
  };

  const handleBiometricAuth = async () => {
    try {
      setLoading(true);
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Login with Biometrics",
        fallbackLabel: "Enter Passcode",
      });

      if (result.success) {
        // ✅ Call your actual login method here
        await login({ email: "biometric@user.com", password: "dummy" });
        Alert.alert("Success", "Logged in with biometrics!");
      } else {
        Alert.alert("Failed", "Biometric authentication failed.");
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (!biometricAvailable) {
    return (
      <View style={styles.container}>
        <Text style={styles.infoText}>
          Biometrics not available or not set up on this device.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back 👋</Text>
      <Text style={styles.subtitle}>Use your fingerprint or face to login</Text>

      <TouchableOpacity 
        style={styles.button} 
        onPress={handleBiometricAuth} 
        disabled={loading}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={["#4A90E2", "#7B68EE"]}
          style={styles.gradient}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Ionicons name="finger-print" size={40} color="#fff" />
          )}
        </LinearGradient>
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
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 40,
  },
  button: {
    borderRadius: 60,
    overflow: "hidden",
  },
  gradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  infoText: {
    fontSize: 16,
    color: "#888",
    textAlign: "center",
  },
});
