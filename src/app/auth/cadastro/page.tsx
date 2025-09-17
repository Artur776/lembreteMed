// Cadastro.tsx
import { addUsuario } from "@/src/services/usuarioServices";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Cadastro() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);


  async function salvar() {
    if (!nome || !email || !senha) {
      Alert.alert("Campos obrigatórios", "Preencha nome, email e senha!");
      return;
    }

    setLoading(true);
    try {

      await addUsuario(nome, email, senha);
      Alert.alert("Sucesso", "Usuário cadastrado com sucesso!");
      router.replace("/");
    } catch (error) {
      console.error("Erro ao salvar usuário:", error);
      Alert.alert("Erro", "Não foi possível cadastrar o usuário");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "transparent" }}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.textslogan}>Cadastro de Clientes</Text>
        </View>
        <View style={styles.forms}>
          <View>
            <Text style={styles.label}>Nome</Text>
            <TextInput placeholder="Nome..." value={nome} onChangeText={setNome} />
          </View>
          <View>
            <Text style={styles.label}>Email</Text>
            <TextInput placeholder="Email..." value={email} onChangeText={setEmail} />
          </View>
          <View>
            <Text style={styles.label}>Senha</Text>
            <TextInput
              placeholder="Senha..."
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
            />
          </View>

          <TouchableOpacity style={styles.btntext1} onPress={salvar} disabled={loading}>
            <Text style={styles.btntext}>{loading ? "Salvando..." : "Salvar"}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    backgroundColor: "#fff",
    paddingBottom: 80,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  textslogan: {
    fontSize: 30,
    fontStyle: "italic",
    textAlign: "center",
    marginTop: 20,
    color: "#000",
    textTransform: "uppercase",
  },
  forms: {
    flex: 1,
    justifyContent: "center",
    textAlign: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    marginTop: 20,
    margin: 5,
    padding: 20,
  },
  btnstyl: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 5,
    marginTop: 10,
  },
  btntext1: {
    backgroundColor: "#008000",
    padding: 15,
    borderRadius: 5,
    marginTop: 10,
  },
  btntext: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
  label: {
    fontSize: 16,
  },
});
