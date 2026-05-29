import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Button, Image, ScrollView, Text, View } from "react-native";
import { checklistInicio } from "../data/checklist";

export default function ChecklistInicio() {
  const [respostas, setRespostas] = useState({});

  async function tirarFoto(id) {
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.5,
    });

    if (!result.canceled) {
      setRespostas({
        ...respostas,
        [id]: {
          ...respostas[id],
          foto: result.assets[0].uri,
        },
      });
    }
  }

  function responder(id, valor) {
    setRespostas({
      ...respostas,
      [id]: {
        ...respostas[id],
        status: valor,
      },
    });
  }

  async function salvarOffline() {
    await AsyncStorage.setItem("checklist_inicio", JSON.stringify(respostas));

    alert("Salvo offline!");
  }

  return (
    <ScrollView style={{ padding: 20 }}>
      {/* 🔥 LOGO ORIZON AQUI */}
      <Image
        source={require("../../assets/images/logo_orizon.png")}
        style={{
          width: 180,
          height: 60,
          alignSelf: "center",
          marginBottom: 20,
        }}
      />

      <Text style={{ fontSize: 20, textAlign: "center", marginBottom: 20 }}>
        CHECKLIST INÍCIO DE JORNADA
      </Text>

      {checklistInicio.map((item) => (
        <View key={item.id} style={{ marginBottom: 20 }}>
          <Text>{item.pergunta}</Text>

          <Button title="Conforme" onPress={() => responder(item.id, "ok")} />
          <Button
            title="Não Conforme"
            onPress={() => responder(item.id, "erro")}
          />

          {item.foto && (
            <>
              <Button title="Tirar Foto" onPress={() => tirarFoto(item.id)} />

              {respostas[item.id]?.foto && (
                <Image
                  source={{ uri: respostas[item.id].foto }}
                  style={{ width: 100, height: 100, marginTop: 10 }}
                />
              )}
            </>
          )}
        </View>
      ))}

      <Button title="Salvar Offline" onPress={salvarOffline} />
    </ScrollView>
  );
}
