import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addBooks } from "./BooksSlice";
import {  useNavigate } from "react-router-dom";

const AddBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const dispatch = useDispatch ()
  const navigate= useNavigate();

  const numberOfBooks = useSelector((state) => state.books.book.length)

  const handleSubmit = (e) => {
    e.preventDefault();
   const book = {id: numberOfBooks + 1, title, author}
   dispatch (addBooks(book))
   navigate ("/show-book", {replace: true})
    setTitle("");
    setAuthor("");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-sky-100 via-white to-sky-200">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-sky-100 hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-3xl font-bold text-center text-sky-600 mb-6 tracking-wide">
          📚 Add a New Book
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title Field */}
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

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 mt-4 bg-sky-500 text-white font-semibold rounded-lg hover:bg-sky-600 active:bg-sky-700 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Add Book
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Keep your favorite books organized ✨
        </p>
      </div>
    </div>
  );
};

export default AddBook;
