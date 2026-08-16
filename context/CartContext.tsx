'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface MenuItem {
  id: string;
  name: string;
  koreanName: string;
  category: string;
  price: number;
  image: string;
  description: string;
  badge?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  size: 'Regular' | 'Venty (+Rs. 50)';
  sugar: '100%' | '50%' | '0%';
  ice: 'Normal Ice' | 'Less Ice' | 'No Ice';
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, options?: Partial<CartItem>) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  clearCart: () => void;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('dream_cafe_cart');
    if (savedCart) {
      try { setCart(JSON.parse(savedCart)); } catch (e) { console.error(e); }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('dream_cafe_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: MenuItem, options?: Partial<CartItem>) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          item,
          quantity: 1,
          size: options?.size || 'Regular',
          sugar: options?.sugar || '100%',
          ice: options?.ice || 'Normal Ice',
        },
      ];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.item.id === itemId) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => setCart([]);

  const totalPrice = cart.reduce((sum, i) => {
    const extra = i.size.includes('Venty') ? 50 : 0;
    return sum + (i.item.price + extra) * i.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};