import React from "react";
import "../Navbar.css";
import {NavLink} from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="navbar-logo">CRUD App</h2>

      <ul className="nav-links">
        <li><NavLink to='/'>Home</NavLink></li>
        <li><NavLink to="/userdata">UserData</NavLink></li>
       
       
      </ul>

      
    </nav>
  );
};

export default Navbar;
