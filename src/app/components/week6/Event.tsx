import React, { useEffect, useState } from "react";
import { FlatList, Image, Text, View } from "react-native";

export default function Event(props: any) {
  const [onlineEvents, setOnlineEvents] = useState<any[]>([]);

  const loadOnlineEvents = async () => {
    try {
      let response = await fetch(
        "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/events.json"
      );
      let data = await response.json();
      console.log("Load Events :", data);
      setOnlineEvents(data);
    } catch (error) {
      console.log("ERROR :", error);
    }
  };

  useEffect(() => {
    loadOnlineEvents();
  }, []);

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20 }}>Up Coming Events</Text>
      <Text style={{ color: "grey" }}>What's the Worst That Could Happend</Text>
      <FlatList
        horizontal={true}
        style={{ marginTop: 10 }}
        data={onlineEvents}
        renderItem={({ item, index }: any) => {
          console.log(item, index, item.uri);
          return (
            <View style={{ marginRight: 10 }}>
              <Image
                style={{
                  width: 280,
                  height: 150,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                }}
                source={{ uri: item.uri }}
              />
              <View
                style={{
                  flexDirection: "row",
                  width: 280,
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                  borderWidth: 1,
                  borderColor: "lightgrey",
                  backgroundColor: "white",
                }}
              >
                {/* ฝั่งซ้าย: เดือน และ วันที่ */}
                <View style={{ padding: 10 }}>
                  <Text
                    style={{
                      fontSize: 18,
                      color: "red",
                      textAlign: "center",
                    }}
                  >
                    {item.month}
                  </Text>
                  <Text
                    style={{
                      fontSize: 16,
                      color: "grey",
                      textAlign: "center",
                    }}
                  >
                    {item.date}
                  </Text>
                </View>

                {/* ฝั่งขวา: ชื่องาน วันเวลา สถานที่ */}
                <View style={{ flex: 1, padding: 10 }}>
                  <Text style={{ fontSize: 18, color: "black" }}>
                    {item.title}
                  </Text>
                  <Text style={{ color: "grey" }}>{item.datetime}</Text>
                  <Text style={{ color: "grey" }}>{item.place}</Text>
                </View>
              </View>
            </View>
          );
        }}
        keyExtractor={(item: any) => item.id}
      />
    </View>
  );
}