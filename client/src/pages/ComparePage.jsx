import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Icon from '../components/Icons';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useLanguage } from '../context/LanguageContext';
import { SCHEMES_DATA } from '../data/schemesData';
import { fetchLiveSchemes } from '../utils/schemesStore';

export const ComparePage = () => {
  const { t } = useLanguage();
  const location = useLocation();

  // Read preselected scheme IDs from URL or default to 2 popular schemes
  const queryParams = new URLSearchParams(location.search);
  const initialIds = queryParams.get('ids')
    ? queryParams.get('ids').split(',').filter(Boolean)
    : ['SCH-KA-001', 'SCH-TN-002'];

  const [selectedIds, setSelectedIds] = useState(initialIds.slice(0, 3));
  const [availableSchemes, setAvailableSchemes] = useState(SCHEMES_DATA);
  const [pickerScheme, setPickerScheme] = useState('');

  useEffect(() => {
    fetchLiveSchemes().then(setAvailableSchemes);
  }, []);

  const comparedSchemes = selectedIds
    .map(id => availableSchemes.find(s => s.id === id))
    .filter(Boolean);

  const handleAddScheme = (schemeId) => {
    if (!schemeId) return;
    if (selectedIds.includes(schemeId)) return;
    if (selectedIds.length >= 3) {
      alert('You can compare a maximum of 3 schemes side-by-side.');
      return;
    }
    setSelectedIds([...selectedIds, schemeId]);
    setPickerScheme('');
  };

  const handleRemoveScheme = (schemeId) => {
    setSelectedIds(selectedIds.filter(id => id !== schemeId));
  };

  return (
    <div style={{ paddingBottom: '60px' }}>
      <DisclaimerBanner />

      <div className="container" style={{ marginTop: '20px' }}>
        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
            {t('nav.compare')}
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
            Evaluate benefits, eligibility rules, age criteria, and document requirements across 2 to 3 welfare schemes side-by-side.
          </p>
        </div>

        {/* Scheme Selector Bar */}
        <div style={{ background: 'white', padding: '18px 24px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-navy)' }}>
              Add Scheme to Compare ({selectedIds.length}/3 selected):
            </span>
            <select
              value={pickerScheme}
              onChange={(e) => {
                setPickerScheme(e.target.value);
                handleAddScheme(e.target.value);
              }}
              style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
              disabled={selectedIds.length >= 3}
            >
              <option value="">-- Choose a scheme to compare --</option>
              {availableSchemes
                .filter(s => !selectedIds.includes(s.id))
                .map(s => (
                  <option key={s.id} value={s.id}>
                    {s.state} - {s.name} ({s.category})
                  </option>
                ))}
            </select>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            {selectedIds.length === 0 && (
              <button
                onClick={() => setSelectedIds(['SCH-KA-001', 'SCH-TN-001', 'SCH-KL-001'])}
                className="btn btn-outline btn-sm"
              >
                Load Sample Comparison
              </button>
            )}
            {selectedIds.length > 0 && (
              <button
                onClick={() => setSelectedIds([])}
                className="btn btn-outline btn-sm"
                style={{ color: '#e11d48' }}
              >
                Clear Comparison
              </button>
            )}
          </div>
        </div>

        {/* Comparison Table */}
        {comparedSchemes.length > 0 ? (
          <div className="compare-table-container">
            <table className="compare-table">
              <thead>
                <tr>
                  <th className="col-feature">Comparison Criteria</th>
                  {comparedSchemes.map((scheme) => (
                    <th key={scheme.id} style={{ minWidth: '260px', width: `${100 / (comparedSchemes.length + 1)}%` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                        <span className="badge-state">{scheme.state}</span>
                        <button
                          onClick={() => handleRemoveScheme(scheme.id)}
                          style={{ color: '#94a3b8', padding: '2px' }}
                          title="Remove from comparison"
                        >
                          <Icon name="X" size={16} />
                        </button>
                      </div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
                        {scheme.name}
                      </div>
                      {scheme.nativeName && (
                        <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500 }}>
                          {scheme.nativeName}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Row: Benefits Amount */}
                <tr>
                  <td className="col-feature"><strong>Sanctioned Benefits</strong></td>
                  {comparedSchemes.map(s => (
                    <td key={s.id}>
                      <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#16a34a', marginBottom: '4px' }}>
                        {s.benefits.amount}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        Type: {s.benefits.type}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Row: State & Department */}
                <tr>
                  <td className="col-feature"><strong>State & Department</strong></td>
                  {comparedSchemes.map(s => (
                    <td key={s.id}>
                      <div style={{ fontWeight: 700, color: 'var(--primary-navy)' }}>{s.state}</div>
                      <div style={{ fontSize: '0.82rem', color: '#475569', marginTop: '2px' }}>{s.department}</div>
                    </td>
                  ))}
                </tr>

                {/* Row: Scheme Category */}
                <tr>
                  <td className="col-feature"><strong>Welfare Category</strong></td>
                  {comparedSchemes.map(s => (
                    <td key={s.id}>
                      <span className="badge-category">{s.category}</span>
                    </td>
                  ))}
                </tr>

                {/* Row: Age Criteria */}
                <tr>
                  <td className="col-feature"><strong>Age Limits</strong></td>
                  {comparedSchemes.map(s => (
                    <td key={s.id}>
                      <span style={{ fontWeight: 700 }}>
                        {s.eligibility.minAge} to {s.eligibility.maxAge} Years
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Row: Income Limit */}
                <tr>
                  <td className="col-feature"><strong>Annual Income Ceiling</strong></td>
                  {comparedSchemes.map(s => (
                    <td key={s.id}>
                      <span style={{ fontWeight: 700, color: s.eligibility.maxAnnualIncome ? 'var(--primary-navy)' : '#16a34a' }}>
                        {s.eligibility.maxAnnualIncome
                          ? `Up to ₹${s.eligibility.maxAnnualIncome.toLocaleString('en-IN')} / year`
                          : 'No Income Limit / Universal'}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Row: Gender & Target Group */}
                <tr>
                  <td className="col-feature"><strong>Target Beneficiaries</strong></td>
                  {comparedSchemes.map(s => (
                    <td key={s.id}>
                      <div style={{ fontWeight: 600, color: '#334155' }}>{s.targetGroup}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>
                        Gender: <strong>{s.eligibility.gender}</strong>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Row: Eligibility Checklist */}
                <tr>
                  <td className="col-feature"><strong>Key Eligibility Rules</strong></td>
                  {comparedSchemes.map(s => (
                    <td key={s.id}>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem' }}>
                        {s.eligibility.criteriaList.map((crit, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                            <Icon name="Check" size={13} color="#16a34a" style={{ flexShrink: 0, marginTop: '3px' }} />
                            <span>{crit}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* Row: Required Documents */}
                <tr>
                  <td className="col-feature"><strong>Required Documents</strong></td>
                  {comparedSchemes.map(s => (
                    <td key={s.id}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '4px' }}>
                        {s.requiredDocuments.length} Documents Required:
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.85rem' }}>
                        {s.requiredDocuments.map((doc, idx) => (
                          <li key={idx} style={{ color: '#475569' }}>• {doc}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* Row: Official Application Portal */}
                <tr>
                  <td className="col-feature"><strong>Official Application Portal</strong></td>
                  {comparedSchemes.map(s => (
                    <td key={s.id}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <Link to={`/scheme/${s.id}`} className="btn btn-outline btn-sm">
                          <span>View Full Details</span>
                          <Icon name="ArrowRight" size={13} />
                        </Link>
                        <a
                          href={s.officialWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          <span>Official Portal ↗</span>
                        </a>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ background: 'white', padding: '48px 24px', textAlign: 'center', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
            <Icon name="Scale" size={48} color="#94a3b8" style={{ marginBottom: '16px' }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--primary-navy)', marginBottom: '8px' }}>
              No schemes selected for comparison.
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.95rem', maxWidth: '480px', margin: '0 auto 20px auto' }}>
              Select 2 or 3 schemes from the dropdown above or click "Compare" on any scheme card while exploring.
            </p>
            <button
              onClick={() => setSelectedIds(['SCH-KA-001', 'SCH-TN-001', 'SCH-KL-001'])}
              className="btn btn-primary"
            >
              <Icon name="Sparkles" size={16} />
              <span>Compare Top Flagship Schemes</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparePage;
