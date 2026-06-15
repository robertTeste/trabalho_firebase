import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import { auth } from "../lib/firebase"; // Certifique-se de que este caminho aponta para o seu arquivo firebase.ts
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Login() {
    const [usuario, setUsuario] = useState("");
    const [senha, setSenha] = useState("");
    const [loading, setLoading] = useState(false);

    async function validaLogin() {
        if (!usuario || !senha) {
            Alert.alert("Erro", "Por favor, preencha e-mail e senha.");
            return;
        }

        setLoading(true);
        try {
            // Comunicação com o Firebase Auth
            await signInWithEmailAndPassword(auth, usuario, senha);
            
            // Sucesso: redireciona para o grupo de abas principais
            router.replace('/(tabs)');
        } catch (error: any) {
            setLoading(false);
            
            // Tratamento inteligente de mensagens de erro do Firebase
            if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                Alert.alert("Erro!", "E-mail ou senha inválidos.");
            } else if (error.code === 'auth/invalid-email') {
                Alert.alert("Erro!", "O formato do e-mail digitado é inválido.");
            } else if (error.code === 'auth/network-request-failed') {
                Alert.alert("Erro de Rede", "Não foi possível conectar ao servidor. Verifique sua internet.");
            } else {
                Alert.alert("Erro!", "Ocorreu um erro inesperado ao tentar fazer login.");
            }
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Área Restrita (Firebase)</Text>
            
            <TextInput
                style={styles.input}
                placeholder="Seu e-mail"
                value={usuario}
                onChangeText={setUsuario}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            
            <TextInput
                style={styles.input}
                placeholder="Sua senha"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />
            
            <TouchableOpacity 
                style={[styles.button, loading && styles.buttonDisabled]} 
                onPress={validaLogin}
                disabled={loading}
            >
                <Text style={styles.buttonText}>{loading ? "Entrando..." : "Login"}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        marginBottom: 20,
        fontWeight: 'bold',
    },
    input: {
        width: '100%',
        height: 50,
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 15,
        marginBottom: 15,
    },
    button: {
        width: '100%',
        height: 50,
        backgroundColor: '#007AFF',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#a0a0a0',
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
    }
});