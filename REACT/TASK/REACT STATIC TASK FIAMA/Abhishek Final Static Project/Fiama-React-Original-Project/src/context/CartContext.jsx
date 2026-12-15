import { useEffect, useState } from 'react';
import { CartContext } from './CartContext.js';
import { getProductImage } from '../data/fiamaImages';
function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => readStorage('fiama-cart').map((item) => ({ ...item, image: item.image || getProductImage(item.id) })));
  useEffect(() => {
    localStorage.setItem('fiama-cart', JSON.stringify(cartItems));
  }, [cartItems]);
  const addToCart = (product, quantity = 1) => {
    setCartItems((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, ...product, image: product.image || item.image || getProductImage(item.id), quantity: item.quantity + quantity }
            : item
        );
      }
      return [...items, { ...product, quantity }];
    });
  };
  const removeFromCart = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };
  const updateQuantity = (id, quantity) => {
    const safeQuantity = Math.max(1, Number(quantity) || 1);
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: safeQuantity } : item
      )
    );
  };
  const clearCart = () => setCartItems([]);
  const cartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const cartTotal = cartItems.reduce(
    (sum, item) =>
      sum +
      (Number(String(item.price).replace(/[^0-9.]/g, '')) || 0) *
        item.quantity,
    0
  );
  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}










