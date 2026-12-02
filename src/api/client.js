import Constants from 'expo-constants';
import { Platform } from 'react-native';

/**
 * Resolve o endereço da API.
 *
 * 1. Se EXPO_PUBLIC_API_URL estiver definida, ela manda.
 * 2. Em desenvolvimento, usa o mesmo host do Metro (funciona em celular físico
 *    na mesma rede Wi-Fi, sem precisar trocar IP na mão).
 * 3. Fallback: 10.0.2.2 no emulador Android e localhost no iOS/web.
 */
function resolveBaseUrl() {
  const envUrl = process.env.EXPO_PUBLIC_API_URL;
  if (envUrl) {
    return envUrl.replace(/\/+$/, '');
  }

  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.expoGoConfig?.debuggerHost ||
    Constants.manifest2?.extra?.expoClient?.hostUri ||
    '';

  const host = String(hostUri).split(':')[0];

  if (host && host !== 'localhost' && host !== '127.0.0.1') {
    return `http://${host}:3333`;
  }

  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:3333';
  }

  return 'http://localhost:3333';
}

export const API_URL = resolveBaseUrl();

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {}),
      },
      signal: controller.signal,
    });

    if (response.status === 204) {
      return null;
    }

    const body = await response.json().catch(() => null);

    if (!response.ok) {
      const error = new Error(
        body?.message || `Não foi possível concluir a operação (HTTP ${response.status}).`
      );
      error.status = response.status;
      error.details = body?.details;
      throw error;
    }

    return body;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('A API demorou demais para responder. Tente novamente.');
    }

    if (error.name === 'TypeError' || error.message === 'Network request failed') {
      throw new Error(
        `Não foi possível conectar à API em ${API_URL}. Verifique se o backend está rodando.`
      );
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

export const api = { request };
