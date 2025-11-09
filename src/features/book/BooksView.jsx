import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteBook } from './BooksSlice';
import { Link } from 'react-router-dom';

const BooksView = () => {
  const books = useSelector((state) => state.books.book);
  const dispatch = useDispatch ()
  const handleDelete = (id) => {

    dispatch(deleteBook (id))
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-center mb-4">List of Books</h2>

      <table className="table-auto mx-auto border-collapse border border-sky-500">
        <thead>
          <tr>
            <th className="border p-4 border-sky-500">ID</th>
            <th className="border p-4 border-sky-500">Title</th>
            <th className="border p-4 border-sky-500">Author</th>
            <th className="border p-4 border-sky-500">Action</th>
          </tr>
        </thead>
        <tbody>
          {books &&
            books.map((book) => {
              const { id, title, author } = book;

              return (
                <tr key={id}>
                  <td className="border p-4 border-sky-500">{id}</td>
                  <td className="border p-4 border-sky-500">{title}</td>
                  <td className="border p-4 border-sky-500">{author}</td>
                  <td className="border p-4 border-sky-500 space-x-2">
                    <button onClick={()=> {handleDelete (id)}} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                    <Link to="/edit-book" state = {{id,title,author}}>
                       <button className="bg-blue-500 text-white px-2 py-1 rounded">Edit</button>
                    </Link>
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
};

export default BooksView;
