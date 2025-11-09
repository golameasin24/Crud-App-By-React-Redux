import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { updateBook } from './BooksSlice';

function EditBooks() {
   
  const location = useLocation ()
  const dispatch = useDispatch ()
  const navigate = useNavigate ()
const [id] = useState (location.state.id)
const [title,setTitle] = useState (location.state.title)
const [author,setAuthor] = useState (location.state.author)

  const handleSubmit = (e) => {
  e.preventDefault ();

  dispatch (updateBook (  {id,author,title}));
  navigate ("/show-book", {replace: true})

  }
  console.log(location);
  return (
    <div>
      EditBooks
      <form onSubmit={handleSubmit}> 
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Book Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter book title"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-400 transition duration-200 outline-none"
              required
            />
          </div>

          {/* Author Field */}
           <div>
            <label
              htmlFor="author"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Author
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Enter author's name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-400 transition duration-200 outline-none"
              required
            />
          </div> 
          <button type='submit'>Update Book</button>
      </form>
    </div>
  );
}

export default EditBooks;
