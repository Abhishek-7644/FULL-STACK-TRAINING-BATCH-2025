import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { catalogApi, EXTERNAL_API_ENDPOINTS } from "../../config/api";

// Available colors for Shop sidebar
const colorPalette = ["pink", "green", "purple", "white", "red", "yellow"];

// Detect color from existing product information.
// If API does not provide a color, assign a stable demo filter color.
const getProductColor = (product, index = 0) => {
  const existingColor =
    product.color ||
    product.attributes?.color ||
    product.variants?.find((variant) => variant.color)?.color;

  if (existingColor) {
    return String(existingColor).trim().toLowerCase();
  }

  const text = `${product.title || ""} ${
    product.description || ""
  }`.toLowerCase();

  const detectedColors = ["pink", "green", "purple", "white", "red", "yellow"];

  const detectedColor = detectedColors.find((color) => text.includes(color));

  if (detectedColor) {
    return detectedColor;
  }

  const numericId = Number(product.id);

  const stableIndex = Number.isFinite(numericId) ? Math.abs(numericId) : index;

  return colorPalette[stableIndex % colorPalette.length];
};

// Normalize products without changing their existing data or images
const prepareProducts = (products) => {
  return products.map((product, index) => ({
    ...product,
    color: getProductColor(product, index),
    thumbnail: product.thumbnail || product.images?.[0] || "",
    images: product.images?.length
      ? product.images
      : product.thumbnail
        ? [product.thumbnail]
        : [],
    category: product.category || "uncategorized",
  }));
};

// Fetch products
export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  try {
    const { data } = await catalogApi.get(EXTERNAL_API_ENDPOINTS.products, {
      timeout: 15000,
    });

    if (!Array.isArray(data.products) || !data.products.length) {
      throw new Error("Invalid or empty product API response");
    }

    const products = prepareProducts(data.products);

    return {
      items: products,
      total: data.total ?? products.length,
      source: "api",
      warning: null,
    };
  } catch (error) {
    throw new Error(error?.message || "Product API is unavailable.");
  }
});

// Product Slice
const productSlice = createSlice({
  name: "products",

  initialState: {
    items: [],
    total: 0,
    status: "idle",
    error: null,
    source: null,
    warning: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.source = action.payload.source;
        state.warning = action.payload.warning;
        state.error = null;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Product loading failed";
      });
  },
});

export default productSlice.reducer;
