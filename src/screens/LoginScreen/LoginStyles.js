import { StyleSheet } from "react-native";

const LoginStyles = StyleSheet.create({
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
  loginBtn: {
    width: "70%",
    backgroundColor: "#27A3F5",
    padding: 10,
    marginTop: 10,
  },
  loginTxt: {
    textAlign: "center",
    color: "white",
    fontWeight: "bold",
  },
});

export default LoginStyles;
