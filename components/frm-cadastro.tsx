import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { auth, db } from '@/lib/firebase'; 
import { doc, setDoc } from "firebase/firestore"; 
import { signOut } from 'firebase/auth'; // Importado para permitir o Logout

export default function CadastroComplementar() {
    const [idade, setIdade] = useState("");
    const [moradia, setMoradia] = useState("");
    const [loading, setLoading] = useState(false);

    // Função para o botão "Sair" do topo direito
    async function handleSignOut() {
        try {
            await signOut(auth);
            // O RootLayout percebe que deslogou e te manda de volta para o Login
        } catch (error) {
            console.error("Erro ao deslogar:", error);
        }
    }

    async function salvarDadosComplementares() {
        if (!idade || !moradia) {
            Alert.alert("Atenção", "Preencha a idade e a moradia para continuar.");
            return;
        }

        const currentUser = auth.currentUser;
        if (!currentUser) {
            Alert.alert("Erro", "Nenhum usuário logado encontrado.");
            return;
        }

        setLoading(true);
        try {
            await setDoc(doc(db, "usuarios", currentUser.uid), {
                idade: idade,
                moradia: moradia,
                email: currentUser.email,
                cadastroCompleto: true
            });

            setLoading(false);
            Alert.alert("Sucesso!", "Informações salvas com sucesso.");
        } catch (error: any) {
            console.error("Erro ao salvar no Firestore:", error);
            Alert.alert("Erro", "Não foi possível salvar os dados.");
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            
            {/* Botão de Sair no Canto Superior Direito */}
            <TouchableOpacity style={styles.topRightButton} onPress={handleSignOut}>
                <Text style={styles.topRightButtonText}>Sair</Text>
            </TouchableOpacity>

            <Text style={styles.title}>Cadastro Complementar</Text>
            <Text style={styles.subtitle}>O Login funcionou! Agora insira os dados abaixo:</Text>
            
            <TextInput
                style={styles.input}
                placeholder="Digite sua Idade"
                value={idade}
                onChangeText={setIdade}
                keyboardType="numeric"
            />
            
            <TextInput
                style={styles.input}
                placeholder="Onde você mora? (Ex: São Paulo - SP)"
                value={moradia}
                onChangeText={setMoradia}
            />
            
            <TouchableOpacity 
                style={[styles.button, loading && styles.buttonDisabled]} 
                onPress={salvarDadosComplementares}
                disabled={loading}
            >
                <Text style={styles.buttonText}>
                    {loading ? "Salvando dados..." : "Concluir Cadastro"}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        position: 'relative', // Importante para posicionar o botão do topo de forma absoluta
    },
    topRightButton: {
        position: 'absolute',
        top: 50, // Ajuste dependendo da barra de status do seu aparelho
        right: 20,
        backgroundColor: '#dc3545', // Vermelho discreto
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 6,
    },
    topRightButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
        marginTop: 40, // Espaço para não bater no botão de cima
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 25,
        textAlign: 'center',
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
        backgroundColor: '#28a745',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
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