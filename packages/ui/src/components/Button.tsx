import * as React from 'react';
import { Pressable, Text as RNText } from 'react-native';

type ButtonProps = React.ComponentProps<typeof Pressable> & { children?: React.ReactNode };

export function Button(props: ButtonProps) {
  const { children, style, ...rest } = props;
  return (
    <Pressable
      style={[{ padding: 12, backgroundColor: '#111', borderRadius: 8 }, style as any]}
      accessibilityRole="button"
      {...rest}
    >
      <RNText style={{ color: '#fff' }}>{children}</RNText>
    </Pressable>
  );
}




