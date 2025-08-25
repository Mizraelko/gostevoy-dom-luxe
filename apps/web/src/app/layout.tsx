"use client";
import './globals.css';
import React from 'react';
import { UIProvider } from '@gostevoy-dom-luxe/ui';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <UIProvider>{children}</UIProvider>
      </body>
    </html>
  );
}


