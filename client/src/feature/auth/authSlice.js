import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

let userExist = JSON.parse(localStorage.getItem('user'))

const authSlice = createSlice({
    name : "auth",
    initialState : {
        user : userExist || null,
        isLoading : false,
        isSuccess : false,
        isError : false,
        message : ""
    },
    reducers : {},
    extraReducers : builder =>{
         builder .addCase(registerUser.pending , (state , action)=>{
            state.isLoading = true
            state.isSuccess = false
            state.isError = false
           
         })
         .addCase(registerUser.fulfilled , (state , action)=>{
            state.isLoading = false
            state.isSuccess = true
            state.user = action.payload
            state.isError = false
          
           
         })
         .addCase(registerUser.rejected , (state , action)=>{
            state.isLoading = false
            state.isSuccess = false
            state.isError = true
            state.message = action.payload
           
         })
         .addCase(loginUser.pending , (state , action)=>{
            state.isLoading = true
            state.isSuccess = false
            state.isError = false
           
         })
         .addCase(loginUser.fulfilled , (state , action)=>{
            state.isLoading = false
            state.isSuccess = true
            state.user = action.payload
            state.isError = false
          
           
         })
         .addCase(loginUser.rejected , (state , action)=>{
            state.isLoading = false
            state.isSuccess = false
            state.isError = true
            state.message = action.payload
           
         })
         .addCase(logoutUser.fulfilled , (state , action)=>{
            state.isLoading = false
            state.isSuccess = false
            state.isError = false
           state.user = ""
           state.message = ""
           
         })
         
    }
})

export default authSlice.reducer


export const registerUser = createAsyncThunk("AUTH/REGISTER" , async(formData , thunkAPI)=>{
   try {
     const response = await axios.post("http://localhost:8080/api/auth/register" , formData)
    localStorage.setItem('user' , JSON.stringify(response.data))
    // console.log(response.data);
    return response.data
    
   } catch (error) {
     const message = error.response.data.message
     return thunkAPI.rejectWithValue(message)
   }
})

export const loginUser = createAsyncThunk("AUTH/LOGIN" , async(formData , thunkAPI)=>{
   try {
     const response = await axios.post("http://localhost:8080/api/auth/login" , formData)
    localStorage.setItem('user' , JSON.stringify(response.data))
   //  console.log(response.data);
    return response.data
    
   } catch (error) {
     const message = error.response.data.message
     return thunkAPI.rejectWithValue(message)
   }
})

export const logoutUser = createAsyncThunk("AUTH/LOGOUT" , async()=>{
    localStorage.removeItem('user')
})