import { createSlice } from "@reduxjs/toolkit";

const authRec = createSlice({
    name:   'auth',
    initialState:{token:{}, isLoggedIn:false},
    reducers:{
        login:(state, action)=>{
            state.token.accessToken = action.payload.token.accessToken;
            state.token.refreshToken= action.payload.token.refreshToken;
            state.token.name        = action.payload.token.name;
            state.isLoggedIn        = true;
        },
        logout:(state)=>{
            state.token = {};
            state.isLoggedIn = false;
        }
    }
});
export const {login, logout} = authRec.actions;
export const authReducer = authRec.reducer;