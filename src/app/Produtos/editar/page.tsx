import { db } from "@/src/firebase/firebaseConfig";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { doc, updateDoc } from "firebase/firestore";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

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
    <ScrollView style={{ flex: 1, backgroundColor: "green" }}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.textheader}>Editar dados</Text>
        </View>
        <View style={styles.forms}>
          <Ionicons name="create-outline" size={50} color="#fff" style={{ textAlign: "center" }} />
          <Text style={styles.label}>Produto:</Text>
          <TextInput style={styles.input}
            placeholderTextColor="#fff" value={produto} onChangeText={setProduto} />

          <Text style={styles.label}>Unitário:</Text>
          <TextInput style={styles.input} value={unitario} onChangeText={setUnitario} />

          <Text style={styles.label}>Total:</Text>
          <TextInput style={styles.input} value={total} onChangeText={setTotal} />

          <TouchableOpacity style={styles.button} onPress={salvarProduto}>
            <Text style={styles.btnText}>Salvar Alterações</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    backgroundColor: "#fff",
    paddingBottom: 50,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  forms: {
    flex: 1,
    paddingTop: 50,
    padding: 10,
  },
  textheader: {
    fontSize: 20,
    color: "#000",
    textTransform: "uppercase",
    textAlign: "center",
    fontWeight: "bold"
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    backgroundColor: "gray",
    borderColor: "#fff",
    borderRadius: 8,

  },
  label: {
    fontSize: 18,
    color: "#fff"
  },
  button: {
    backgroundColor: "#fff",
    padding: 15,
    marginTop: 20,
    borderRadius: 5
  },
  btnText: {
    color: "#000",
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "uppercase",

  },
});
