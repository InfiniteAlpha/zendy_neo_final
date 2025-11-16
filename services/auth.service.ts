// Auth Service for Supabase email/password + Google OAuth
import { supabase } from '../lib/supabase';
import * as SecureStore from 'expo-secure-store';

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  return data;
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signInWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({ provider: 'google' });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  await SecureStore.deleteItemAsync('sb_token');
}

export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

export function onAuthStateChange(callback) {
  return supabase.auth.onAuthStateChange((event, session) => callback(event, session));
}

// Store tokens securely
export async function storeToken(token) {
  await SecureStore.setItemAsync('sb_token', token);
}

// Restore token (session persistence)
export async function getStoredToken() {
  return await SecureStore.getItemAsync('sb_token');
}