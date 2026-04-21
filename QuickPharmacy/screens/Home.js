import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { CartContext } from '../context/CartContext';

export default function Home({ navigation }) {
  const { cart } = useContext(CartContext);

  const categories = [
    { name: 'Men', emoji: '🧔' },
    { name: 'Baby', emoji: '👶' },
    { name: 'Women', emoji: '👩' },
    { name: 'Medicines', emoji: '💊' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>💊 QuickPharmacy</Text>
        <TouchableOpacity style={styles.cartBtn} onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.cartText}>🛒 {cart.length}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Shop by Category</Text>

      <View style={styles.grid}>
        {categories.map((c, i) => (
          <TouchableOpacity
            key={i}
            style={styles.categoryCard}
            onPress={() => navigation.navigate('Products', { category: c.name })}
          >
            <Text style={styles.categoryEmoji}>{c.emoji}</Text>
            <Text style={styles.categoryName}>{c.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.ordersBtn} onPress={() => navigation.navigate('Orders')}>
        <Text style={styles.ordersBtnText}>📦 My Orders</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: '#2e86de' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  cartBtn: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  cartText: { fontSize: 16, color: '#2e86de', fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', margin: 20, marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12 },
  categoryCard: { width: '46%', margin: '2%', backgroundColor: '#fff', borderRadius: 12, padding: 20, alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4 },
  categoryEmoji: { fontSize: 36, marginBottom: 8 },
  categoryName: { fontSize: 16, fontWeight: '600', color: '#333' },
  ordersBtn: { margin: 20, backgroundColor: '#fff', borderRadius: 12, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: '#2e86de' },
  ordersBtnText: { color: '#2e86de', fontSize: 16, fontWeight: 'bold' },
});
