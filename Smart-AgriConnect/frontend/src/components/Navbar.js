import React from 'react';
import { Link } from 'react-router-dom';
import "../css/nav.css"; 

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h2>HR Management</h2>
      </div>
      <ul className="navbar-links"> 
        <li><Link to="/" className="nav-link">Dashboard</Link></li>
        <li><Link to="/employeelist" className="nav-link">Employees</Link></li>
        <li><Link to="/attendancelist" className="nav-link">Attendance</Link></li>
        <li><Link to="/taskslist" className="nav-link">Tasks</Link></li>
        <li><Link to='/logout' className="link-btn">Logout</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
