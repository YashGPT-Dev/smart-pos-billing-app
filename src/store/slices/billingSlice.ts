import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem, Product } from "../../types";

interface BillingState {
  cartItems: CartItem[];
  discountPercentage: number;
}

const initialState: BillingState = {
  cartItems: [],
  discountPercentage: 0,
};

const billingSlice = createSlice({
  name: "billing",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.cartItems.find(
        (item) => item.product.id === action.payload.id,
      );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartItems.push({ product: action.payload, quantity: 1 });
      }
    },
    incrementQuantity: (state, action: PayloadAction<string>) => {
      const item = state.cartItems.find(
        (item) => item.product.id === action.payload,
      );
      if (item) item.quantity += 1;
    },
    decrementQuantity: (state, action: PayloadAction<string>) => {
      const item = state.cartItems.find(
        (item) => item.product.id === action.payload,
      );
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.cartItems = state.cartItems.filter(
            (i) => i.product.id !== action.payload,
          );
        }
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.product.id !== action.payload,
      );
    },
    applyDiscount: (state, action: PayloadAction<number>) => {
      state.discountPercentage = action.payload;
    },
    clearCart: (state) => {
      state.cartItems = [];
      state.discountPercentage = 0;
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  applyDiscount,
  clearCart,
} = billingSlice.actions;
export default billingSlice.reducer;
