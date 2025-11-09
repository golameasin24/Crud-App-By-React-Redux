import { createSlice } from "@reduxjs/toolkit"

const initialState = {

    book: [

        {id: 1, title: "Love Banglades", author: "Anisul islam"},
        {id: 2, title: "Bangladesi", author: "Anisul islam"}
    ]
}

const bookSlice = createSlice ({

    name: "books",
     initialState,
    reducers: {

        showBooks: (state) => state,

        
        addBooks: (state,action) =>{
            state.book.push(action.payload)

        },
        deleteBook: (state,action) =>{
            const id = action.payload
            state.book = state.book.filter ((book)=> book.id !== id)

        },

         updateBook: (state,action) =>{
            const {id,title, author} = action.payload
           const isBookExist= state.book.filter ((book)=> book.id === id)
           if(isBookExist){
            isBookExist[0].title = title;
            isBookExist[0].author = author;
           }

        }
    }
})


export const {showBooks,addBooks ,deleteBook,updateBook}= bookSlice.actions;
  
export default bookSlice.reducer;