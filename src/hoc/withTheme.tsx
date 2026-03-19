import React, { ComponentType, forwardRef, ForwardedRef } from 'react';
import { WithThemeProps } from '../types';

export function withTheme<P extends WithThemeProps, T = unknown>(
  WrappedComponent: ComponentType<P>
) {
  const WithTheme = forwardRef((props: P, ref: ForwardedRef<T>) => {
    return <WrappedComponent {...props} ref={ref} />;
  });

  const componentName = 
    WrappedComponent.displayName || 
    WrappedComponent.name || 
    'Component';
    
  WithTheme.displayName = `withTheme(${componentName})`;

  return WithTheme;
}