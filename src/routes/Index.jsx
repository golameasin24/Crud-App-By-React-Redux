import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import Error from '../pages/Error';
import Navbar from '../layouts/Navbar';
import BooksView from '../features/book/BooksView';
import AddBook from '../features/book/AddBook';
import EditBooks from '../features/book/EditBooks';



function Index() {
  return (
    <div>
            <BrowserRouter>
               <Navbar/>
                        <main>
                            <Routes>
                                <Route path='/'  element = {<Home/>}/>
                                <Route path='/show-book'  element = {<BooksView/>}/>
                                <Route path='/edit-book'  element = {<EditBooks/>}/>
                                <Route path='/add-book'  element = {<AddBook/>}/>
                                <Route path='*'  element = {<Error/>}/>
                            </Routes>
                        </main>
            </BrowserRouter>
    </div>
);
}

export default Index;
    