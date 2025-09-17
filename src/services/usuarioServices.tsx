import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

// Definir o tipo do usuário
export interface Usuario {
  id?: string;
  nome: string;
  email: string;
  imageUrl?: string;
}

// Adicionar usuário
export async function addUsuario(nome: string, email: string, senha: string) {

  await addDoc(collection(db, "usuarios"), {
    nome,
    email,
    senha
  });
}

export async function addProdutos(produto: string, unitario: string, total: string) {
  await addDoc(collection(db, "produtos"), {
    produto,
    unitario,
    total
  })

  if (!produto || !unitario || !total) {
    return;
  }
}
// Listar usuários
export async function getUsuarios(): Promise<Usuario[]> {
  const snapshot = await getDocs(collection(db, "usuarios"));
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Usuario[];
}

// Atualizar usuário
export async function updateUsuario(id: string, data: Partial<Usuario>) {
  await updateDoc(doc(db, "usuarios", id), data);
}

// Apagar usuário
export async function deleteUsuario(id: string) {
  await deleteDoc(doc(db, "usuarios", id));
}
