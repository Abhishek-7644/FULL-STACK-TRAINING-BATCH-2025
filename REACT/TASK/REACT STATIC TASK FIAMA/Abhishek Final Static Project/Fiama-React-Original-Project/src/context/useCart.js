import { useSyncExternalStore } from 'react';
import { getProductImage } from '../data/fiamaImages';

const STORAGE_KEY = 'fiama-cart';
const readItems = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.map((item) => ({ ...item, image: item.image || getProductImage(item.id) })) : [];
  } catch { return []; }
};
let cartItems = readItems();
const listeners = new Set();
const emit = () => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems)); } catch { /* storage may be unavailable */ }
  listeners.forEach((listener) => listener());
};
const subscribe = (listener) => { listeners.add(listener); return () => listeners.delete(listener); };
const getSnapshot = () => cartItems;
export const cartActions = {
  addToCart(product, quantity = 1) {
    const existing = cartItems.find((item) => item.id === product.id);
    cartItems = existing
      ? cartItems.map((item) => item.id === product.id ? { ...item, ...product, image: product.image || item.image || getProductImage(item.id), quantity: (Number(item.quantity) || 1) + quantity } : item)
      : [...cartItems, { ...product, quantity }];
    emit();
  },
  removeFromCart(id) { cartItems = cartItems.filter((item) => item.id !== id); emit(); },
  updateQuantity(id, quantity) { const safe = Math.max(1, Number(quantity) || 1); cartItems = cartItems.map((item) => item.id === id ? { ...item, quantity: safe } : item); emit(); },
  clearCart() { cartItems = []; emit(); },
};
export function useCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const cartCount = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  const cartTotal = items.reduce((sum, item) => sum + (Number(String(item.price).replace(/[^0-9.]/g, '')) || 0) * (Number(item.quantity) || 0), 0);
  return { cartItems: items, cartCount, cartTotal, ...cartActions };
}
