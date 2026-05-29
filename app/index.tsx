import { router } from "expo-router";
import { Button, Image, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Image
        source={require("../assets/images/logo_orizon.png")}
        style={{
          width: 200,
          height: 80,
          alignSelf: "center",
          marginBottom: 20,
        }}
        resizeMode="contain"
      />

      <Text style={{ textAlign: "center", marginBottom: 20 }}>
        Sistema ORIZON Mobile
      </Text>

      <Button
        title="Checklist Início"
        onPress={() => router.push("/checklist-inicio")}
      />
    </View>
  );
}
