import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import ConcertItem from '../../components/concert_item';
import concertsData from '../../datasource/concerts.json';

export default function ConcertsScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Bonjour! Voici les concerts :</Text>

        <FlatList
          data={concertsData}
          keyExtractor={(item) => item.group + item.date}
          renderItem={({ item }) => <ConcertItem concert={item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    paddingTop: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    marginTop: 40,
    marginLeft: 20,
  },
  listContent: {
    paddingBottom: 32, // padding at bottom so last card is fully visible
  },
});
