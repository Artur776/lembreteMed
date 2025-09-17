import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (

    <ScrollView style={{ flex: 1, backgroundColor: "green" }}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable style={styles.backbotao} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={32} color="red"></Ionicons>
          </Pressable>
          <Text style={styles.soglan}>
            Serviços de Agendamento de Consultas
          </Text>
        </View>

      </View>

    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: "#ff9",
    paddingBottom: 150,
    borderBottomLeftRadius: 16

  },
  soglan: {
    fontSize: 20,
    textTransform: "uppercase",
    margin: 10,
    fontStyle: "italic",
    marginTop: 30,

  }

})