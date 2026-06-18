import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  SettingsState,
  StoreSettings,
  BillingSettings,
  ReceiptSettings,
} from "../../types";

const initialState: SettingsState = {
  store: {
    storeName: "My POS Store",
    storeAddress: "123 Tech Street",
    phoneNumber: "9876543210",
  },
  billing: { gstEnabled: true, gstPercentage: 5, currencySymbol: "₹" },
  receipt: {
    footerMessage: "Thank You for shopping with us!",
    autoPrint: false,
  },
  loading: true,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    updateStoreSettings: (state, action: PayloadAction<StoreSettings>) => {
      state.store = action.payload;
    },
    updateBillingSettings: (state, action: PayloadAction<BillingSettings>) => {
      state.billing = action.payload;
    },
    updateReceiptSettings: (state, action: PayloadAction<ReceiptSettings>) => {
      state.receipt = action.payload;
    },
    loadPersistedSettings: (
      state,
      action: PayloadAction<Omit<SettingsState, "loading">>,
    ) => {
      state.store = action.payload.store;
      state.billing = action.payload.billing;
      state.receipt = action.payload.receipt;
      // state.loading preserves its current memory runtime state perfectly
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const {
  updateStoreSettings,
  updateBillingSettings,
  updateReceiptSettings,
  loadPersistedSettings,
  setLoading,
} = settingsSlice.actions;

export default settingsSlice.reducer;
