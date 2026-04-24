import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Package, Home, Search, LogOut, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Topbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isProductsPage = location.pathname.includes('/products');
  
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleAddAccount = () => {
    logout();
    navigate('/login', { state: { mode: 'signup' } });
  };

  return (
    <div className="topbar">
      <div>
        {isProductsPage ? (
          <div className="topbar-breadcrumb">
             <Package size={16} color="#64748b" />
             <span style={{color: '#475569', fontSize: '0.875rem'}}>Products</span>
          </div>
        ) : (
          <div className="topbar-breadcrumb">
             <Home size={16} color="#64748b" />
             <span style={{color: '#475569', fontSize: '0.875rem'}}>Home</span>
          </div>
        )}
      </div>
      
      <div style={{display: 'flex', alignItems: 'center', gap: '2rem'}}>
        {isProductsPage && (
          <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '6px', width: '300px'}}>
            <Search size={16} color="#94a3b8" />
            <input 
              type="text" 
              placeholder="Search Services, Products" 
              style={{border: 'none', outline: 'none', background: 'transparent', width: '100%', fontSize: '0.875rem', color: '#475569'}} 
            />
          </div>
        )}
        
        <div className="user-profile" style={{position: 'relative'}} ref={dropdownRef}>
          <div 
            style={{display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer'}} 
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <div className="avatar">
              <img src={`https://api.dicebear.com/7.x/identicon/svg?seed=${user?.email || 'User'}`} alt="avatar" />
            </div>
            <ChevronDown size={14} color="#64748b" />
          </div>

          {dropdownOpen && (
            <div style={{
              position: 'absolute',
              top: '120%',
              right: '0',
              backgroundColor: 'white',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              width: '200px',
              zIndex: 100,
              overflow: 'hidden'
            }}>
              <div style={{padding: '0.75rem 1rem', borderBottom: '1px solid #f1f5f9'}}>
                <span style={{fontSize: '0.75rem', color: '#94a3b8', display: 'block', marginBottom: '0.25rem'}}>Signed in as</span>
                <span style={{fontSize: '0.875rem', fontWeight: 600, color: '#1e293b', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                  {user?.email || 'User'}
                </span>
              </div>
              
              <div style={{padding: '0.5rem'}}>
                <button 
                  onClick={handleAddAccount}
                  style={{display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', padding: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem', color: '#475569', borderRadius: '6px', textAlign: 'left'}}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <UserPlus size={16} /> Add new account
                </button>
                <button 
                  onClick={handleLogout}
                  style={{display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', padding: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem', color: '#ef4444', borderRadius: '6px', textAlign: 'left'}}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Topbar;
