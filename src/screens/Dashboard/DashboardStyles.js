import { StyleSheet } from "react-native";

const DashboardStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  txtInput: {
    width: "70%",
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  biometricBtn: {
    width: "70%",
    backgroundColor: "#27A3F5",
    padding: 10,
    marginTop: 10,
  },
  logoutBtn: {
    width: "70%",
    backgroundColor: "#F54227",
    padding: 10,
    marginTop: 10,
  },
  dashboardTxt: {
    textAlign: "center",
    color: "white",
    fontWeight: "bold",
  },
});

export default DashboardStyles;
