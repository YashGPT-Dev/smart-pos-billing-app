import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "./index";
import { calculateTotals } from "../utils/calculations";

export const selectCartItems = (state: RootState) => state.billing.cartItems;
export const selectDiscountPercentage = (state: RootState) =>
  state.billing.discountPercentage;
export const selectBillingConfig = (state: RootState) => state.settings.billing;

export const selectBillingTotals = createSelector(
  [selectCartItems, selectDiscountPercentage, selectBillingConfig],
  (cartItems, discountPercentage, billingConfig) => {
    return calculateTotals(cartItems, discountPercentage, billingConfig);
  },
);
