import { db } from "@/src/firebase/firebaseConfig";
import { useLocalSearchParams, useRouter } from "expo-router";
import { doc, updateDoc } from "firebase/firestore";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Editar() {
  const { id, produto: produtoParam, unitario: unitarioParam, total: totalParam } = useLocalSearchParams();
  const router = useRouter();

  const [produto, setProduto] = useState(String(produtoParam || ""));
  const [unitario, setUnitario] = useState(String(unitarioParam || ""));
  const [total, setTotal] = useState(String(totalParam || ""));

  async function salvarProduto() {
    if (!id) {
      Alert.alert("Erro", "ID do produto não encontrado!");
      return;
    }

    try {
      const docRef = doc(db, "produtos", String(id));
      await updateDoc(docRef, {
        produto,
        unitario,
        total,
      });
      Alert.alert("Sucesso", "Produto atualizado!");
      router.back();
    } catch (error) {
      console.log("Erro ao salvar produto:", error);
      Alert.alert("Erro", "Não foi possível atualizar o produto.");
    }
  }

  return (
    <View style={styles.container}>
      <Text>Produto:</Text>
      <TextInput style={styles.input} value={produto} onChangeText={setProduto} />

      <Text>Unitário:</Text>
      <TextInput style={styles.input} value={unitario} onChangeText={setUnitario} />

      <Text>Total:</Text>
      <TextInput style={styles.input} value={total} onChangeText={setTotal} />

      <TouchableOpacity style={styles.button} onPress={salvarProduto}>
        <Text style={styles.btnText}>Salvar Alterações</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, padding: 10, marginVertical: 10 },
  button: { backgroundColor: "blue", padding: 15, marginTop: 20, borderRadius: 5 },
  btnText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});
