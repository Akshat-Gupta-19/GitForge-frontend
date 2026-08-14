import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  return (
    <nav className="main-navbar">
      <Link to="/">
        <div>
          <img
            src="../../public/image.png"
            alt="GitForge Logo"
            style={{ width: "12%", height: "100%" }}
          />
        </div>
      </Link>

      <div>
        <Link to="/create">
          <p>Create a Repository</p>
        </Link>

        <Link to="/profile">
          <p>Profile</p>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;