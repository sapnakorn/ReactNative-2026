import React from "react";
import FontAwesome, { FontAwesomeIconName } from "@react-native-vector-icons/fontawesome";
import { Text, TouchableOpacity, View } from "react-native";

interface MyIconProps {
  title: string;
  name: FontAwesomeIconName;
  size: number;
  color: string;
  onPress?: () => void;
}

export default function MyIcon(props: MyIconProps) {
  return (
    <View style={{ flex: 1, alignItems: "center" }}>
      <TouchableOpacity style={{ alignItems : "center" }} onPress={ props.onPress } >
        <FontAwesome name={props.name} size={props.size} color={props.color} />
        <Text>{props.title}</Text>
      </TouchableOpacity>
    </View>
  );
}

