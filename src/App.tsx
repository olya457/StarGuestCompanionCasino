import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {CartProvider} from './components/CartContext';
import {RootNavigator} from './navigation/RootNavigator';

export function App() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <RootNavigator />
      </CartProvider>
    </SafeAreaProvider>
  );
}
