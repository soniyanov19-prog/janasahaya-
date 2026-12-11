import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Icon from '../components/Icons';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useAuth } from '../context/AuthContext';
import { ALL_INDIA_STATES } from '../data/allStatesData';

export const LoginPage = () => {
  const { login, register, demoLogin, isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [state, setState] = useState('Karnataka');
  const [occupation, setOccupation] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (isRegister) {
      if (!name || !email || !password) {
        setError('Please complete all required fields.');
        setLoading(false);
        return;
      }
      const res = await register({ name, email, password, state, occupation });
      if (res.success) {
        navigate('/tracker');
      } else {
        setError(res.message);
      }
    } else {
      if (!email || !password) {
        setError('Please enter your email and password.');
        setLoading(false);
        return;
      }
      const res = await login(email, password);
      if (res.success) {
        navigate('/tracker');
      } else {
        setError(res.message);
      }
    }
    setLoading(false);
  };

  const handleQuickDemo = (role) => {
    demoLogin(role);
    if (role === 'admin') navigate('/admin');
    else navigate('/tracker');
  };

  if (isAuthenticated && user) {
    return (
      <div style={{ paddingBottom: '60px' }}>
        <DisclaimerBanner />
        <div className="container" style={{ marginTop: '40px', maxWidth: '560px' }}>
          <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '36px', textAlign: 'center', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#e0f2fe', color: '#0369a1', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
              <Icon name="Users" size={32} />
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '4px' }}>
              Logged In: {user.name}
            </h2>
            <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '8px' }}>
              {user.email} • Role: <strong style={{ textTransform: 'capitalize' }}>{user.role}</strong>
            </div>
            <div style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '24px' }}>
              State: <strong>{user.state}</strong> | Occupation: <strong>{user.occupation}</strong>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/tracker" className="btn btn-primary" style={{ width: '100%' }}>
                <span>Open Application Tracker</span>
                <Icon name="ArrowRight" size={16} />
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="btn btn-saffron" style={{ width: '100%' }}>
                  <span>Open Admin Control Panel</span>
                  <Icon name="Landmark" size={16} />
                </Link>
              )}
              <button onClick={logout} className="btn btn-outline" style={{ width: '100%', color: '#dc2626' }}>
                <span>Log Out of Demo Account</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: '60px' }}>
      <DisclaimerBanner />

      <div className="container" style={{ marginTop: '30px', maxWidth: '520px' }}>
        {/* Quick Demo Access Bar */}
        <div style={{ background: '#f8fafc', border: '1.5px dashed #cbd5e1', borderRadius: '14px', padding: '16px', marginBottom: '24px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0a3d62', textTransform: 'uppercase', marginBottom: '8px' }}>
            ⚡ Quick Access Accounts
          </div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => handleQuickDemo('citizen')}
              className="btn btn-outline btn-sm"
              style={{ background: 'white' }}
            >
              <Icon name="Users" size={14} color="#0a3d62" />
              <span>Login as Citizen (Kiran)</span>
            </button>
            <button
              onClick={() => handleQuickDemo('admin')}
              className="btn btn-outline btn-sm"
              style={{ background: 'white', borderColor: '#e67e22', color: '#d35400' }}
            >
              <Icon name="Lock" size={14} color="#d35400" />
              <span>Login as Admin (Narayan)</span>
            </button>
          </div>
        </div>

        {/* Main Auth Form Card */}
        <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '32px', boxShadow: 'var(--shadow-md)' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '2px solid #e2e8f0', marginBottom: '24px' }}>
            <button
              onClick={() => { setIsRegister(false); setError(''); }}
              style={{ flex: 1, padding: '12px', fontWeight: 800, fontSize: '0.95rem', color: !isRegister ? 'var(--primary-navy)' : '#94a3b8', borderBottom: !isRegister ? '3px solid var(--primary-navy)' : 'none', marginBottom: '-2px' }}
            >
              Citizen Login
            </button>
            <button
              onClick={() => { setIsRegister(true); setError(''); }}
              style={{ flex: 1, padding: '12px', fontWeight: 800, fontSize: '0.95rem', color: isRegister ? 'var(--primary-navy)' : '#94a3b8', borderBottom: isRegister ? '3px solid var(--primary-navy)' : 'none', marginBottom: '-2px' }}
            >
              Register Account
            </button>
          </div>

          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecdd3', color: '#dc2626', padding: '10px 14px', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '16px' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {isRegister && (
              <>
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Full Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Kiran Kumar"
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Your State</label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    >
                      {ALL_INDIA_STATES.filter(st => st.id !== 'central').map(st => (
                        <option key={st.id} value={st.name}>{st.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Occupation</label>
                    <select
                      value={occupation}
                      onChange={(e) => setOccupation(e.target.value)}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    >
                      <option value="student">Student</option>
                      <option value="farmer">Farmer</option>
                      <option value="unemployed">Unemployed</option>
                      <option value="employed">Employed</option>
                      <option value="business">Business</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Email Address *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="citizen@janasahay.gov.in"
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                required
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Password *</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%', padding: '12px' }}
            >
              <span>{loading ? 'Authenticating...' : isRegister ? 'Create Citizen Account' : 'Log In'}</span>
            </button>
          </form>

          {/* Security Notice */}
          <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #f1f5f9', fontSize: '0.75rem', color: '#64748b', textAlign: 'center' }}>
            🔒 <strong>Security Notice:</strong> All citizen account credentials and tracked applications are securely partitioned. Always complete and verify final applications directly on official state portals.
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
