import { useState } from "react";
import { StyleSheet, View, TextInput, Image, Button, Alert } from "react-native";

export default function HomeScreen() {
  const [nome, setNome] = useState<string>("");
  const [foto, setFoto] = useState<string>("https://i.pravatar.cc/300");

  function trocarImagem() {
    if (foto === "https://i.pravatar.cc/300") {
      setFoto("https://i.pravatar.cc/301");
    } else {
      setFoto("https://i.pravatar.cc/300");
    }
  }

  function salvar() {
    Alert.alert("Perfil salvo!", nome);
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: foto }} style={styles.imagem} resizeMode="cover"/>

      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <View style={styles.botao}>
        <Button title="Salvar" onPress={salvar} color="#4CAF50" />
      </View>

      <View style={styles.botao}>
        <Button title="Trocar imagem" onPress={trocarImagem} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#0B1F3A",
  },

  imagem: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },

  input: {
  width: "100%",
  borderWidth: 1,
  borderColor: "#ccc",
  borderRadius: 10,
  padding: 12,
  marginBottom: 20,
  color: "#FFFFFF"
},

  botao: {
    width: "100%",
    marginBottom: 10,
  },
});