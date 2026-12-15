import { createSlice } from "@reduxjs/toolkit";

const couponSlice = createSlice({
  name: "coupon",
  initialState: { code: "", discountPercent: 0 },
  reducers: {
    applyCoupon: (state, action) => {
      state.code = String(action.payload.code || "")
        .trim()
        .toUpperCase();
      state.discountPercent = Math.min(
        10,
        Math.max(1, Number(action.payload.discountPercent) || 0),
      );
    },
    clearCoupon: (state) => {
      state.code = "";
      state.discountPercent = 0;
    },
  },
});

export const { applyCoupon, clearCoupon } = couponSlice.actions;
export default couponSlice.reducer;
