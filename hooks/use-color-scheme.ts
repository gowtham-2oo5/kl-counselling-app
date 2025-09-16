import { useColorScheme as useNativeColorScheme } from 'react-native';
import { useState, useEffect } from 'react';

let globalColorScheme: 'light' | 'dark' | null = null;
let listeners: ((scheme: 'light' | 'dark' | null) => void)[] = [];

export function useColorScheme() {
  const nativeScheme = useNativeColorScheme();
  const [scheme, setScheme] = useState(globalColorScheme || nativeScheme);

  useEffect(() => {
    const listener = (newScheme: 'light' | 'dark' | null) => {
      setScheme(newScheme);
    };
    listeners.push(listener);
    
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  }, []);

  return scheme;
}

export function toggleColorScheme() {
  const current = globalColorScheme || 'light';
  globalColorScheme = current === 'light' ? 'dark' : 'light';
  listeners.forEach(listener => listener(globalColorScheme));
}
