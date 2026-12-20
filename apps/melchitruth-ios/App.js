import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthScreen from './src/screens/AuthScreen';
import VideosScreen from './src/screens/VideosScreen';
import { GOOGLE_CLIENT_ID } from './src/config';

WebBrowser.maybeCompleteAuthSession();

const TOKEN_KEY = '@melchitruth/google_token';

export default function App() {
  const [token, setToken] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: GOOGLE_CLIENT_ID,
    scopes: [
      'openid',
      'profile',
      'https://www.googleapis.com/auth/youtube.readonly',
    ],
  });

  // Restore saved token on launch
  useEffect(() => {
    AsyncStorage.getItem(TOKEN_KEY)
      .then(t => { if (t) setToken(t); })
      .finally(() => setAuthLoading(false));
  }, []);

  // Handle OAuth response
  useEffect(() => {
    if (response?.type === 'success') {
      const accessToken = response.authentication?.accessToken;
      if (accessToken) {
        setToken(accessToken);
        AsyncStorage.setItem(TOKEN_KEY, accessToken);
      }
    }
  }, [response]);

  const signIn = () => {
    setAuthLoading(true);
    promptAsync().finally(() => setAuthLoading(false));
  };

  const signOut = () => {
    setToken(null);
    AsyncStorage.removeItem(TOKEN_KEY);
  };

  if (authLoading && !token) {
    return (
      <>
        <StatusBar style="light" />
        <AuthScreen onSignIn={signIn} loading={true} />
      </>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      {token ? (
        <VideosScreen token={token} onSignOut={signOut} />
      ) : (
        <AuthScreen onSignIn={signIn} loading={false} />
      )}
    </>
  );
}
