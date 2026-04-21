import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Splash({ navigation }) {
  useEffect(() => {
    setTimeout(() => navigation.replace('Login'), 1500);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💊 QuickPharmacy</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 30, fontWeight: 'bold', color: '#2e86de' },
});
