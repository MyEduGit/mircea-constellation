import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SetupScreen from './src/screens/SetupScreen';
import AuthScreen from './src/screens/AuthScreen';
import VideosScreen from './src/screens/VideosScreen';

WebBrowser.maybeCompleteAuthSession();

const TOKEN_KEY   = '@melchitruth/google_token';
const CLIENT_KEY  = '@melchitruth/client_id';

export default function App() {
  const [clientId, setClientId] = useState(null);
  const [token,    setToken]    = useState(null);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem(CLIENT_KEY),
      AsyncStorage.getItem(TOKEN_KEY),
    ]).then(([cid, tok]) => {
      if (cid) setClientId(cid);
      if (tok) setToken(tok);
    }).finally(() => setLoading(false));
  }, []);

  const saveClientId = (cid) => {
    const trimmed = cid.trim();
    setClientId(trimmed);
    AsyncStorage.setItem(CLIENT_KEY, trimmed);
  };

  const signOut = () => {
    setToken(null);
    setClientId(null);
    AsyncStorage.multiRemove([TOKEN_KEY, CLIENT_KEY]);
  };

  if (loading) return <StatusBar style="light" />;

  if (!clientId) return (
    <>
      <StatusBar style="light" />
      <SetupScreen onSave={saveClientId} />
    </>
  );

  return (
    <>
      <StatusBar style="light" />
      {token ? (
        <VideosScreen token={token} onSignOut={signOut} />
      ) : (
        <AuthInner clientId={clientId} onToken={setToken} onSignOut={signOut} />
      )}
    </>
  );
}

function AuthInner({ clientId, onToken, onSignOut }) {
  const [authLoading, setAuthLoading] = useState(false);

  const [, response, promptAsync] = Google.useAuthRequest({
    clientId,
    scopes: [
      'openid',
      'profile',
      'https://www.googleapis.com/auth/youtube.readonly',
    ],
  });

  useEffect(() => {
    if (response?.type === 'success') {
      const tok = response.authentication?.accessToken;
      if (tok) {
        AsyncStorage.setItem(TOKEN_KEY, tok);
        onToken(tok);
      }
    }
    setAuthLoading(false);
  }, [response]);

  const signIn = () => {
    setAuthLoading(true);
    promptAsync();
  };

  return <AuthScreen onSignIn={signIn} onReset={onSignOut} loading={authLoading} />;
}
