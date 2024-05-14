import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/product/productSlice"; //we can name it what ever we want because it's default

const store = configureStore({
  reducer: {
    product: productReducer,
  },
});

export default store;
