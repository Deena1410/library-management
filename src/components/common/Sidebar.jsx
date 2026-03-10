import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaTachometerAlt, FaBook, FaPlusCircle, FaHandHoldingHeart, FaUndoAlt, FaUsers, FaUserCog, FaTasks, FaExclamationTriangle, FaChartBar, FaQuestionCircle, FaBars, FaBookReader } from 'react-icons/fa';

const Sidebar = () => {
  const [isActive, setIsActive] = useState(false);

  const toggleSidebar = () => setIsActive(!isActive);
  const closeSidebar = () => setIsActive(false);

  return (
    <>
      <button className="btn btn-light sidebar-toggler d-lg-none" type="button" onClick={toggleSidebar}>
        <FaBars />
      </button>
      <nav id="sidebar" className={isActive ? 'active' : ''}>
        <div className="sidebar-header">
          <NavLink className="navbar-brand" to="/dashboard" onClick={closeSidebar}>
            <FaBookReader /> LibraryMS
          </NavLink>
        </div>
        <ul className="nav flex-column">
          <li className="nav-item">
            <NavLink className="nav-link" to="/dashboard" onClick={closeSidebar}>
              <FaTachometerAlt /> Dashboard
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/catalog" onClick={closeSidebar}>
              <FaBook /> Book Catalog
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/add-book" onClick={closeSidebar}>
              <FaPlusCircle /> Add New Book
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/borrow" onClick={closeSidebar}>
              <FaHandHoldingHeart /> Borrow Book
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/return" onClick={closeSidebar}>
              <FaUndoAlt /> Return Book
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/students" onClick={closeSidebar}>
              <FaUsers /> Student Records
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/manage-students" onClick={closeSidebar}>
              <FaUserCog /> Manage Students
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/issued" onClick={closeSidebar}>
              <FaTasks /> Issued Books
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/late-returns" onClick={closeSidebar}>
              <FaExclamationTriangle /> Late Returns
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/reports" onClick={closeSidebar}>
              <FaChartBar /> Reports
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/faq" onClick={closeSidebar}>
              <FaQuestionCircle /> FAQ/Help
            </NavLink>
          </li>
        </ul>
        <div className="user-panel mt-auto p-3">
          <button className="btn btn-outline-light btn-sm w-100 mb-2">Login</button>
          <button className="btn btn-primary btn-sm w-100">Sign Up</button>
        </div>
      </nav>
      {isActive && <div className="sidebar-overlay" onClick={closeSidebar}></div>}
    </>
  );
};

export default Sidebar;