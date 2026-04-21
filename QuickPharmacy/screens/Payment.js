import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CartContext } from '../context/CartContext';
import { db, auth } from '../firebase';
import { addDoc, collection } from 'firebase/firestore';

export default function Payment({ navigation }) {
  const { cart, setCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + parseFloat(item.price || 0), 0).toFixed(2);

  const pay = async () => {
    try {
      await addDoc(collection(db, 'orders'), {
        user: auth.currentUser.email,
        items: cart,
        total: total,
        date: new Date().toISOString(),
      });
      setCart([]);
      alert('Payment successful! 🎉');
      navigation.navigate('Orders');
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>💳 Payment</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.summary}>Order Summary</Text>
        <Text style={styles.items}>{cart.length} item(s)</Text>
        <Text style={styles.total}>Total: ${total}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={pay}>
        <Text style={styles.buttonText}>✅ Pay Now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#2e86de' },
  back: { color: '#fff', fontSize: 16, marginRight: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  card: { margin: 20, backgroundColor: '#fff', borderRadius: 12, padding: 20, elevation: 2 },
  summary: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  items: { fontSize: 15, color: '#666', marginBottom: 6 },
  total: { fontSize: 22, fontWeight: 'bold', color: '#2e86de', marginTop: 10 },
  button: { marginHorizontal: 20, backgroundColor: '#27ae60', borderRadius: 10, padding: 18, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
