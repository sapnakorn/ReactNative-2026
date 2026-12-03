import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default function Heartbeat() {
    const [count, setCount] = useState(0);

    const onPressHeart = () => {
        setCount(count + 1);
    };

    return (
        <View>
            <View
                style={{
                    flexDirection: "row",
                    padding: 20,
                    justifyContent: "space-around",
                    alignItems: "center",
                }}
            >
                <TouchableOpacity onPress={onPressHeart}>
                    <FontAwesome name="heartbeat" size={100} color="orange" />
                </TouchableOpacity>
                <Text style={{ fontSize: 40 }}>{count}</Text>
            </View>
        </View>
    );
}