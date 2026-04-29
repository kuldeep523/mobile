/**
 * HomeScreen — retired (app converted to V-Connect chat).
 * Kept as a placeholder to avoid stale import errors.
 */
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Colors from '../constants/colors';

export default function HomeScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.text}>Home</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center' },
  text: { color: Colors.textMuted, fontSize: 16 },
});
