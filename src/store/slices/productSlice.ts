import { createSlice } from "@reduxjs/toolkit";
import { Product } from "../../types";

interface ProductState {
  products: Product[];
}

const initialState: ProductState = {
  products: [
    { id: "1", name: "Coffee", price: 50 },
    { id: "2", name: "Tea", price: 20 },
    { id: "3", name: "Burger", price: 120 },
    { id: "4", name: "Pizza", price: 250 },
  ],
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export default productSlice.reducer;
