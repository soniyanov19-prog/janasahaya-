import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icons';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { SCHEMES_DATA } from '../data/schemesData';
import { ALL_INDIA_STATES } from '../data/allStatesData';

function parseAnnualValue(amountStr) {
  if (!amountStr) return 0;
  const clean = amountStr.replace(/,/g, '');
  const match = clean.match(/₹\s*([\d.]+)\s*(lakh|crore)?/i);
  if (!match) return 0;
  let num = parseFloat(match[1]);
  if (isNaN(num)) return 0;
  const unit = (match[2] || '').toLowerCase();
  if (unit === 'lakh') num *= 100000;
  else if (unit === 'crore') num *= 10000000;

  if (/\/\s*month|per month|monthly/i.test(clean)) {
    return num * 12;
  }
  return num;
}

export const BenefitCalculatorPage = () => {
  const [state, setState] = useState('Karnataka');
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState('Female');
  const [occupation, setOccupation] = useState('student');
  const [income, setIncome] = useState(150000);

  const eligibleSchemes = SCHEMES_DATA.filter(s => {
    const stateOk = s.state === state || s.state === 'Central';
    const elig = s.eligibility || {};
    const ageOk = (!elig.minAge || age >= elig.minAge) && (!elig.maxAge || age <= elig.maxAge);
    const genderOk = !elig.gender || elig.gender === 'All' || elig.gender.toLowerCase() === gender.toLowerCase();
    const occOk = !elig.occupations || elig.occupations.length === 0 || elig.occupations.includes(occupation);
    const incOk = !elig.maxAnnualIncome || income <= elig.maxAnnualIncome;
    return stateOk && ageOk && genderOk && occOk && incOk;
  });

  const totalEstimatedAnnual = eligibleSchemes.reduce((sum, s) => {
    return sum + parseAnnualValue(s.benefits?.amount);
  }, 0);

  return (
    <div style={{ paddingBottom: '60px' }}>
      <DisclaimerBanner />

      <div className="container" style={{ marginTop: '24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#e0f2fe', color: '#0369a1', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
            <Icon name="Calculator" size={26} />
          </div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
            Household Welfare Benefit Calculator
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.95rem', maxWidth: '640px', margin: '0 auto' }}>
            Estimate your total potential annual government benefits (DBT cash, scholarships, health cover &amp; subsidies) across state &amp; central schemes.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', alignItems: 'start' }}>
          {/* Input Profile Card */}
          <div style={{ background: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '16px' }}>
              Your Citizen Profile
            </h3>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>State / UT</label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
              >
                {ALL_INDIA_STATES.filter(st => st.id !== 'central').map(st => (
                  <option key={st.id} value={st.name}>{st.name}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>Age ({age} yrs)</label>
                <input
                  type="range"
                  min="1"
                  max="85"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>Gender</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>Occupation</label>
              <select
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
              >
                <option value="student">Student / Youth</option>
                <option value="farmer">Farmer / Agri-worker</option>
                <option value="unemployed">Unemployed / Jobseeker</option>
                <option value="employed">Salaried / Daily Wage</option>
                <option value="business">Business / Entrepreneur</option>
                <option value="senior">Senior Citizen</option>
              </select>
            </div>

            <div style={{ marginBottom: '8px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>
                Annual Household Income: ₹{income.toLocaleString('en-IN')}
              </label>
              <input
                type="range"
                min="25000"
                max="1000000"
                step="25000"
                value={income}
                onChange={(e) => setIncome(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>
          </div>

          {/* Results Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: 'linear-gradient(135deg, #0a3d62 0%, #1e3799 100%)', color: 'white', padding: '24px', borderRadius: '16px', boxShadow: 'var(--shadow-md)' }}>
              <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#93c5fd', fontWeight: 700 }}>
                Estimated Total Annual Value
              </div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, margin: '6px 0' }}>
                ₹{totalEstimatedAnnual.toLocaleString('en-IN')}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#e2e8f0' }}>
                Across <strong>{eligibleSchemes.length}</strong> eligible {state} + Central welfare schemes
              </div>
            </div>

            <div style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '12px' }}>
                Breakdown of Eligible Schemes
              </h4>
              {eligibleSchemes.length === 0 ? (
                <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                  No schemes matched these exact filters. Try adjusting your income or occupation.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '420px', overflowY: 'auto' }}>
                  {eligibleSchemes.map(s => (
                    <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderRadius: '10px', background: '#f8fafc', border: '1px solid #e2e8f0', gap: '10px' }}>
                      <div>
                        <Link to={`/scheme/${s.id}`} style={{ fontWeight: 700, color: 'var(--primary-navy)', fontSize: '0.9rem' }}>
                          {s.name}
                        </Link>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{s.state} • {s.category}</div>
                      </div>
                      <div style={{ fontWeight: 800, color: '#16a34a', fontSize: '0.88rem', whiteSpace: 'nowrap' }}>
                        {s.benefits?.amount}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitCalculatorPage;
