'use client';

import { useEffect } from 'react';
import useThemeStore from '../store/useThemeStore';

// Syncs the Zustand theme state to the <html> data-theme attribute.
// Sits inside the component tree so it re-runs whenever theme changes.
export default function ThemeProvider({ children }) {
  const { theme } = useThemeStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return children;
}
