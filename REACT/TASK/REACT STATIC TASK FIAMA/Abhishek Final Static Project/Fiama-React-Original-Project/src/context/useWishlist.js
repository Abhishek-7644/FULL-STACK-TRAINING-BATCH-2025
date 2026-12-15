import { useSyncExternalStore } from 'react';
const STORAGE_KEY = 'fiama-wishlist';
const readItems = () => { try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } };
let wishlistItems = readItems();
const listeners = new Set();
const emit = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistItems)); } catch { /* storage may be unavailable */ } listeners.forEach((listener) => listener()); };
const subscribe = (listener) => { listeners.add(listener); return () => listeners.delete(listener); };
const getSnapshot = () => wishlistItems;
const actions = {
  addToWishlist(product) { if (!wishlistItems.some((item) => item.id === product.id)) { wishlistItems = [...wishlistItems, product]; emit(); } },
  removeFromWishlist(id) { wishlistItems = wishlistItems.filter((item) => item.id !== id); emit(); },
};
export function useWishlist() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return { wishlistItems: items, ...actions, isInWishlist: (id) => items.some((item) => item.id === id) };
}
