'use client';

import { AuthProvider } from './auth';
import { ThemeProvider } from './theme';

export function Providers({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        {children}
      </AuthProvider>
    </ThemeProvider>
  );
}
