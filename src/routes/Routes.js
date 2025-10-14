import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen/LoginScreen";
import Dashboard from "../screens/Dashboard/Dashboard";

const AuthStack = createNativeStackNavigator();
const DashboardStack = createNativeStackNavigator();

const AuthStackScreen = () => {
  return (
    <AuthStack.Navigator
      screenOptions={{
        gestureEnabled: false,
        headerShown: false,
      }}
    >
      <AuthStack.Screen
        name="LoginScreen"
        component={LoginScreen}
      ></AuthStack.Screen>
      <AuthStack.Screen
        name="Dashboard"
        component={Dashboard}
      ></AuthStack.Screen>
    </AuthStack.Navigator>
  );
};

const DashboardStackScreen = () => {
  return (
    <DashboardStack.Navigator
      screenOptions={{
        gestureEnabled: false,
        headerShown: false,
      }}
    >
      <DashboardStack.Screen
        name="Dashboard"
        component={Dashboard}
      ></DashboardStack.Screen>
    </DashboardStack.Navigator>
  );
};

const Routes = () => {
  let isUserSignedIn = false;
  return (
    <NavigationContainer>
      {isUserSignedIn ? <DashboardStackScreen /> : <AuthStackScreen />}
    </NavigationContainer>
  );
};
export default Routes;
