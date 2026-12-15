import { STORAGE_KEYS } from "../../config/storageKeys";

// Browser storage is intentionally limited to the signed-in session.
// Cart, wishlist, compare, orders and account data must come from MockAPI.
export const readSessionUser = () => {
  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || "null",
    );
  } catch {
    return null;
  }
};

export const saveSessionUser = (user) => {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
};
