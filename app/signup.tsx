import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import Icon from "react-native-vector-icons/FontAwesome"; 

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleSignup = () => {
    if (username && email && phone && password) {
      alert("Signup successful!");
      router.push("/login");
    } else {
      alert("Please fill all fields correctly!");
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>📝 Create Account</Text>
        <Text style={styles.subtitle}>
          Join us to manage your medicine reminders
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter Username"
          placeholderTextColor="#fff"
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter Email"
          placeholderTextColor="#fff"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter Phone Number"
          placeholderTextColor="#fff"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.inputWithIcon}
            placeholder="Enter Password"
            placeholderTextColor="#fff"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            style={styles.iconContainer}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Icon
              name={showPassword ? "eye" : "eye-slash"}
              size={20}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.btnText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.linkText}>
            Already have an account?{" "}
            <Text style={styles.linkHighlight}>Login</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#007AFF",
    padding: 25,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "#e0e0e0",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ffffff50",
    borderRadius: 12,
    padding: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    color: "#fff",
    marginBottom: 18,
    fontSize: 16,
  },
  inputWrapper: {
    width: "100%",
    position: "relative",
    marginBottom: 18,
  },
  inputWithIcon: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ffffff50",
    borderRadius: 12,
    padding: 12,
    paddingRight: 40, 
    backgroundColor: "rgba(255,255,255,0.2)",
    color: "#fff",
    fontSize: 16,
  },
  iconContainer: {
    position: "absolute",
    right: 12,
    top: "30%",
  },
  button: {
    width: "100%",
    backgroundColor: "#fff",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  btnText: {
    color: "#007AFF",
    fontWeight: "700",
    fontSize: 18,
  },
  linkText: {
    marginTop: 25,
    fontSize: 15,
    color: "#fff",
  },
  linkHighlight: {
    color: "#ffd700",
    fontWeight: "bold",
  },
});
