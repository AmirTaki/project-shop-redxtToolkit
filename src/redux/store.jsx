import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./Cartslice";
import proudctSlice from "./ProductSlice";

const store = configureStore({
    reducer: {
        catrs: cartSlice.reducer,
        products: proudctSlice.reducer
    }
})

export default store;