import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  orderid: "",
  customerName: "",
  customerPhone: "",
  guests: 0,
  table: null,
};

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    setCustomer: (state, action) => {
      const { name, phone, guests } = action.payload;
      state.orderid = `${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 5)}`;
      state.customerName = name;
      state.customerPhone = phone;
      state.guests = guests;
    },
    removeCustomer: (state) => {
      state.customerName = "";
      state.customerPhone = "";
      state.guests = 0;
      state.table = false;
    },
    updatetable: (state, action) => {
      state.table = action.payload.table;
    },
  },
});

export const { setCustomer, removeCustomer, updatetable } =
  customerSlice.actions;

export default customerSlice.reducer;
