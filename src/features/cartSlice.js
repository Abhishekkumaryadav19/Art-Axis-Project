import { createSlice } from "@reduxjs/toolkit";
import { useAuth } from "../context/AuthContext";

const initialState = {
  items: [], // Cart items
  totalQuantity: 0, // Total number of items in the cart
};


const cartSlice = createSlice({
  
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { id } = action.payload;
      const existingItem = state.items.find((item) => item.id === id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      state.totalQuantity += 1;
    },

    removeFromCart: (state, action) => {
      const itemIndex = state.items.findIndex((item) => item.id === action.payload);

      if (itemIndex !== -1) {
        const item = state.items[itemIndex];
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.items.splice(itemIndex, 1);
        }

        state.totalQuantity -= 1;
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
