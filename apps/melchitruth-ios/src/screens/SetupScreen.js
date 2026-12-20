import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, Linking, Alert,
} from 'react-native';

const REDIRECT_URI = 'https://auth.expo.io/@mircea8me.com/melchitruth-ios';

const STEPS = [
  {
    n: '1',
    title: 'Open Google Cloud Console',
    action: 'Open Console',
    url: 'https://console.cloud.google.com',
    detail: 'Sign in with your YouTube channel owner account.',
  },
  {
    n: '2',
    title: 'Enable YouTube Data API v3',
    action: 'Open API Library',
    url: 'https://console.cloud.google.com/apis/library/youtube.googleapis.com',
    detail: 'Click Enable. If asked, create a new project first.',
  },
  {
    n: '3',
    title: 'Create OAuth Client ID',
    action: 'Open Credentials',
    url: 'https://console.cloud.google.com/apis/credentials',
    detail: 'Create Credentials → OAuth client ID → Web application.\nAdd this exact redirect URI:',
    copyable: REDIRECT_URI,
  },
  {
    n: '4',
    title: 'Paste your Client ID below',
    detail: 'Copy the Client ID (ends in .apps.googleusercontent.com) and paste it below.',
  },
];

export default function SetupScreen({ onSave }) {
  const [clientId, setClientId] = useState('');

  const handleSave = () => {
    if (!clientId.includes('.apps.googleusercontent.com')) {
      Alert.alert('Invalid', 'The Client ID should end in .apps.googleusercontent.com');
      return;
    }
    onSave(clientId);
  };

  return (
    <ScrollView style={s.root} contentContainerStyle={s.content}>
      <Text style={s.icon}>✝</Text>
      <Text style={s.title}>MelchiTruth Setup</Text>
      <Text style={s.sub}>One-time Google Cloud setup — takes 5 minutes</Text>

      {STEPS.map(step => (
        <View key={step.n} style={s.card}>
          <Text style={s.stepNum}>{step.n}</Text>
          <View style={s.stepBody}>
            <Text style={s.stepTitle}>{step.title}</Text>
            {step.detail ? <Text style={s.stepDetail}>{step.detail}</Text> : null}
            {step.copyable ? (
              <TouchableOpacity
                style={s.uriBox}
                onPress={() => Alert.alert('Redirect URI', step.copyable)}
              >
                <Text style={s.uriText} selectable>{step.copyable}</Text>
              </TouchableOpacity>
            ) : null}
            {step.url ? (
              <TouchableOpacity style={s.btn} onPress={() => Linking.openURL(step.url)}>
                <Text style={s.btnText}>{step.action} →</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      ))}

      <TextInput
        style={s.input}
        placeholder="Paste Client ID here…"
        placeholderTextColor="#444"
        value={clientId}
        onChangeText={setClientId}
        autoCapitalize="none"
        autoCorrect={false}
      />

      <TouchableOpacity
        style={[s.saveBtn, !clientId && s.saveBtnDim]}
        onPress={handleSave}
        disabled={!clientId}
      >
        <Text style={s.saveTxt}>Save &amp; Continue</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0a0a0a' },
  content: { padding: 24, paddingTop: 64, paddingBottom: 48 },
  icon: { fontSize: 40, color: '#c8a84b', textAlign: 'center', marginBottom: 8 },
  title: { fontSize: 22, fontWeight: '700', color: '#fff', textAlign: 'center' },
  sub: { fontSize: 13, color: '#666', textAlign: 'center', marginTop: 4, marginBottom: 28 },

  card: { flexDirection: 'row', backgroundColor: '#111', borderRadius: 10,
    padding: 16, marginBottom: 12 },
  stepNum: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#c8a84b',
    color: '#000', fontWeight: '800', fontSize: 14, textAlign: 'center',
    lineHeight: 28, marginRight: 12, flexShrink: 0 },
  stepBody: { flex: 1 },
  stepTitle: { color: '#e0e0e0', fontWeight: '600', fontSize: 15, marginBottom: 4 },
  stepDetail: { color: '#888', fontSize: 13, lineHeight: 18, marginBottom: 8 },
  uriBox: { backgroundColor: '#1a1a1a', borderRadius: 6, padding: 10, marginBottom: 8 },
  uriText: { color: '#c8a84b', fontSize: 11, fontFamily: 'Courier', lineHeight: 16 },
  btn: { alignSelf: 'flex-start', borderWidth: 1, borderColor: '#c8a84b',
    borderRadius: 6, paddingHorizontal: 12, paddingVertical: 6 },
  btnText: { color: '#c8a84b', fontSize: 13, fontWeight: '600' },

  input: { backgroundColor: '#141414', borderRadius: 10, padding: 16,
    color: '#fff', fontSize: 13, fontFamily: 'Courier', marginBottom: 16,
    borderWidth: 1, borderColor: '#222' },
  saveBtn: { backgroundColor: '#c8a84b', borderRadius: 10, padding: 16,
    alignItems: 'center' },
  saveBtnDim: { opacity: 0.4 },
  saveTxt: { color: '#000', fontWeight: '700', fontSize: 16 },
});
