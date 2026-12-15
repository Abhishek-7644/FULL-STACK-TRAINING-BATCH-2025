import { useEffect, useState } from 'react';
import { WishlistContext } from './WishlistContext.js';
function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}
export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() =>
    readStorage('fiama-wishlist')
  );
  useEffect(() => {
    localStorage.setItem('fiama-wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);
  const addToWishlist = (product) => {
    setWishlistItems((items) =>
      items.some((item) => item.id === product.id)
        ? items
        : [...items, product]
    );
  };
  const removeFromWishlist = (id) => {
    setWishlistItems((items) => items.filter((item) => item.id !== id));
  };
  const isInWishlist = (id) =>
    wishlistItems.some((item) => item.id === id);
  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}
