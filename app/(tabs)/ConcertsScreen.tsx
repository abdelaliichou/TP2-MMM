import React from 'react';
import { FlatList, View, Text, StyleSheet, SafeAreaView, Platform } from 'react-native';
import concertsData from '../../datasource/concerts.json';
import ConcertItem from '../../components/concert_item';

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
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  listContent: {
    paddingBottom: 32, // padding at bottom so last card is fully visible
  },
});
