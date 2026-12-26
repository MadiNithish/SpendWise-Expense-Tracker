
import {
  LayoutDashboard,
  ArrowLeftRight,
  ChartNoAxesCombined,
  LogOut,
  Wallet,
  X,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

export default function Sidebar({
  active,
  setActive,
  mobileOpen,
  onClose,
}) {
  const { user, logout } = useAuth();

  const items = [
    ['Overview', LayoutDashboard],
    ['Transactions', ArrowLeftRight],
    ['Insights', ChartNoAxesCombined],
  ];

  const handleNavigation = (name) => {
    setActive(name);
    onClose?.();
  };

  const handleLogout = () => {
    onClose?.();
    logout();
  };

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={onClose}
          aria-label="Close navigation menu"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}

      <aside
        className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}
        aria-label="Main navigation"
        aria-hidden={!mobileOpen && window.innerWidth <= 760}
      >
        <div className="sidebar-mobile-header">
          <span className="brand">
            <span className="brand-icon">
              <Wallet size={20} />
            </span>
            spendwise
          </span>

          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={19} strokeWidth={2} />
          </button>
        </div>

        <div className="brand desktop-brand">
          <span className="brand-icon">
            <Wallet size={20} />
          </span>
          spendwise
        </div>

        <div className="nav-caption">WORKSPACE</div>

        <nav>
          {items.map(([name, Icon]) => (
            <button
              key={name}
              type="button"
              className={`nav-item ${
                active === name ? 'active' : ''
              }`}
              onClick={() => handleNavigation(name)}
            >
              <Icon size={19} />
              {name}

              {name === 'Transactions' && (
                <span className="nav-dot" />
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="nav-caption">ACCOUNT</div>

          <div className="profile-row">
            <div className="avatar">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>

            <div className="profile-info">
              <strong>{user?.name}</strong>
              <small>{user?.email}</small>
            </div>
          </div>

          <button
            type="button"
            className="nav-item logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Sign out
          </button>

          <div className="sidebar-footer">
            SpendWise <span>v1.0.0</span>
          </div>
        </div>
      </aside>
    </>
  );
}
