import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  category: "all",
  sort: "featured",
  maxPrice: 200,
  page: 1,
  search: "",
};
const shopFilterSlice = createSlice({
  name: "shopFilters",
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
      state.page = 1;
    },
    setSort: (state, action) => {
      state.sort = action.payload;
      state.page = 1;
    },
    setMaxPrice: (state, action) => {
      state.maxPrice = action.payload;
      state.page = 1;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
      state.page = 1;
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
    resetShopFilters: () => initialState,
  },
});
export const {
  setCategory,
  setSort,
  setMaxPrice,
  setSearch,
  setPage,
  resetShopFilters,
} = shopFilterSlice.actions;
export default shopFilterSlice.reducer;
