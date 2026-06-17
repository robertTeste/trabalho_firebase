import { Stack, router, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore'; // Importe para checar o banco
import { auth, db } from '@/lib/firebase'; // Certifique-se de que o 'db' do Firestore está exportado aqui
import { View, ActivityIndicator } from 'react-native';

export default function RootLayout() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [hasProfile, setHasProfile] = useState<boolean | null>(null); // Novo estado
  const segments = useSegments();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        try {
          // Busca se o usuário de teste já existe na coleção 'usuarios' do Firestore
          const docRef = doc(db, 'usuarios', currentUser.uid);
          const docSnap = await getDoc(docRef);
          setHasProfile(docSnap.exists());
        } catch (error) {
          console.error("Erro ao checar perfil:", error);
          setHasProfile(false);
        }
      } else {
        setHasProfile(null);
      }
      
      setInitializing(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (initializing) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inUiGroup = segments[0] === '(ui)';
    const inTabsGroup = segments[0] === '_tabs';

    // 1. Se NÃO está logado e NÃO está no login, vai para o Login
    if (!user) {
      if (!inAuthGroup) {
        router.replace('/(auth)');
      }
    } 
    // 2. Se ESTÁ logado
    else {
      // Se NÃO tem perfil no banco e NÃO está na tela de cadastro, vai para o Cadastro
      if (hasProfile === false && !inUiGroup) {
        router.replace('/(ui)/cadastro');
      } 
      // Se JÁ tem perfil no banco e tenta ir para o login ou cadastro, vai para as Abas
      else if (hasProfile === true && (inAuthGroup || inUiGroup)) {
        router.replace('/_tabs');
      }
    }
  }, [user, hasProfile, initializing, segments]);

  if (initializing) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(ui)" />
      <Stack.Screen name="_tabs" /> {/* IMPORTANTE: Adicionado para o router conhecer essa rota */}
    </Stack>
  );
}