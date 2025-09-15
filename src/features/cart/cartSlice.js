import { createSlice } from "@reduxjs/toolkit";
import { loadCartFromCookies, saveCartToCookies } from "../../utils/cookies";


const initialState = loadCartFromCookies() || {
  items: [],
  totalQty: 0,
  totalPrice: 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);

      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...item, qty: 1 });
      }
      state.totalQty += 1;
      state.totalPrice += item.price;
      saveCartToCookies(state);
    },
    increaseQty: (state, action) => {
      const item = action.payload;
      const increaseItem = state.items.find((i) => i.id === item.id);

      if (increaseItem) {
        increaseItem.qty += 1;
        state.totalQty += 1;
        state.totalPrice += increaseItem.price;
      }
      saveCartToCookies(state);
    },
    decreaseQty: (state, action) => {
      const item = action.payload;
      const decreaseItem = state.items.find((i) => i.id === item.id);

      if (decreaseItem && decreaseItem.qty > 1) {
        decreaseItem.qty -= 1;
        state.totalQty -= 1;
        state.totalPrice -= decreaseItem.price;
      }
      saveCartToCookies(state);
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      const removeItem = state.items.find((i) => i.id === id);
      if (removeItem) {
        state.totalQty -= removeItem.qty;
        state.totalPrice -= removeItem.price * removeItem.qty;
        state.items = state.items.filter((i) => i.id !== id);
      }
      saveCartToCookies(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.totalQty= 0;
      state.totalPrice = 0;
       saveCartToCookies(state);
    },
  },
});

export const { addToCart, increaseQty, decreaseQty, removeFromCart , clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
