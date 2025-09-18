import { addProdutos } from "@/src/services/usuarioServices";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";


export default function Electronicos() {
  const router = useRouter();

  const [produtos, setProdutos] = useState("");
  const [unidade, setUnidade] = useState("");
  const [total, setTotal] = useState("");

  async function salvar() {
    if (!produtos || !unidade || !total) {
      Alert.alert("Atenção", "Preencha todos os campos antes de salvar!");
      return;
    }

    try {
      await addProdutos(produtos, unidade, total);
      Alert.alert("Sucesso", "Produto adicionado com sucesso!");
      router.replace("/Produtos/tabela/page"); // 👉 Redireciona para a lista
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar o produto.");
      console.log("Erro ao salvar produto:", error);
    }
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "green" }}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.textoslogan}>Adicione seus produtos</Text>
        </View>
        <View style={styles.forms}>
          <Ionicons name="person-circle-outline" size={100} color="#fff" style={{ alignItems: "center", textAlign: "center" }} />
          <View>
            <Text style={styles.label}>Produtos</Text>
            <TextInput
              style={styles.input}
              value={produtos}
              onChangeText={setProdutos}
              placeholder="Digite o produto..."
              placeholderTextColor="#fff"
            />
          </View>
          <View>
            <Text style={styles.label}>Unidade</Text>
            <TextInput
              style={styles.input}
              value={unidade}
              onChangeText={setUnidade}
              placeholder="Digite a unidade..."
              keyboardType="numeric"
              placeholderTextColor="#fff"
            />
          </View>
          <View>
            <Text style={styles.label}>Total</Text>
            <TextInput
              style={styles.input}
              value={total}
              onChangeText={setTotal}
              placeholder="Digite o total..."
              keyboardType="numeric"
              placeholderTextColor="#fff"
            />
          </View>
          <TouchableOpacity style={styles.btnBotao} onPress={salvar}>
            <Text style={styles.btnText}>Adicionar Produtos</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 0,
    color: "#ff",
  },
  header: {
    backgroundColor: "#fff",
    paddingBottom: 18,
    paddingTop: 18,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  textoslogan: {
    fontSize: 20,
    textAlign: "center",
    textTransform: "uppercase",
    fontWeight: "bold",
  },
  forms: {
    flex: 1,
    marginTop: 50,
    margin: 10,
  },
  label: {
    fontSize: 18,
    color: "#fff",
  },
  input: {
    borderWidth: 2,
    borderColor: "#fff",
    marginBottom: 16,
    paddingHorizontal: 8,
    paddingTop: 14,
    paddingBottom: 14,
    borderRadius: 8,
    backgroundColor: "gray",
    fontSize: 18,
    color: "#fff",
    fontStyle: "italic"
  },
  btnBotao: {
    backgroundColor: "#fff",
    paddingTop: 14,
    paddingBottom: 14,
    borderRadius: 8,
  },
  btnText: {
    fontSize: 18,
    textTransform: "uppercase",
    textAlign: "center",
  },
});
