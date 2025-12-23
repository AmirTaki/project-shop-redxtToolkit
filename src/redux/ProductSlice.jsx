import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchproduct = createAsyncThunk('proudcts/fetchProusct', 
    () => {
        return fetch('https://fakestoreapi.com/products')
            .then((response) => response.json())
            .catch((err) => {throw err})
    }
)



const proudctSlice = createSlice({
    name: "products",
    initialState : {
        data: [],
        status: ''
    },
    reducers: {},
    extraReducers : (builder) => {
        builder
            .addCase(fetchproduct.pending, (state, action) => {
                state.status = 'LOADING'
                state.data = []
            })
            .addCase(fetchproduct.fulfilled, (state, action) => {
                state.status = "SUCCESS"
                state.data = action.payload
            })
            .addCase(fetchproduct.rejected, (state, action) => {
                state.status = 'ERROR'
                state.data = []
            })
            
    }
})

export default  proudctSlice;