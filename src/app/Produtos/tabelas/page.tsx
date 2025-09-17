import React, { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Tabelas() {
  const [data, setData] = useState([
    {
      id: "1",
      nome: "Artur Feliciano",
      profissao: "Eng. Informático",
      cargo: "Dev Software"
    },
    {
      id: "2",
      nome: "Maria Silva",
      profissao: "Médica",
      cargo: "Interno Geral"
    },
    {
      id: "3",
      nome: "Carlos Sousa",
      profissao: "Professor",
      cargo: "Director Pedagogico"
    },
    {
      id: 4,
      nome: "José Henriques",
      profissao: "Arquitecto",
      cargo: "Progetista"
    },
    {
      id: 5,
      nome: "Taycs",
      profissao: "Compositor",
      cargo: "CEO"
    }
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={1} // muda para 2 ou 3 se quiser em colunas
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.text}>Nome: {item.nome}</Text>
            <Text style={styles.text}>Profissão: {item.profissao}</Text>
            <Text style={styles.text}>Cargo: {item.cargo}</Text>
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
    shadowColor: "#000", // sombra no iOS
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
  },
});
