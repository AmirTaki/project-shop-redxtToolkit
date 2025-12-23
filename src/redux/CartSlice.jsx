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
        },
        
        changeQuantity: (state, action) =>{
            let {id, change} = action.payload    
            let item = state.find((item) => item.id === id)
            item.quantity += change
        },

        clearCart: (state, action) => []        
    }
})
export default cartSlice;

// https://www.youtube.com/watch?v=03DUNtoRoH4&list=PLBWTGJo8tIVjP0VY9GXNUzI49lCEDhkw0&index=22  29:20