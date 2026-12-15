import { createSlice, nanoid } from "@reduxjs/toolkit";
const slice = createSlice({
  name: "orders",
  initialState: { items: [] },
  reducers: {
    setOrders: (state, action) => {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    addOrderFromApi: (state, action) => {
      const incomingOrder = action.payload;
      if (!incomingOrder?.id) return;
      const alreadyExists = state.items.some(
        (item) => String(item.id) === String(incomingOrder.id),
      );
      if (!alreadyExists) {
        state.items.unshift(incomingOrder);
      }
    },
    createOrder: {
      reducer: (state, action) => {
        state.items.unshift(action.payload);
      },
      prepare(order) {
        return {
          payload: {
            ...order,
            id: nanoid(),
            createdAt: new Date().toISOString(),
            status: "Processing",
          },
        };
      },
    },
    updateOrderStatus: (state, action) => {
      const { id, email, status } = action.payload;
      const order = state.items.find(
        (item) =>
          item.id === id &&
          String(item.customer?.email || item.email || "").trim().toLowerCase() ===
            String(email || "").trim().toLowerCase(),
      );
      if (order && order.status === "Processing" && status === "Cancelled") {
        order.status = status;
        order.updatedAt = new Date().toISOString();
      }
    },
    adminUpdateOrderStatus: (state, action) => {
      const { id, status } = action.payload;
      const allowedStatuses = [
        "Processing",
        "Paid",
        "Shipped",
        "Delivered",
        "Cancelled",
      ];
      if (!allowedStatuses.includes(status)) return;
      const order = state.items.find((item) => item.id === id);
      if (order) {
        order.status = status;
        order.updatedAt = new Date().toISOString();
      }
    },
    deleteOrdersByEmail: (state, action) => {
      const email = String(action.payload || "").trim().toLowerCase();
      if (!email) return;
      state.items = state.items.filter((item) => {
        const ownerEmail = String(
          item.customer?.email || item.email || "",
        )
          .trim()
          .toLowerCase();
        return ownerEmail !== email;
      });
    },
    deleteOrder: (state, action) => {
      const { id, email } = action.payload;
      const order = state.items.find(
        (item) =>
          item.id === id &&
          String(item.customer?.email || item.email || "").trim().toLowerCase() ===
            String(email || "").trim().toLowerCase(),
      );
      if (order && order.status === "Cancelled") {
        state.items = state.items.filter((item) => item.id !== id);
      }
    },
  },
});
export const { createOrder, setOrders, addOrderFromApi, updateOrderStatus, deleteOrder, deleteOrdersByEmail, adminUpdateOrderStatus } = slice.actions;
export default slice.reducer;




