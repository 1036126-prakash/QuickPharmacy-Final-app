import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { db, auth } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function Orders({ navigation }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const snap = await getDocs(collection(db, 'orders'));
        const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setOrders(list.filter(o => o.user === auth.currentUser?.email));
      } catch (e) {
        alert(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>📦 My Orders</Text>
      </View>

      {loading ? (
        <Text style={styles.loading}>Loading orders...</Text>
      ) : orders.length === 0 ? (
        <Text style={styles.loading}>No orders yet.</Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.orderCard}>
              <Text style={styles.orderDate}>🕒 {new Date(item.date).toLocaleDateString()}</Text>
              <Text style={styles.orderItems}>Items: {item.items.length}</Text>
              <Text style={styles.orderTotal}>Total: ${item.total}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#2e86de' },
  back: { color: '#fff', fontSize: 16, marginRight: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  loading: { textAlign: 'center', marginTop: 40, color: '#888', fontSize: 16 },
  orderCard: { backgroundColor: '#fff', margin: 10, borderRadius: 12, padding: 16, elevation: 2 },
  orderDate: { fontSize: 13, color: '#888', marginBottom: 6 },
  orderItems: { fontSize: 15, fontWeight: '600', color: '#333' },
  orderTotal: { fontSize: 16, fontWeight: 'bold', color: '#2e86de', marginTop: 4 },
});
