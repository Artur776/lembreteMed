import { auth } from "@/src/firebase/firebaseConfig";
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";


export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleLogin() {
    if (!email || !senha) {
      Alert.alert("Campos obrigatórios!", "Preencha email e senha.");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, senha);
      Alert.alert("Sucesso", "Login feito com sucesso!");
      router.replace("/");
    } catch (error) {
      Alert.alert("Erro", "Não foi possível fazer login");
    }
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "green" }}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.slogan}>Trabalhando com Sucesso!</Text>
        </View>

        <View style={styles.forms}>
          <View>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite seu email..."
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View>
            <Text style={styles.label}>Senha</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite sua senha..."
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
            />
          </View>

          <TouchableOpacity style={styles.botao} onPress={handleLogin}>
            <Text style={styles.textbotao}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "green",
  },
  header: {
    paddingBottom: 120,
    backgroundColor: "#000",
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  slogan: {
    color: "#fff",
    textAlign: "center",
    fontSize: 20,
    marginTop: 50,
  },
  forms: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  botao: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 5,
  },
  textbotao: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
});
