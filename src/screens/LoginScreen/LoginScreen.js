import { StatusBar } from "expo-status-bar";
import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";
import LoginStyles from "./LoginStyles";
import {
  USER_STORAGE_DATA,
  userSecureStorage,
} from "../../Constants/Constants";
import Toast from "react-native-toast-message";
import * as LocalAuthentication from "expo-local-authentication";
import { useFocusEffect } from "@react-navigation/native";

const LoginScreen = (props) => {
  const [userName, setUserName] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [enableBiometricBtn, setEnableBiometricBtn] = useState(false);

  useEffect(() => {
    checkBiometric();

    return () => {};
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      checkBiometric();

      return () => {
      };
    }, [])
  );

  const checkBiometric = async () => {
    const isBiometricEnabled = userSecureStorage.getString(
      USER_STORAGE_DATA.USER_BIOMETRIC
    );
    console.log("JSON RESPONSE: " + JSON.stringify(isBiometricEnabled));

    if (isBiometricEnabled === "true") {
      setEnableBiometricBtn(true);
      
    } else {
      setEnableBiometricBtn(false);
    }
  };

  const authenticateCredentials = () => {
    if (userName === "test" && userPassword === "1234") {
      userSecureStorage.set(USER_STORAGE_DATA.USER_NAME, userName);
      userSecureStorage.set(USER_STORAGE_DATA.USER_PASSWORD, userPassword);
      gotoDashboard();
    } else if (userName === "" || userPassword === "") {
      //TODO: Show message -> Username or password cannot be blank!
      Toast.show({
        type: "error",
        text1: "Username or password cannot be blank!",
        position: "top",
      });
    } else {
      //TODO: Incorrect username or password
      Toast.show({
        type: "error",
        text1: "Incorrect username or password",
        position: "top",
      });
    }
  };

  const gotoDashboard = () => {
    setUserName("")
    setUserPassword("")
    props.navigation.navigate("Dashboard");
  };

  const startBiometricAuthentication = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    if (!hasHardware) {
      console.log("Biometric hardware not available");
      return;
    }
    const enrolledBiometrics = await LocalAuthentication.isEnrolledAsync();
    if (!enrolledBiometrics) {
      console.log("No Biometrics enrolled");
      return;
    }
    const biometricAuth = await LocalAuthentication.authenticateAsync({
      promptMessage: "Login with Biometrics",
      fallbackLabel: "Enter Password",
      disableDeviceFallback: false,
    });
    console.log(biometricAuth);
    if (biometricAuth.success) {
      console.log("Authentication successful");
      gotoDashboard();
    } else {
      console.log("Authentication failed");
      Toast.show({
        type: "error",
        text1: "Biometric Authentication Failed",
        position: "top",
      });
    }
  };

  return (
    <View style={LoginStyles.container}>
      
      <TextInput
        value={userName}
        onChangeText={(text) => setUserName(text)}
        style={LoginStyles.txtInput}
        placeholder="Username"
      />
      <TextInput
        value={userPassword}
        onChangeText={(text) => setUserPassword(text)}
        style={LoginStyles.txtInput}
        placeholder="Password"
        secureTextEntry
      />
      <TouchableOpacity
        style={LoginStyles.loginBtn}
        onPress={authenticateCredentials}
      >
        <Text style={LoginStyles.loginTxt}>LOGIN</Text>
      </TouchableOpacity>
      {enableBiometricBtn && (
        <TouchableOpacity
          style={LoginStyles.loginBtn}
          onPress={startBiometricAuthentication}
        >
          <Text style={LoginStyles.loginTxt}>LOGIN WITH BIOMETRIC</Text>
        </TouchableOpacity>
      )}

      <Toast />
    </View>
  );
};

export default LoginScreen;
