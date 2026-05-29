import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { Button, Image, ScrollView, Text, TextInput, View } from "react-native";

export default function ChecklistInicio() {
  const [responsavel, setResponsavel] = useState("");
  const [localizacao, setLocalizacao] = useState("");

  const perguntas = [
    { id: 1, texto: "Geladeira em boas condições?" },
    { id: 2, texto: "Para-brisa trincado?" },
    { id: 3, texto: "Sistema de freios OK?" },
    { id: 4, texto: "Iluminação funcionando?" },
  ];

  const [respostas, setRespostas] = useState({});
  const [fotos, setFotos] = useState({});

  async function tirarFoto(id) {
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.5,
    });

    if (!result.canceled) {
      setFotos({ ...fotos, [id]: result.assets[0].uri });
    }
  }

  function responder(id, valor) {
    setRespostas({ ...respostas, [id]: valor });
  }

  function salvarChecklist() {
    console.log("Respostas:", respostas);
    console.log("Fotos:", fotos);
    alert("Checklist salvo (teste)");
  }

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        CHECKLIST INÍCIO JORNADA
      </Text>

      <Text>Responsável</Text>
      <TextInput
        value={responsavel}
        onChangeText={setResponsavel}
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
      />

      <Text>Localização</Text>
      <TextInput
        value={localizacao}
        onChangeText={setLocalizacao}
        style={{ borderWidth: 1, marginBottom: 20, padding: 5 }}
      />

      {perguntas.map((p) => (
        <View
          key={p.id}
          style={{
            marginBottom: 20,
            padding: 10,
            borderWidth: 1,
            borderRadius: 5,
          }}
        >
          <Text style={{ fontWeight: "bold" }}>{p.texto}</Text>

          <View style={{ flexDirection: "row", marginTop: 10 }}>
            <View style={{ marginRight: 10 }}>
              <Button
                title="Conforme"
                color={respostas[p.id] === "ok" ? "green" : "gray"}
                onPress={() => responder(p.id, "ok")}
              />
            </View>

            <Button
              title="Não Conforme"
              color={respostas[p.id] === "nok" ? "red" : "gray"}
              onPress={() => responder(p.id, "nok")}
            />
          </View>

          <Text style={{ marginTop: 5 }}>
            Status:{" "}
            {respostas[p.id] === "ok"
              ? "✔ Conforme"
              : respostas[p.id] === "nok"
                ? "❌ Não Conforme"
                : "Não respondido"}
          </Text>

          <Button title="Tirar Foto" onPress={() => tirarFoto(p.id)} />

          {fotos[p.id] && (
            <Image
              source={{ uri: fotos[p.id] }}
              style={{ width: 100, height: 100, marginTop: 10 }}
            />
          )}
        </View>
      ))}

      <Button title="Salvar Checklist" onPress={salvarChecklist} />
    </ScrollView>
  );
}
