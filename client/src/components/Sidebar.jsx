import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Package, Home, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        Productr
        <div style={{color: '#f97316', display: 'flex'}}>
          <Package size={24} strokeWidth={2.5} />
        </div>
      </div>
      
      <div className="sidebar-search">
        <div className="sidebar-search-input-wrapper">
          <Search size={16} color="#94a3b8" />
          <input 
            type="text" 
            placeholder="Search" 
            className="sidebar-search-input"
          />
        </div>
      </div>
      
      <nav className="nav-menu">
        <NavLink 
          to="/" 
          end
          className={({isActive}) => isActive ? "nav-item active" : "nav-item"}
        >
          <Home size={18} />
          Home
        </NavLink>
        <NavLink 
          to="/products" 
          className={({isActive}) => isActive ? "nav-item active" : "nav-item"}
        >
          <Package size={18} />
          Products
        </NavLink>
      </nav>

      {/* Adding a simple hidden logout for convenience since the UI doesn't explicitly show one in the design */}
      <div className="sidebar-footer" onClick={handleLogout} style={{cursor: 'pointer', opacity: 0.5}}>
         <span style={{fontSize: '12px'}}>Logout</span>
      </div>
    </div>
  );
};

export default Sidebar;
