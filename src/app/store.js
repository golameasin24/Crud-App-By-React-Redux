import { configureStore } from '@reduxjs/toolkit'
import bookReducer from "../features/book/BooksSlice"

export const store = configureStore({
  reducer: {

       books : bookReducer,
       
  },
})
