import React, {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type {CartLine, MenuItem} from '../types';

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  addItem: (item: MenuItem) => void;
  increment: (itemId: string) => void;
  decrement: (itemId: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({children}: {children: ReactNode}) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const addItem = useCallback((item: MenuItem) => {
    setLines(current => {
      const existing = current.find(line => line.item.id === item.id);
      if (existing) {
        return current.map(line =>
          line.item.id === item.id
            ? {...line, quantity: line.quantity + 1}
            : line,
        );
      }
      return [...current, {item, quantity: 1}];
    });
  }, []);

  const increment = useCallback((itemId: string) => {
    setLines(current =>
      current.map(line =>
        line.item.id === itemId
          ? {...line, quantity: line.quantity + 1}
          : line,
      ),
    );
  }, []);

  const decrement = useCallback((itemId: string) => {
    setLines(current =>
      current
        .map(line =>
          line.item.id === itemId
            ? {...line, quantity: line.quantity - 1}
            : line,
        )
        .filter(line => line.quantity > 0),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const count = lines.reduce((sum, line) => sum + line.quantity, 0);
    const subtotal = lines.reduce(
      (sum, line) => sum + line.item.price * line.quantity,
      0,
    );
    return {lines, count, subtotal, addItem, increment, decrement, clear};
  }, [addItem, clear, decrement, increment, lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return value;
}
