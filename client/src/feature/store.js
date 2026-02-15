
import { configureStore } from '@reduxjs/toolkit'
import auth from './auth/authSlice'
import task from './task/taskSlice'

const store = configureStore({
    reducer :{
         auth , task
    }
})

export default store