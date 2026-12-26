import { createSlice } from "@reduxjs/toolkit";

const auth2 = createSlice({
    name:'auth2',
    initialState:{token:{}, isLoggedIn:true},
    reducers:{
        login:(state, action)=>{
            state.token.accessToken = action.payload.token.accessToken;
            state.token.refreshToken = action.payload.token.refreshToken;
            state.token.isLoggedIn = action.payload.isLoggedIn;
        },
        logout:(state)=>{
            state = {};
        }
    }
});
export const {login, logout} = auth2.actions;
export const auth2Reducer = auth2.reducer;