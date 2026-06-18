import { configureStore } from "@reduxjs/toolkit";
import settingsReducer from "./slices/settingsSlice"; // Clear plural reference matching filename
import billingReducer from "./slices/billingSlice";
import invoiceReducer from "./slices/invoiceSlice";
import productReducer from "./slices/productSlice";

export const store = configureStore({
  reducer: {
    settings: settingsReducer,
    billing: billingReducer,
    invoices: invoiceReducer,
    products: productReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
