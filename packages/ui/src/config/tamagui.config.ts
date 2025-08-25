import { createTamagui, createFont } from '@tamagui/core';
import { themes } from '@tamagui/themes';
import { shorthands } from '@tamagui/shorthands';

const baseFont = createFont({
  family: 'System',
  size: {
    1: 12,
    2: 14,
    3: 16,
    4: 18,
    5: 20,
    6: 24
  },
  lineHeight: {
    1: 18,
    2: 20,
    3: 24,
    4: 28,
    5: 28,
    6: 32
  },
  weight: {
    4: '400',
    6: '600',
    7: '700'
  },
  letterSpacing: {
    1: 0,
    2: 0,
    3: 0
  }
});

export const config = createTamagui({
  themes,
  shorthands,
  fonts: {
    body: baseFont,
    heading: baseFont,
    mono: baseFont
  },
  tokens: {
    size: { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24 },
    radius: { 0: 0, 1: 4, 2: 8, 3: 12 },
    space: { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24 }
  }
});

export type AppConfig = typeof config;


