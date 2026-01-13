import React, { useRef } from "react";
import { View, TextInput, StyleSheet } from "react-native";

export default function OtpInput({ otp, setOtp }) {
  const inputs = useRef([]);

  const handleChange = (text, index) => {
    let newOtp = otp.split("");
    newOtp[index] = text;
    setOtp(newOtp.join(""));

    if (text && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (key, index) => {
    if (key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.row}>
      {Array.from({ length: 6 }).map((_, i) => (
        <TextInput
          key={i}
          ref={(ref) => (inputs.current[i] = ref)}
          value={otp[i] || ""}
          onChangeText={(text) => handleChange(text.replace(/[^0-9]/g, ""), i)}
          onKeyPress={({ nativeEvent }) => handleBackspace(nativeEvent.key, i)}
          style={styles.box}
          maxLength={1}
          keyboardType="numeric"
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },
  box: {
    width: 48,
    height: 52,
    borderWidth: 1,
    borderColor: "#D7D7D7",
    borderRadius: 12,
    textAlign: "center",
    fontSize: 18,
    backgroundColor: "#fff",
  },
});
