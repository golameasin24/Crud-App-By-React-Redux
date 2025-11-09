import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-sky-600 to-blue-700 shadow-lg py-4 px-8">
      <ul className="flex justify-center items-center gap-8 text-white font-semibold">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition duration-300 ${
                isActive
                  ? "bg-white text-sky-600 shadow-md"
                  : "hover:bg-sky-500 hover:shadow-md"
              }`
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/show-book"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition duration-300 ${
                isActive
                  ? "bg-white text-sky-600 shadow-md"
                  : "hover:bg-sky-500 hover:shadow-md"
              }`
            }
          >
            Show Books
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/add-book"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition duration-300 ${
                isActive
                  ? "bg-white text-sky-600 shadow-md"
                  : "hover:bg-sky-500 hover:shadow-md"
              }`
            }
          >
            Add Books
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
