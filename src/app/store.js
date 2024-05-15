import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/product/productSlice"; //we can name it what ever we want because it's default
import cartReducer from "../features/cart/cartSlice";

const store = configureStore({
  reducer: {
    product: productReducer,
    cart: cartReducer,
  },
});

export default store;
