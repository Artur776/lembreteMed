import { deleteProduto, getProdutos } from "@/src/services/usuarioServices";
import React, { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function ListaProdutos() {
  const [produtos, setProdutos] = useState<any[]>([]);
  const [unidade, setUnidade] = useState("");
  const [total, setTotal] = useState("");

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    const data = await getProdutos();
    setProdutos(data);
  }

  async function remover(id: string) {
    await deleteProduto(id);
    carregar();
  }

  return (
    <ScrollView>
      {produtos.map((item, index) => (
        <View key={item.id || index} style={{ margin: 10, padding: 10, borderWidth: 1 }}>
          <Text>Nome: {item.nome}</Text>
          <Text>Unidade: {item.unidade}</Text>
          <Text>Total: {item.total}</Text>
          <TouchableOpacity onPress={() => remover(item.id)}>
            <Text style={{ color: "red" }}>Remover</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}
