import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import ServerDrivenScreen from "./screens/ServerDrivenScreen";

export type RootStackParamList = {
  ServerDriven: { screen: string };
};

const Stack = createStackNavigator<RootStackParamList>();

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="ServerDriven"
          component={ServerDrivenScreen}
          initialParams={{ screen: "home" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
