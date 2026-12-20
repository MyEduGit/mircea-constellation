import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';

export default function AuthScreen({ onSignIn, onReset, loading }) {
  return (
    <View style={s.root}>
      <Text style={s.icon}>✝</Text>
      <Text style={s.title}>MelchiTruth</Text>
      <Text style={s.sub}>Melchizedek Truth Channel</Text>

      {loading ? (
        <ActivityIndicator color="#fff" style={{ marginTop: 48 }} />
      ) : (
        <TouchableOpacity style={s.btn} onPress={onSignIn}>
          <Text style={s.btnText}>Sign in with Google</Text>
        </TouchableOpacity>
      )}

      <Text style={s.hint}>Sign in with the channel owner account{'\n'}to see private & unlisted videos.</Text>

      {onReset && (
        <TouchableOpacity onPress={onReset} style={{ marginTop: 24 }}>
          <Text style={{ color: '#333', fontSize: 12 }}>Change Client ID</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0a0a0a', alignItems: 'center', justifyContent: 'center', padding: 32 },
  icon: { fontSize: 56, color: '#c8a84b', marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '700', color: '#fff', letterSpacing: 1 },
  sub: { fontSize: 14, color: '#888', marginTop: 6, marginBottom: 48 },
  btn: { backgroundColor: '#c8a84b', paddingHorizontal: 36, paddingVertical: 14, borderRadius: 8 },
  btnText: { color: '#000', fontWeight: '700', fontSize: 16 },
  hint: { marginTop: 32, color: '#555', fontSize: 12, textAlign: 'center', lineHeight: 20 },
});
