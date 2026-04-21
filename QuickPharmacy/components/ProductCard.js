import React, { useContext } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { CartContext } from '../context/CartContext';

export default function ProductCard({ item }) {
  const { cart, setCart } = useContext(CartContext);

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image || 'https://via.placeholder.com/150' }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
      <Text style={styles.price}>${item.price}</Text>
      <TouchableOpacity style={styles.button} onPress={() => setCart([...cart, item])}>
        <Text style={styles.buttonText}>+ Add</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, margin: 6, backgroundColor: '#fff', borderRadius: 12, padding: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4 },
  image: { width: '100%', height: 100, borderRadius: 8, marginBottom: 8, backgroundColor: '#f0f0f0' },
  name: { fontSize: 13, fontWeight: '600', color: '#333', marginBottom: 4 },
  price: { fontSize: 15, fontWeight: 'bold', color: '#2e86de', marginBottom: 8 },
  button: { backgroundColor: '#2e86de', borderRadius: 8, padding: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
});
