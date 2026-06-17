import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import { auth } from '@/lib/firebase';// Certifique-se de que este caminho aponta para o seu arquivo firebase.ts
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
            await signInWithEmailAndPassword(auth, usuario, senha);
            
            setLoading(false); // <--- ADICIONE ISTO AQUI
            Alert.alert("Sucesso!", "Conta criada com sucesso.");
            
            if (router.canGoBack()) {
                router.back();
            }
        } catch (error: any) {
            setLoading(false);
            
            // ADICIONE ESTA LINHA PARA VER O ERRO REAL:
            console.log("Erro Firebase (Login):", error.code, error.message);
            
            if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                alert("Erro! E-mail ou senha inválidos."); // Use 'alert' minúsculo na Web para garantir
            } else {
                alert("Erro: " + error.message);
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