import { createSlice } from "@reduxjs/toolkit";

const cartSlice =  createSlice({
    name: "carts",
    initialState : [],
    reducers : {
        add: (state, action) => {
            const item =  state.find((item) => item.id === action.payload.id) 
            
            let newProductCart = {...action.payload, quantity: 1}
            
            item ? item.quantity += 1 : state.push(newProductCart)
        },

        remove: (state, action) => {
            return state.filter((item) => item.id !== action.payload.id)
        }      
    }
})
export default cartSlice;