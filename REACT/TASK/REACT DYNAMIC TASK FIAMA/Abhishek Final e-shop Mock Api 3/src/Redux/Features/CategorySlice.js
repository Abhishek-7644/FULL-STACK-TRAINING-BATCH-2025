import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { catalogApi, EXTERNAL_API_ENDPOINTS } from "../../config/api";
export const fetchCategories = createAsyncThunk(
  "categories/fetch",
  async () => {
    try {
      const { data } = await catalogApi.get(EXTERNAL_API_ENDPOINTS.categories, {
        timeout: 15000,
      });
      if (!Array.isArray(data) || !data.length) {
        throw new Error("Invalid or empty category API response");
      }
      const categories = data
        .map((category) =>
          typeof category === "string"
            ? category
            : category?.slug || category?.name || "",
        )
        .filter(Boolean);
      if (!categories.length) {
        throw new Error("No categories found");
      }
      return [...new Set(categories)].sort((a, b) => a.localeCompare(b));
    } catch (error) {
      throw new Error(error?.message || "Category API is unavailable.");
    }
  },
);
const categorySlice = createSlice({
  name: "categories",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Category loading failed";
      });
  },
});
export default categorySlice.reducer;
