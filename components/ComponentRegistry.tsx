import React from "react";
import { Text, Button, Image, View } from "react-native";
import { UIComponent } from "../utils/api";

interface RegistryProps extends UIComponent {
  onPress?: () => void;
}

export const ComponentRegistry: Record<
  UIComponent["type"],
  React.FC<RegistryProps>
> = {
  text: ({ value }) => (
    <Text style={{ fontSize: 18, marginVertical: 6 }}>{value}</Text>
  ),

  image: ({ url }) => (
    <Image
      source={{ uri: url }}
      style={{
        width: "100%",
        height: 200,
        borderRadius: 12,
        marginVertical: 8,
      }}
      resizeMode="cover"
    />
  ),

  button: ({ label, onPress }) => (
    <View style={{ marginVertical: 6 }}>
      <Button title={label || "Button"} onPress={onPress} />
    </View>
  ),
};
