import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Invoice } from "../../types";

interface InvoiceState {
  invoices: Invoice[];
  currentInvoice: Invoice | null;
}

const initialState: InvoiceState = {
  invoices: [],
  currentInvoice: null,
};

const invoiceSlice = createSlice({
  name: "invoices",
  initialState,
  reducers: {
    addInvoice: (state, action: PayloadAction<Invoice>) => {
      state.invoices.unshift(action.payload); // Most recent orders display first
      state.currentInvoice = action.payload;
    },
    setCurrentInvoice: (state, action: PayloadAction<Invoice>) => {
      state.currentInvoice = action.payload;
    },
    loadPersistedInvoices: (state, action: PayloadAction<Invoice[]>) => {
      state.invoices = action.payload;
    },
  },
});

export const { addInvoice, setCurrentInvoice, loadPersistedInvoices } =
  invoiceSlice.actions;
export default invoiceSlice.reducer;
