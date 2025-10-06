import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function FormScreen() {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [age, setAge] = useState('');
  const [birthplace, setBirthplace] = useState('');

  const router = useRouter();

  const handleSubmit = () => {
    if (!name || !surname || !age || !birthplace) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs !");
      return;
    }

    // Vous pouvez stocker les données dans un state global ou passer via params
    // const userData = { nom, prenom, age, lieuNaissance };
    // navigation.navigate('Concerts', { userData });
    router.push('/(tabs)/ConcertsScreen');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Remplis ton profil 🎤</Text>
      <TextInput placeholder="Nom" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Prénom" value={surname} onChangeText={setSurname} style={styles.input} />
      <TextInput placeholder="Âge" value={age} onChangeText={setAge} style={styles.input} keyboardType="numeric" />
      <TextInput placeholder="Lieu de naissance" value={birthplace} onChangeText={setBirthplace} style={styles.input} />
      <Button title="Valider" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
});
