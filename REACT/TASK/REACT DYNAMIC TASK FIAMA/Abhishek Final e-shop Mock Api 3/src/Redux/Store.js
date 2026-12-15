import { configureStore, createListenerMiddleware } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer";
import { setUser, logout } from "./Features/AuthSlice";
import { replaceCartItems } from "./Features/CartSlice";
import { replaceWishlistItems } from "./Features/WishlistSlice";
import { replaceCompareItems } from "./Features/CompareSlice";
import { setOrders } from "./Features/OrderSlice";
import { accountDataService } from "../services/accountDataService";
import { orderService } from "../services/orderService";
import { STORAGE_KEYS } from "../config/storageKeys";

const readSessionUser = () => {
  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || "null",
    );
  } catch {
    return null;
  }
};
const listener = createListenerMiddleware();
let accountLoadVersion = 0;
let saveQueue = Promise.resolve();

listener.startListening({
  actionCreator: setUser,
  effect: async (action, apiListener) => {
    const user = action.payload;
    const version = ++accountLoadVersion;
    if (!user?.id || user.role === "admin") return;
    try {
      // Login/registration only loads existing account data.
      // It must never create an empty myaccountdata record.
      const account = await accountDataService.getByUser(user);
      const orders = await orderService.getOrdersByUserId(user.id);
      if (version !== accountLoadVersion) return;
      apiListener.dispatch(replaceCartItems(account?.cart ?? []));
      apiListener.dispatch(replaceWishlistItems(account?.wishList ?? []));
      apiListener.dispatch(replaceCompareItems(account?.compare ?? []));
      apiListener.dispatch(setOrders(orders));
    } catch (error) {
      console.error("Account data could not be loaded from MockAPI:", error);
    }
  },
});

const shoppingActionTypes = new Set([
  "cart/addToCart",
  "cart/removeFromCart",
  "cart/setQuantity",
  "cart/clearCart",
  "wishlist/addToWishlist",
  "wishlist/removeFromWishlist",
  "wishlist/clearWishlist",
  "compare/addToCompare",
  "compare/removeFromCompare",
  "compare/clearCompare",
]);
listener.startListening({
  predicate: (action) => shoppingActionTypes.has(action.type),
  effect: async (_, apiListener) => {
    const user = apiListener.getState().auth.user;
    if (!user?.id || user.role === "admin") return;
    const state = apiListener.getState();
    const snapshot = {
      cart: state.cart.items,
      wishlist: state.wishlist.items,
      compare: state.compare.items,
    };
    saveQueue = saveQueue
      .catch(() => undefined)
      .then(() => accountDataService.save(user, snapshot));
    try {
      await saveQueue;
    } catch (error) {
      console.error("Shopping data could not be saved to MockAPI:", error);
    }
  },
});

listener.startListening({
  actionCreator: logout,
  effect: () => {
    accountLoadVersion += 1;
  },
});

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: { auth: { user: readSessionUser() } },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listener.middleware),
});

// Rehydrate the signed-in customer's account data from MockAPI on a page refresh.
// The session user is only a lightweight login session; shopping data is never read from localStorage.
if (store.getState().auth.user?.id) {
  store.dispatch(setUser(store.getState().auth.user));
}

store.subscribe(() => {
  const user = store.getState().auth.user;
  try {
    if (user)
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  } catch (error) {
    console.warn("Session storage is unavailable:", error);
  }
});

