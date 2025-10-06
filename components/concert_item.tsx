import React, { useState } from 'react';
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ConcertItem({ concert }) {
  const [favorite, setFavorite] = useState(concert.favorite);

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      <View style={styles.container}>
        {/* Left Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: concert.image }} style={styles.image} resizeMode="cover" />
        </View>

        {/* Right info */}
        <View style={styles.infoContainer}>
          <View style={styles.topRow}>
            {/* Price */}
            <View style={[styles.tag, { backgroundColor: '#4CAF50' }]}>
              <Text style={styles.tagText}>{concert.price}$</Text>
            </View>

            {/* Tickets */}
            <View style={[styles.tag, { backgroundColor: '#F44336' }]}>
              <Text style={styles.tagText}>{concert.ticketsLeft} tickets</Text>
            </View>

            {/* Favorite toggle */}
            <TouchableOpacity onPress={() => setFavorite(!favorite)} style={styles.favoriteIcon}>
              <Image
                source={{ uri: 'https://pics.freeicons.io/uploads/icons/png/9231460981537356145-512.png' }}
                style={[styles.star, { tintColor: favorite ? '#FFD700' : 'gray' }]}
              />
            </TouchableOpacity>
          </View>

          {/* Text info */}
          <Text style={styles.group}>{concert.group}</Text>
          <Text style={styles.location}>{concert.location}</Text>
          <Text style={styles.date}>{concert.date}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginVertical: 10,
    marginHorizontal: 15, // no horizontal margin to preserve radius fully
    overflow: 'hidden', // ensures radius applied to image & container
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 3 },
      },
      android: {
        elevation: 5,
      },
    }),
  },
  container: {
    flexDirection: 'row',
    height: 100,
  },
  imageContainer: {
    flex: 2,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  infoContainer: {
    flex: 5,
    padding: 10,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  tag: {
    borderRadius: 15,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 5,
  },
  tagText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  favoriteIcon: {
    marginLeft: 'auto',
  },
  star: {
    width: 20,
    height: 20,
  },
  group: { fontWeight: 'bold', fontSize: 16 },
  location: { fontSize: 14, fontWeight: '600', color: '#333' },
  date: { fontSize: 12, color: '#333' },
});
