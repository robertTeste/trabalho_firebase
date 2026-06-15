import { useState } from "react";
import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    StyleSheet, 
    Alert 
} from 'react-native';
import { router } from 'expo-router';
import { auth } from '@/lib/firebase'; 
// Mudamos o import aqui: de signIn para createUser
import { createUserWithEmailAndPassword } from "firebase/auth";

export default function Cadastro() { // Nome alterado para Cadastro
    const [usuario, setUsuario] = useState("");
    const [senha, setSenha] = useState("");
    const [loading, setLoading] = useState(false);

    async function fazCadastro() { // Nome da função alterado
        if (!usuario || !senha) {
            Alert.alert("Atenção", "Preencha o e-mail e a senha para criar sua conta.");
            return;
        }

        if (senha.length < 6) {
            Alert.alert("Atenção", "O Firebase exige que a senha tenha no mínimo 6 caracteres.");
            return;
        }

        setLoading(true);
        try {
            // Tenta CRIAR o usuário no Firebase Auth
            await createUserWithEmailAndPassword(auth, usuario, senha);
            
            Alert.alert("Sucesso!", "Conta criada com sucesso.");
            
            // O RootLayout (app/_layout.tsx) vai perceber que o usuário logou 
            // e vai jogá-lo automaticamente para a /(tabs). 
            // Se preferir, você pode fechar o modal ou voltar a tela:
            if (router.canGoBack()) {
                router.back();
            }
        } catch (error: any) {
            // Tratamento de erros comuns do Firebase
            if (error.code === 'auth/email-already-in-use') {
                Alert.alert("Erro", "Este e-mail já está cadastrado.");
            } else if (error.code === 'auth/invalid-email') {
                Alert.alert("Erro", "O formato do e-mail é inválido.");
            } else {
                Alert.alert("Erro", "Não foi possível criar a conta. Tente novamente.");
            }
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Criar Nova Conta</Text>
            
            <TextInput
                style={styles.input}
                placeholder="Digite seu E-mail"
                value={usuario}
                onChangeText={setUsuario}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            
            <TextInput
                style={styles.input}
                placeholder="Digite sua Senha (mínimo 6 dígitos)"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />
            
            <TouchableOpacity 
                style={[styles.button, loading && styles.buttonDisabled]} 
                onPress={fazCadastro}
                disabled={loading}
            >
                <Text style={styles.buttonText}>
                    {loading ? "Criando conta..." : "Cadastrar"}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

// Os estilos (styles) permanecem exatamente os mesmos que você criou!
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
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
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        padding: 15,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#ccc',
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