import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
} from "react-native";
import { Renderer } from "../components/Renderer";
import { fetchScreenLayout, UIScreen } from "../utils/api";
import { StackScreenProps } from "@react-navigation/stack";
import { RootStackParamList } from "../App";

type Props = StackScreenProps<RootStackParamList, "ServerDriven">;

const ServerDrivenScreen: React.FC<Props> = ({ route, navigation }) => {
  const [layout, setLayout] = useState<UIScreen | null>(null);
  const [loading, setLoading] = useState(true);
  const screen = route?.params?.screen || "home";

  useEffect(() => {
    setLoading(true);
    fetchScreenLayout(screen)
      .then(setLayout)
      .finally(() => setLoading(false));
  }, [screen]);

  const handleAction = (action?: string, target?: string) => {
    if (action === "navigate" && target) {
      navigation.push("ServerDriven", { screen: target });
    }
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );

  if (!layout)
    return (
      <View style={styles.center}>
        <Text>Failed to load layout.</Text>
      </View>
    );

  return (
    <SafeAreaView style={styles.container}>
      {layout.title && (
        <Text style={styles.title}>{layout.title}</Text>
      )}
      <Renderer components={layout.components} onAction={handleAction} />
    </SafeAreaView>
  );
};

export default ServerDrivenScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
