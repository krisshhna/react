import { createSlice, current } from "@reduxjs/toolkit";

const cartRec = createSlice({
    name:   'cart',
    initialState:{items:{}, likes:{}},
    reducers:{
        createCart: (state, action)=>{
            let product = action.payload.items;
            state.items = product;
        },
        clearCart:  (state)=>{state.items = {}},
        likItem:    (state, action)=>{},
    }
});
export const {createCart, clearCart, likItem} = cartRec.actions;
export const cartReducer = cartRec.reducer;