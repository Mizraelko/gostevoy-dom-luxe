import * as React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';

export type TextProps = RNTextProps & { children?: React.ReactNode };

export function Text(props: TextProps) {
  const { style, ...rest } = props;
  return <RNText style={[{ fontSize: 16, color: '#111' }, style as any]} {...rest} />;
}




