'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Novel } from '@/data/novelsData';

export interface CartItem {
  novel: Novel;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (novel: Novel) => void;
  removeFromCart: (novelId: string) => void;
  clearCart: () => void;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load cart from LocalStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('novelverse_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to LocalStorage on change
  useEffect(() => {
    localStorage.setItem('novelverse_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (novel: Novel) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.novel.id === novel.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.novel.id === novel.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { novel, quantity: 1 }];
    });
  };

  const removeFromCart = (novelId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.novel.id !== novelId));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.novel.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}