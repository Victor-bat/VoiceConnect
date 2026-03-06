import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Mic, User } from 'lucide-react';
import './BottomNav.css';

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink 
        to="/" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <Home size={24} />
        <span>Home</span>
      </NavLink>
      <NavLink 
        to="/voice" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <Mic size={24} />
        <span>Voice</span>
      </NavLink>
      <NavLink 
        to="/profile" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <User size={24} />
        <span>Profile</span>
      </NavLink>
    </nav>
  );
}
