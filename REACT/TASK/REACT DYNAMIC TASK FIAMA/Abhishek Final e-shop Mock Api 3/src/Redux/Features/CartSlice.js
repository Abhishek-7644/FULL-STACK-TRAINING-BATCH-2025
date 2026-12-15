import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    replaceCartItems: (s, a) => { s.items = Array.isArray(a.payload) ? a.payload : []; },
    addToCart: (s, a) => {
      const p = a.payload;
      const parsedStock = Number(p.stock);
      const stock =
        p.stock === undefined ||
        p.stock === null ||
        !Number.isFinite(parsedStock)
          ? Infinity
          : Math.max(0, parsedStock);
      if (stock === 0) return;
      const requested = Math.max(1, Number(p.quantity || 1));
      const found = s.items.find((x) => x.id === p.id);
      if (found) {
        found.quantity = Math.min(stock, found.quantity + requested);
      } else {
        s.items.push({ ...p, quantity: Math.min(stock, requested) });
      }
    },
    removeFromCart: (s, a) => {
      s.items = s.items.filter((x) => x.id !== a.payload);
    },
    setQuantity: (s, a) => {
      const item = s.items.find((x) => x.id === a.payload.id);
      if (item) {
        const stock =
          item.stock === undefined ||
          item.stock === null ||
          Number(item.stock) <= 0
            ? Infinity
            : Number(item.stock);
        item.quantity = Math.min(
          stock,
          Math.max(1, Number(a.payload.quantity) || 1),
        );
      }
    },
    clearCart: (s) => {
      s.items = [];
    },
  },
});
export const { replaceCartItems, addToCart, removeFromCart, setQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
