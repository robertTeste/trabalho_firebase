import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { db } from '../lib/firebase'; // Ajuste o caminho se o seu firebase.ts estiver em outra pasta
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from "react";
import Toast from 'react-native-toast-message';
import { useIsFocused } from "@react-navigation/native";

export default function Alterar() {

    const [nome, setNome] = useState("");
    const [idade, setIdade] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    
    // O Expo Router entrega o ID como string
    const { id } = useLocalSearchParams();

    const isFocused = useIsFocused();
    
    useEffect(() => {
        if (isFocused && id) {
            consultarAluno();
        }
    }, [isFocused]);

    async function consultarAluno() {
        try {
            // Referência do documento na coleção "aluno" (singular) usando o ID
            const docRef = doc(db, "aluno", id as string);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const data = docSnap.data();
                setNome(data.nome ? data.nome : "");
                // Converte para string para o TextInput aceitar sem dar erro
                setIdade(data.idade !== undefined ? String(data.idade) : "");
                setEmail(data.email ? data.email : "");
            } else {
                Toast.show({
                    type: 'error',
                    text1: 'Erro!',
                    text2: 'Aluno não encontrado no banco.'
                });
            }
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: 'Erro!',
                text2: 'Não foi possível consultar o aluno.'
            });
        }
    }

    async function alterarAluno() {
        setLoading(true);
        try {
            // Referência do documento que será atualizado
            const docRef = doc(db, "aluno", id as string);

            // Executa a atualização no Firebase
            await updateDoc(docRef, {
                nome: nome,
                idade: Number(idade), // Convertendo a string do input para número (int64)
                email: email
            });

            Toast.show({
                type: 'success',
                text1: 'Sucesso!',
                text2: 'Alteração Realizada com Sucesso'
            });
            
            setLoading(false);
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: 'Erro!',
                text2: 'Alteração não realizada: ' + error.message
            });
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.aula}>Alteração de Aluno</Text>
            
            <TextInput
                style={styles.input}
                value={nome}
                onChangeText={setNome}
                placeholder="Nome do Aluno"
            />

            <TextInput
                style={styles.input}
                value={idade}
                onChangeText={setIdade}
                keyboardType="numeric" // Facilita a digitação abrindo o teclado numérico
                placeholder="Idade"
            />

            <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="E-mail"
            />
            
            <TouchableOpacity 
                style={[styles.button, loading && styles.buttonDisabled]} 
                onPress={alterarAluno}
                disabled={loading}
            >
                <Text style={styles.title}>{loading ? "Salvando..." : "Alterar"}</Text>
            </TouchableOpacity>
            
            <Toast />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'pink',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontFamily: 'arial',
        fontSize: 24,
        marginBottom: 20,
        color: '#ffffff'
    },
    aula: {
        fontFamily: 'arial',
        fontSize: 34,
        marginBottom: 20,
        color: '#ffffff',
        fontWeight: 'bold',
    },
    input: {
        width: '90%',
        height: 40,
        backgroundColor: '#ffffff',
        padding: 10,
        marginBottom: 24,
    },
    button: {
        width: '90%',
        height: 40,
        backgroundColor: 'green',
        marginBottom: 24,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 20,
    },
    buttonDisabled: {
        backgroundColor: 'gray',
    }
});