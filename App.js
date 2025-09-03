import React, { useState } from 'react';
import { SafeAreaView, View,Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';


export default function App(){
  const [pagina, setPagina] = useState('home');
  return(
    <SafeAreaVie Style={Style.container}>
     <header pagina={pagina} setPagina={setPagina} />
     <ScrollView conrtentContainerStyle={Style.content}>
      {pagina === 'home' && <Home />}
      {pagina === 'sobre' && <sobre />}
      {pagina === 'servicos' && <servicos />}
      {pagina === 'contato' && <contato />}
      

     </ScrollView>
     <Footer />
     </SafeAreaVie>

  );
}

function Header({pagina, setPagina}){
  return(
    <View style={Styles.hedear}>
      <Text style={Styles.headerTitle}>MyPetWorld</Text>
      <View style={Styles.headerButtons}>
        {['home', 'sobre', 'servicos', 'contato'].map((item, index)=>{
          <TouchableOpacity
          key={p}
          style={[Style.navButton, pagina === p && Style.navButtonActive]}
          onPress={()=>setPagina(p)}
         >
          <Text style={Style.navButtonText}>{p.charAt(0).toUpperCase() + p.slice(1)}</Text>
          </TouchableOpacity>
        })}
      </View>
    </View>
  )
}

  function Home (){
    return(
      <View style={Styles.section}>
        <Text style={Styles.title}>Bem vindos a MyPetWorld</Text>
        <Text style={Styles.description}>Aqui voce encontra tudo o que precisa para cuidar do seu pet</Text>
      </View>
    )
    
}
function Sobre() {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Sobre Nós</Text>
      <Text>o objetivo é dar o melhor cuidado para o seu pet</Text>
    </View>
  );
}

function Servicos() {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Serviços</Text>
      <Text>encontre aqui tudo o que precisa para o cuidado do seu pet</Text>
    </View>
  );
}

function Contato() {
  const [nome, setNome] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [mensagem, setMensagem] = React.useState('');
  
  function enviar() {
    if (!nome || !email || !mensagem) {
      Alert.alert('Erro', 'Por favor preencha todos os campos.');
      return;
    }
     Alert.alert('Mensagem enviada', `obrigada, ${nome}! Retornaremos em breve.`);
     setNome('');
     setEmail('');
     setMensagem('');
  }

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Contato</Text>
      <Text>Envie sua mensagem para nós.</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Mensagem"
        value={mensagem}
        onChangeText={setMensagem}
      />
      <TouchableOpacity style={styles.button} onPress={enviar}>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>
    </View>
  );
}

function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={{color: 'white'}}>2025MyPetWorld. Todos os direitos reservados.</Text>
    </View>
  );
}
 const styles = StyleSheet.create({
  container: {flex: 1,backgroundColor: '#f4f7fa'},
  header:{ backgroundColor: '#004080', padding: 15},
  headerTitle:{color: 'white', fontSize: 20, fontWeight: 'bold', marginBottom: 10},
  nav: {flexDirection: 'row', justifyContent: 'space-around'},
  navButton: {paddingVertical: 8, paddingHorizontal: 12, borderRadius: 4}, 
  navButtonActive: {backgroundColor: '#0066cc'},
  navButtonText: {color: 'white', fontWeight: 'bold'},
  content: {padding: 20, flexGrow: 1},
  section: {padding: 20},

  title: {fontSize: 20, fontWeight: 'bold', marginBottom: 10},
  input: {
    backgroundColor: 'white',
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 4,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#004080',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {color: 'white', fontWeight: 'bold', fontSize: 16},
  footer: {backgroundColor: '#00265d', padding: 15, alignItems: 'center'},
});