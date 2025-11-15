import React, { useState, useEffect } from 'react';
import {StyleSheet, Text, View, Image, ActivityIndicator,} from 'react-native';
import axios from 'axios';

const API_URL = 'https://pokeapi.co/api/v2/pokemon/pikachu';

export default function App() {
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        const response = await axios.get(API_URL)
        setPokemonData(response.data);
        setError(null);
      } catch (e) {
        setError('Não foi possível encontrar o Pokémon.');
        console.error('Erro ao buscar dados:', e);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#FFCC00" />
        <Text style={styles.loadingText}>Carregando...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{pokemonData?.name}</Text>
      
      <Image
        style={styles.image}
        source={{ uri: pokemonData?.sprites.front_default }}
      />

      <Text style={styles.typesHeader}>Tipos:</Text>
      {pokemonData?.types.map((typeInfo) => (
        <Text key={typeInfo.type.name} style={styles.type}>
          - {typeInfo.type.name}
        </Text>
      ))}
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
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    marginBottom: 10,
  },
  image: {
    width: 200,
    height: 200,
    marginVertical: 10,
  },
  typesHeader: {
    fontSize: 22,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 5,
  },
  type: {
    fontSize: 18,
    textTransform: 'capitalize',
  },
});
