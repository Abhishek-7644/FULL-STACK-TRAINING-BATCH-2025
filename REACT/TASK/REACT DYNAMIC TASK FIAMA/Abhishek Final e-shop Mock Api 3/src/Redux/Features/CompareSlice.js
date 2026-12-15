import { createSlice } from "@reduxjs/toolkit";
const compareSlice = createSlice({
  name: "compare",
  initialState: { items: [] },
  reducers: {
    replaceCompareItems: (s, a) => { s.items = Array.isArray(a.payload) ? a.payload.slice(0, 4) : []; },
    addToCompare: (state, action) => {
      const product = action.payload;
      if (!state.items.some((item) => item.id === product.id)) {
        if (state.items.length < 4) {
          state.items.push(product);
        }
      }
    },
    removeFromCompare: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearCompare: (state) => {
      state.items = [];
    },
  },
});
export const { replaceCompareItems, addToCompare, removeFromCompare, clearCompare } =
  compareSlice.actions;
export default compareSlice.reducer;
