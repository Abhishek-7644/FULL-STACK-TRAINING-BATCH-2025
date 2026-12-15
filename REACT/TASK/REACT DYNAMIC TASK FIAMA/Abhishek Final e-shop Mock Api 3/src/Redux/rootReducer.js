import { combineReducers } from "@reduxjs/toolkit";
import cartReducer from "./Features/CartSlice";
import wishlistReducer from "./Features/WishlistSlice";
import productReducer from "./Features/ProductSlice";
import authReducer from "./Features/AuthSlice";
import orderReducer from "./Features/OrderSlice";
import shopFiltersReducer from "./Features/ShopFilterSlice";
import compareReducer from "./Features/CompareSlice";
import categoryReducer from "./Features/CategorySlice";
import couponReducer from "./Features/CouponSlice";

const appReducer = combineReducers({
  cart: cartReducer,
  wishlist: wishlistReducer,
  compare: compareReducer,
  products: productReducer,
  categories: categoryReducer,
  coupon: couponReducer,
  auth: authReducer,
  orders: orderReducer,
  shopFilters: shopFiltersReducer,
});

const rootReducer = (state, action) => {
  const nextState = appReducer(state, action);
  const previousUserId = state?.auth?.user?.id ?? null;
  const nextUserId = nextState.auth.user?.id ?? null;

  // Never hydrate one customer's shopping data from another customer's browser storage.
  // The account listener loads the correct data from MockAPI after authentication.
  if (previousUserId !== nextUserId) {
    return {
      ...nextState,
      cart: { ...nextState.cart, items: [] },
      wishlist: { ...nextState.wishlist, items: [] },
      compare: { ...nextState.compare, items: [] },
      orders: { ...nextState.orders, items: [] },
      coupon: { code: "", discountPercent: 0 },
    };
  }
  return nextState;
};

export default rootReducer;
