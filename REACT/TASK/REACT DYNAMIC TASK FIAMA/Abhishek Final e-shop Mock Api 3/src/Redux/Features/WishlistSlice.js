import { createSlice } from "@reduxjs/toolkit";
const slice = createSlice({
  name: "wishlist",
  initialState: { items: [] },
  reducers: {
    replaceWishlistItems: (s, a) => { s.items = Array.isArray(a.payload) ? a.payload : []; },
    addToWishlist: (s, a) => {
      if (!s.items.some((x) => x.id === a.payload.id)) s.items.push(a.payload);
    },
    removeFromWishlist: (s, a) => {
      s.items = s.items.filter((x) => x.id !== a.payload);
    },
    clearWishlist: (s) => {
      s.items = [];
    },
  },
});
export const { replaceWishlistItems, addToWishlist, removeFromWishlist, clearWishlist } =
  slice.actions;
export default slice.reducer;
