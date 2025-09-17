import { db } from "@/src/firebase/firebaseConfig";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Tabela() {
  const [data, setData] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    carregarUsuarios();
  }, []);

  async function carregarUsuarios() {
    try {
      const querySnapshot = await getDocs(collection(db, "produtos"));
      const lista: any[] = [];
      querySnapshot.forEach((docSnap) => {
        lista.push({ id: docSnap.id, ...docSnap.data() });
      });
      setData(lista);
    } catch (error) {
      console.log("Erro ao carregar os dados", error);
    }
  }

  async function removerProduto(id: string) {
    try {
      await deleteDoc(doc(db, "produtos", id));
      Alert.alert("Sucesso", "Produto removido");
      carregarUsuarios();
    } catch (error) {
      console.log("Erro ao remover o produto:", error);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={1}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.text}>Nome: {item.produto}</Text>
            <Text style={styles.text}>Unitário: {item.unitario}</Text>
            <Text style={styles.text}>Total: {item.total}</Text>

            <View style={styles.buttonsRow}>
              {/* Botão Editar → redireciona para /Produtos/editar/[id].tsx */}
              <TouchableOpacity
                style={[styles.button, { backgroundColor: "blue" }]}
                onPress={() => router.push({
                  pathname: "/Produtos/editar/page",
                  params: {
                    id: item.id,
                    produto: item.produto,
                    unitario: item.unitario,
                    total: item.total,
                  }
                })}
              >
                <Ionicons name="create-outline" size={20} color="#fff" style={{ marginRight: 6 }} />
                <Text style={styles.btnText}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, { backgroundColor: "red" }]}
                onPress={() => removerProduto(item.id)}
              >
                <Ionicons name="trash-outline" size={20} color="#fff" style={{ marginRight: 6 }} />
                <Text style={styles.btnText}>Apagar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#f0f0f0",
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 5,
    padding: 15,
    borderRadius: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  text: {
    fontSize: 16,
    padding: 10,
  },
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  button: {
    flex: 1,
    padding: 10,
    marginHorizontal: 5,
    borderRadius: 5,
  },
});
