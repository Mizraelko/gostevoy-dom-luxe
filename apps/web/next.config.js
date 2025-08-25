const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    '@gostevoy-dom-luxe/ui',
    'react-native-web',
    'tamagui',
    '@tamagui/core',
    '@tamagui/web',
    '@tamagui/themes',
    '@tamagui/colors',
    '@tamagui/shorthands',
    '@tamagui/animations-css'
  ],
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'react-native$': 'react-native-web'
    };
    return config;
  }
};

module.exports = nextConfig;


