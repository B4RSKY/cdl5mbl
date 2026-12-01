/*
==================================================
TABLE OF CONTENTS
1.1 IMPORTS SECTION
1.2 EXPORT DEFAULT FUNCTION
  2.1 STATE SECTION
  2.2 FUNCTION SECTION
  2.3 CONDITIONAL RENDERING
  2.4 MAIN RENDERING
1.3 STYLESHEET SECTION
==================================================
*/

// 1.1 IMPORTS SECTION
import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// 1.2 EXPORT DEFAULT FUNCTION
export default function CameraScreen() {
  // 2.1 STATE SECTION
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();

  // 2.2 FUNCTION SECTION
  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  // 2.3 CONDITIONAL RENDERING
  if (!permission) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.message}>Memeriksa permission kamera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.message}>Aplikasi membutuhkan akses kamera</Text>
        <Pressable style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.buttonText}>Izinkan Kamera</Text>
        </Pressable>
      </View>
    );
  }

  // 2.4 MAIN RENDERING
  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} />

      <View style={styles.buttonContainer}>
        <Pressable style={styles.flipButton} onPress={toggleCameraFacing}>
          <Text style={styles.buttonText}>Ganti Kamera</Text>
        </Pressable>
      </View>
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#F8FAFC",
  },
  message: {
    fontSize: 16,
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 16,
  },
  permissionButton: {
    backgroundColor: "#1E1E1E",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
  },
  flipButton: {
    backgroundColor: "rgba(30, 30, 30, 0.85)",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
