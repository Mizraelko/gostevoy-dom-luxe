import * as React from 'react';
import { View } from 'react-native';

type CardProps = React.ComponentProps<typeof View> & { children?: React.ReactNode };

export function Card({ style, ...rest }: CardProps) {
  return (
    <View
      style={[{ padding: 16, borderRadius: 12, backgroundColor: '#f5f5f5', marginBottom: 16 }, style as any]}
      {...rest}
    />
  );
}




