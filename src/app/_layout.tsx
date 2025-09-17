import { Stack } from "expo-router";
export default function App() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="auth/sigin/page" options={{ headerShown: false }} />
      <Stack.Screen name="auth/cadastro/page" options={{ headerShown: false }} />
      <Stack.Screen name="Produtos/electronicos/page" options={{ headerShown: false }} />
      <Stack.Screen name="Alistar/listas/produtos/page" options={{ headerShown: false }} />
      <Stack.Screen name="Produtos/tabelas/page" options={{ headerShown: false }} />
      <Stack.Screen name="Produtos/tabela/page" options={{ headerShown: false }} />
      <Stack.Screen name="Produtos/editar/page" options={{ headerShown: false }} />
    </Stack>
  )
}