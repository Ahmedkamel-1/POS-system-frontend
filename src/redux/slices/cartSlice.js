import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    additems: (state, action) => {
      const incomingItem = action.payload;

      const existingItem = state.find((item) => item.id === incomingItem.id);

      if (existingItem) {
        // المنتج موجود → نزود الكمية
        existingItem.quantity += incomingItem.quantity;
        existingItem.price =
          existingItem.quantity * existingItem.pricePerQuantity;
      } else {
        // المنتج مش موجود → نضيفه جديد
        state.push(incomingItem);
      }
    },

    removeitem: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
    removeAllitems: (state) => {
      return [];
    },
  },
});

export const getTotalPrice = (state) =>
  state.cart.reduce((total, item) => total + item.price, 0);
export const { additems, removeitem, removeAllitems } = cartSlice.actions;
export default cartSlice.reducer;
