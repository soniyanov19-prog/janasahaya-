import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Icon from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { lang, setLang, t, languagesList } = useLanguage();
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const [langOpen, setLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Top Gov Tricolor Bar */}
      <div className="gov-top-bar no-print">
        <div className="container gov-top-bar-content">
          <div className="gov-indicator">
            <span className="tricolor-stripe">
              <span className="tri-saffron"></span>
              <span className="tri-white"></span>
              <span className="tri-green"></span>
            </span>
            <span>Government Welfare Schemes Discovery Gateway | South India &amp; Central</span>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Independent Public Welfare Initiative</span>
            <Link to="/about" style={{ fontSize: '0.75rem', color: '#0a3d62', fontWeight: 600 }}>Portal Info & Disclaimer</Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="navbar-header no-print">
        <div className="container navbar-inner">
          {/* Logo */}
          <Link to="/" className="brand-logo" onClick={() => setMobileMenuOpen(false)}>
            <div className="brand-emblem">
              <Icon name="Landmark" size={24} color="#ff9933" />
            </div>
            <div className="brand-title-wrap">
              <span className="brand-title">{t('portalName')}</span>
              <span className="brand-tagline">{t('tagline')}</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="nav-links-desktop">
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {t('nav.home')}
            </NavLink>
            <NavLink to="/schemes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {t('nav.explore')}
            </NavLink>
            <NavLink to="/finder" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon name="Sparkles" size={16} color="#e67e22" />
              {t('nav.finder')}
            </NavLink>
            <NavLink to="/calculator" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon name="Calculator" size={15} color="#0a3d62" />
              Calculator
            </NavLink>
            <NavLink to="/compare" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {t('nav.compare')}
            </NavLink>
            <NavLink to="/tracker" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {t('nav.tracker')}
            </NavLink>
            <NavLink to="/notifications" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon name="Bell" size={15} />
              {t('nav.notifications')}
            </NavLink>
            <NavLink to="/chatbot" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon name="MessageSquare" size={15} color="#0a3d62" />
              {t('nav.chatbot')}
            </NavLink>
            <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {t('nav.admin')}
            </NavLink>
          </nav>

          {/* Action Right */}
          <div className="nav-actions">
            {/* Language Selector */}
            <div className="lang-selector">
              <button
                className="lang-select-btn"
                onClick={() => setLangOpen(!langOpen)}
                aria-label="Select Language"
              >
                <Icon name="Globe" size={16} />
                <span>{languagesList.find(l => l.code === lang)?.native || 'English'}</span>
                <Icon name="ChevronDown" size={14} />
              </button>

              {langOpen && (
                <div className="lang-menu">
                  {languagesList.map(item => (
                    <button
                      key={item.code}
                      className={`lang-item ${lang === item.code ? 'active' : ''}`}
                      onClick={() => {
                        setLang(item.code);
                        setLangOpen(false);
                      }}
                    >
                      <span>{item.native}</span>
                      <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* User Auth Button */}
            {isAuthenticated ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Link
                  to="/tracker"
                  className="btn btn-outline btn-sm"
                  title="View your saved schemes & tracker"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Icon name="Users" size={16} color="#0a3d62" />
                  <span>{user.name.split(' ')[0]}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn btn-outline btn-sm"
                  title="Logout"
                >
                  <Icon name="Lock" size={14} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">
                <Icon name="Users" size={15} />
                <span>{t('nav.login')}</span>
              </Link>
            )}

            {/* Mobile Hamburger Button */}
            <button
              className="btn btn-outline btn-sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{ display: 'none' }}
              id="mobile-nav-toggle"
              aria-label="Toggle Navigation"
            >
              <Icon name={mobileMenuOpen ? 'X' : 'Menu'} size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div style={{ background: 'white', borderTop: '1px solid #e2e8f0', padding: '16px' }} className="no-print">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ padding: '8px', fontWeight: 600 }}>{t('nav.home')}</Link>
              <Link to="/schemes" onClick={() => setMobileMenuOpen(false)} style={{ padding: '8px', fontWeight: 600 }}>{t('nav.explore')}</Link>
              <Link to="/finder" onClick={() => setMobileMenuOpen(false)} style={{ padding: '8px', fontWeight: 600, color: '#e67e22' }}>{t('nav.finder')}</Link>
              <Link to="/compare" onClick={() => setMobileMenuOpen(false)} style={{ padding: '8px', fontWeight: 600 }}>{t('nav.compare')}</Link>
              <Link to="/tracker" onClick={() => setMobileMenuOpen(false)} style={{ padding: '8px', fontWeight: 600 }}>{t('nav.tracker')}</Link>
              <Link to="/notifications" onClick={() => setMobileMenuOpen(false)} style={{ padding: '8px', fontWeight: 600 }}>{t('nav.notifications')}</Link>
              <Link to="/chatbot" onClick={() => setMobileMenuOpen(false)} style={{ padding: '8px', fontWeight: 600 }}>{t('nav.chatbot')}</Link>
              <Link to="/admin" onClick={() => setMobileMenuOpen(false)} style={{ padding: '8px', fontWeight: 600 }}>{t('nav.admin')}</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} style={{ padding: '8px', fontWeight: 600 }}>{t('nav.about')}</Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} style={{ padding: '8px', fontWeight: 600 }}>{t('nav.contact')}</Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
