
import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, StatusBar, ActivityIndicator,
  ScrollView, Alert, KeyboardAvoidingView, Platform
} from 'react-native';
import { supabase } from './supabase';

export default function App() {
  const [session, setSession] = useState(null);
  const [modo, setModo] = useState('login');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [username, setUsername] = useState('');
  const [nome, setNome] = useState('');
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data } = supabase.auth.onAuthStateChange(
      (_event, novaSession) => setSession(novaSession)
    );

    return () => data.subscription.unsubscribe();
  }, []);

  async function entrar() {
    if (!email.trim() || !senha) {
      Alert.alert('Atenção', 'Preencha e-mail e senha.');
      return;
    }

    setCarregando(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: senha
    });
    setCarregando(false);

    if (error) Alert.alert('Erro ao entrar', error.message);
  }

  async function cadastrar() {
    if (!email.trim() || !senha || !username.trim()) {
      Alert.alert('Atenção', 'Preencha usuário, e-mail e senha.');
      return;
    }

    if (senha.length < 6) {
      Alert.alert('Senha curta', 'Use pelo menos 6 caracteres.');
      return;
    }

    setCarregando(true);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password: senha,
      options: {
        data: {
          username: username.trim().toLowerCase(),
          display_name: nome.trim() || username.trim()
        }
      }
    });
    setCarregando(false);

    if (error) {
      Alert.alert('Erro no cadastro', error.message);
    } else if (!data.session) {
      Alert.alert(
        'Cadastro realizado!',
        'Confira seu e-mail para confirmar a conta. Depois, volte e faça login.'
      );
      setModo('login');
    } else {
      Alert.alert('Sucesso!', 'Sua conta Vibra foi criada.');
    }
  }

  async function sair() {
    await supabase.auth.signOut();
  }

  if (session) {
    const nomeUsuario =
      session.user.user_metadata?.display_name ||
      session.user.email;

    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#090711" />
        <Text style={styles.logo}>VIBRA</Text>
        <Text style={styles.titulo}>Olá, {nomeUsuario}!</Text>
        <Text style={styles.subtitulo}>
          Você entrou na sua conta Vibra.
        </Text>
        <View style={styles.cartao}>
          <Text style={styles.cartaoTitulo}>Seu espaço começa aqui.</Text>
          <Text style={styles.subtitulo}>
            Em breve você poderá compartilhar fotos, vídeos e conversar.
          </Text>
        </View>
        <TouchableOpacity style={styles.botao} onPress={sair}>
          <Text style={styles.botaoTexto}>Sair da conta</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" backgroundColor="#090711" />
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.logo}>VIBRA</Text>
        <Text style={styles.subtituloLogo}>
          Compartilhe seus momentos.
        </Text>

        <View style={styles.cartao}>
          <Text style={styles.titulo}>
            {modo === 'login' ? 'Bem-vindo de volta!' : 'Crie sua conta'}
          </Text>

          {modo === 'cadastro' && (
            <>
              <TextInput
                style={styles.input}
                placeholder="Nome de exibição"
                placeholderTextColor="#888"
                value={nome}
                onChangeText={setNome}
              />
              <TextInput
                style={styles.input}
                placeholder="Nome de usuário"
                placeholderTextColor="#888"
                autoCapitalize="none"
                value={username}
                onChangeText={setUsername}
              />
            </>
          )}

          <TextInput
            style={styles.input}
            placeholder="Seu e-mail"
            placeholderTextColor="#888"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Sua senha"
            placeholderTextColor="#888"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity
            style={styles.botao}
            onPress={modo === 'login' ? entrar : cadastrar}
            disabled={carregando}
          >
            {carregando
              ? <ActivityIndicator color="#fff" />
              : <Text style={styles.botaoTexto}>
                  {modo === 'login' ? 'Entrar' : 'Criar conta'}
                </Text>
            }
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setModo(
              modo === 'login' ? 'cadastro' : 'login'
            )}
          >
            <Text style={styles.alternar}>
              {modo === 'login'
                ? 'Não tem conta? Cadastre-se'
                : 'Já tem conta? Faça login'}
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.rodape}>VIBRA • Conecte-se ao seu mundo</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090711',
    justifyContent: 'center',
    padding: 22
  },
  conteudo: {
    flexGrow: 1,
    justifyContent: 'center'
  },
  logo: {
    color: '#A855F7',
    fontSize: 46,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 5
  },
  subtituloLogo: {
    color: '#aaa',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 35
  },
  cartao: {
    backgroundColor: '#171323',
    borderRadius: 20,
    padding: 22,
    marginTop: 25
  },
  titulo: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 22
  },
  subtitulo: {
    color: '#aaa',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 12
  },
  input: {
    backgroundColor: '#241d33',
    color: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 14,
    fontSize: 15
  },
  botao: {
    backgroundColor: '#9333EA',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },
  alternar: {
    color: '#C084FC',
    textAlign: 'center',
    marginTop: 22,
    fontSize: 14
  },
  rodape: {
    color: '#666',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 12
  }
});
