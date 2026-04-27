import { Text, View,Button } from 'react-native';
import { useState, useEffect } from 'react';

export default function App() {
  const[frase, setFrase]=useState("Carregando...");
  const[loading,setLoading]=useState(false);

  async function buscarFrase(){
    setLoading(true);
    try{
      const resposta = await fetch("https://api.adviceslip.com/advice");
      const dados = await resposta.json();
      setFrase(dados.slip.advice);
    }catch(erro){
      setFrase("Erro ao carregar!")
    }
    setLoading(false);
  }

  useEffect(()=>{
    buscarFrase();
  },[]);

  return (
    <View style={{marginTop:40,padding:30}}>
      <Text>{frase}</Text>
      <Button
      title = {loading ? "Carregando.. ": "Nova frase"}
      onPress={buscarFrase}
      />
    </View>
  );
}