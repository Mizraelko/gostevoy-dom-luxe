"use client";
import React from 'react';
import { TamaguiProvider } from '@tamagui/core';
import { config } from './config/tamagui.config';

type Props = { children?: React.ReactNode };

export function UIProvider({ children }: Props) {
  return <TamaguiProvider config={config}>{children}</TamaguiProvider>;
}


