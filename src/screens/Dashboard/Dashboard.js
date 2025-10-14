import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import DashboardStyles from "./DashboardStyles";
import { USER_STORAGE_DATA, userSecureStorage } from "../../Constants/Constants";

const Dashboard = (props) => {
  const [isBiometricEnabled, setBiometricEnabled] = useState(false);

  useEffect(() => {
    
    saveBiometricData(isBiometricEnabled)

    return () => {
      
    }
  }, [isBiometricEnabled])

  const saveBiometricData = (isEnabled) => {
    userSecureStorage.set(USER_STORAGE_DATA.USER_BIOMETRIC, isEnabled ? "true" : "false");
  }

  const toggleBiometric = () => {
    setBiometricEnabled((prev) => !isBiometricEnabled);
  };

  const onLogoutPress = () => {
    //Removing user data from storage on logout
    userSecureStorage.delete(USER_STORAGE_DATA.USER_NAME);
    userSecureStorage.delete(USER_STORAGE_DATA.USER_PASSWORD);
    userSecureStorage.delete(USER_STORAGE_DATA.USER_BIOMETRIC);
    props.navigation.pop();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={DashboardStyles.biometricBtn}
        onPress={toggleBiometric}
      >
        <Text style={DashboardStyles.dashboardTxt}>
          {isBiometricEnabled ? "Disable Biometric" : "Enable Biometric"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={DashboardStyles.logoutBtn}
        onPress={onLogoutPress}
      >
        <Text style={DashboardStyles.dashboardTxt}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Dashboard;
