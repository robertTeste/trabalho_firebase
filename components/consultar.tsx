import { useEffect, useState } from "react";
import { useIsFocused } from "@react-navigation/native";
import { FlatList, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";
import { router } from "expo-router";
// Importe a instância do 'db' que criamos no seu firebase.ts
import { db } from "@/lib/firebase"; 
import { collection, getDocs, deleteDoc, doc, query, orderBy } from "firebase/firestore";

interface Aluno {
    id: string; // Firestore usa string para IDs
    nome: string;
    idade: number;
    email: string;
}

export default function Consultar() {
    const [alunos, setAlunos] = useState<Aluno[]>([]);
    const isFocused = useIsFocused();

    useEffect(() => {
        if (isFocused) {
            getAlunos();
        }
    }, [isFocused]);

    async function getAlunos() {
        try {
            // Cria a referência da coleção e a query de ordenação
            const q = query(collection(db, "tb_alunos"), orderBy("nome", "asc"));
            const querySnapshot = await getDocs(q);
            
            const listaAlunos: Aluno[] = [];
            querySnapshot.forEach((doc) => {
                listaAlunos.push({ id: doc.id, ...doc.data() } as Aluno);
            });
            
            setAlunos(listaAlunos);
        } catch (error) {
            Toast.show({
                type: "error",
                text1: "Erro",
                text2: "Erro ao consultar dados!"
            });
        }
    }

    async function deleteAluno(id: string) {
        try {
            await deleteDoc(doc(db, "tb_alunos", id));
            Toast.show({
                type: "success",
                text1: "Sucesso",
                text2: "Aluno deletado com sucesso!"
            });
            getAlunos();
        } catch (error) {
            Toast.show({
                type: "error",
                text1: "Erro",
                text2: "Aluno não foi excluído!"
            });
        }
    }

    async function updateAluno(id: string) {
        router.push({ pathname: '/(tabs)/alterar', params: { id } });
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={alunos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text>{item.nome}</Text>
                        <Text>{item.idade}</Text>
                        <Text>{item.email}</Text>
                        <TouchableOpacity onPress={() => updateAluno(item.id)}>
                            <Text style={styles.btnText}>Alterar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => deleteAluno(item.id)}>
                            <Text style={styles.btnText}>Deletar</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
            <Toast />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff", padding: 20 },
    item: { padding: 10, borderBottomWidth: 1, borderColor: '#ccc' },
    btnText: { color: 'blue', marginTop: 5 }
});