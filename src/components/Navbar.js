import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import { logPageVisit } from '../services/logger';

function Navbar() {
  logPageVisit('Navbar');

  return (
    <header className="navbar-shell">
      <div className="navbar-brand">AffordMed Notifications</div>
      <nav className="navbar-links">
        <NavLink to="/all-notifications" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          All Notifications
        </NavLink>
        <NavLink to="/priority-inbox" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Priority Inbox
        </NavLink>
        <NavLink to="/filter-notifications" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Filter Notifications
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
