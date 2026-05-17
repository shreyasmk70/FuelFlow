import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Sidebar.css';

const navItems = [
  { path: '/dashboard', icon: '🏠', label: 'Dashboard' },
  { path: '/petrolpumps', icon: '⛽', label: 'Petrol Pumps' },
  { path: '/owners', icon: '👤', label: 'Owners' },
  { path: '/tankers', icon: '🚛', label: 'Tankers' },
  { path: '/employees', icon: '👷', label: 'Employees' },
  { path: '/customers', icon: '🧑', label: 'Customers' },
  { path: '/invoices', icon: '🧾', label: 'Invoices' },
  { path: '/sales', icon: '📊', label: 'Sales' },
  { path: '/query', icon: '💻', label: 'SQL Runner' },
];

function Sidebar({ isOpen, onClose }) {
  const { isAdmin, adminEmail, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => { onClose?.(); }, [location.pathname]);

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`} id="sidebar-nav">
      {/* Gradient accent line at top */}
      <div className="sidebar-accent" />

      <div className="sidebar-header">
        <div className="sidebar-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }} title="Go to Landing Page">
          <div className="logo-icon">⛽</div>
          <div className="logo-text">
            <span className="logo-title">FuelFlow</span>
            <span className="logo-subtitle">Management</span>
          </div>
        </div>
        <button className="sidebar-close-btn" onClick={onClose} aria-label="Close menu">✕</button>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Menu</div>
        {navItems.map((item, i) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            id={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
            style={{ animationDelay: `${i * 0.03}s` }}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            <div className="nav-active-indicator" />
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        {/* Theme toggle */}
        <button className="theme-toggle" onClick={toggleTheme} id="theme-toggle" title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          <span className="theme-icon">{theme === 'dark' ? '☀️' : '🌙'}</span>
          <span className="theme-label">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </button>

        {/* Admin section */}
        <div className="sidebar-admin-section">
          {isAdmin ? (
            <div className="admin-logged-in">
              <div className="admin-info">
                <div className="admin-avatar-circle">
                  <span>👨‍💼</span>
                  <div className="admin-online-dot" />
                </div>
                <div className="admin-details">
                  <span className="admin-role">Admin</span>
                  <span className="admin-email-text">{adminEmail}</span>
                </div>
              </div>
              <button className="admin-logout-btn" onClick={logout} id="btn-admin-logout" title="Logout">
                ↗
              </button>
            </div>
          ) : (
            <button className="admin-login-btn" onClick={() => navigate('/admin-login')} id="btn-goto-admin-login">
              <div className="admin-avatar-circle"><span>🔐</span></div>
              <span className="admin-login-label">Admin Login</span>
              <span className="admin-arrow">→</span>
            </button>
          )}
        </div>

        <div className="sidebar-footer">
          <p>Shreyas MK • DBMS Project</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
