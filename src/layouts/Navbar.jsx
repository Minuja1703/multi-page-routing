import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const activeClass = "underline text-lg";
  const normalClass = "";

  return (
    <nav className="sticky top-0 z-50 bg-[oklch(58.8%_0.158_241.966)] shadow-xl">
      <div className="flex justify-between p-3 text-white">
        <h1 className="text-xl md:text-4xl font-bold">User Book</h1>
        <ul className="flex gap-10 items-center font-semibold">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? activeClass : normalClass
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="about"
              className={({ isActive }) =>
                isActive ? activeClass : normalClass
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/users"
              className={({ isActive }) =>
                isActive ? activeClass : normalClass
              }
            >
              Users
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
