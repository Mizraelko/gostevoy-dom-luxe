import * as React from 'react';
import { View as RNView, ViewProps as RNViewProps } from 'react-native';

export type ViewProps = RNViewProps & { children?: React.ReactNode };

export function View(props: ViewProps) {
  return <RNView {...props} />;
}




