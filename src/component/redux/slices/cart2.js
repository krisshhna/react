import { createSlice } from "@reduxjs/toolkit";

const cart2 = createSlice({
    name:'cart2',
    initialState:{items:{}},
    reducers:{
        addCart:(state, action)=>{
            state.items = action.payload.items;
        },
        clrCart:(state)=>{state = {}},
    }
});
export const {addCart, clrCart} = cart2.actions;
export const cart2Reducer = cart2.reducer;