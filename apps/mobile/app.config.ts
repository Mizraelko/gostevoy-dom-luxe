import { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  name: 'gostevoy-dom-luxe',
  slug: 'gostevoy-dom-luxe',
  scheme: 'gostevoy-dom-luxe',
  version: '1.0.0',
  orientation: 'portrait',
  platforms: ['ios', 'android', 'web'],
  updates: { fallbackToCacheTimeout: 0 },
  assetBundlePatterns: ['**/*']
});




