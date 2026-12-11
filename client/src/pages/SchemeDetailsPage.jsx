import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icons';
import DocumentChecklist from '../components/DocumentChecklist';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { getLocalSchemes } from '../utils/schemesStore';

export const SchemeDetailsPage = () => {
  const { id } = useParams();
  const { t } = useLanguage();
  const { savedSchemes, toggleSaveScheme } = useAuth();
  const navigate = useNavigate();

  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showExitModal, setShowExitModal] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Try backend first, fallback to SCHEMES_DATA
    const fetchScheme = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/schemes/${id}`);
        const data = await res.json();
        if (data.success && data.data) {
          setScheme(data.data);
          setLoading(false);
          return;
        }
      } catch (e) {
        // Fallback
      }

      const found = getLocalSchemes().find(s => s.id === id);
      setScheme(found || null);
      setLoading(false);
    };

    fetchScheme();
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <p style={{ color: '#64748b' }}>Loading scheme details...</p>
      </div>
    );
  }

  if (!scheme) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <h2>Scheme Not Found</h2>
        <p style={{ color: '#64748b', margin: '16px 0' }}>The requested welfare scheme could not be located in our records.</p>
        <Link to="/schemes" className="btn btn-primary">
          Back to Explore Schemes
        </Link>
      </div>
    );
  }

  const isSaved = savedSchemes.includes(scheme.id);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ paddingBottom: '60px' }}>
      <DisclaimerBanner />

      <div className="container" style={{ marginTop: '20px' }}>
        {/* Breadcrumb Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#64748b', marginBottom: '16px' }} className="no-print">
          <Link to="/" style={{ color: '#0a3d62', fontWeight: 600 }}>Home</Link>
          <Icon name="ChevronRight" size={12} />
          <Link to="/schemes" style={{ color: '#0a3d62', fontWeight: 600 }}>Explore Schemes</Link>
          <Icon name="ChevronRight" size={12} />
          <span>{scheme.name}</span>
        </div>

        {/* Scheme Header Card */}
        <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '32px', boxShadow: 'var(--shadow-sm)', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ flex: 1, minWidth: '300px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
                <span className="badge-state">{scheme.state}</span>
                <span className="badge-category">{scheme.category}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', background: '#f1f5f9', padding: '3px 8px', borderRadius: '4px' }}>
                  ID: {scheme.id}
                </span>
                <span className="badge-verified">
                  <Icon name="CheckCircle2" size={13} />
                  <span>Verified with Official Gazettes</span>
                </span>
              </div>

              <h1 style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--primary-navy)', lineHeight: 1.2, marginBottom: '4px' }}>
                {scheme.name}
              </h1>

              {scheme.nativeName && scheme.nativeName !== scheme.name && (
                <div style={{ fontSize: '1.1rem', color: '#64748b', fontWeight: 500, marginBottom: '12px' }}>
                  {scheme.nativeName}
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#475569', marginTop: '6px' }}>
                <Icon name="Landmark" size={16} color="#0a3d62" />
                <strong>{t('labels.department')}: </strong>
                <span>{scheme.department}</span>
              </div>
            </div>

            {/* Action Buttons Right */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }} className="no-print">
              <button
                onClick={() => toggleSaveScheme(scheme.id)}
                className="btn btn-outline"
                style={{
                  color: isSaved ? '#e11d48' : '#334155',
                  borderColor: isSaved ? '#fecdd3' : '#cbd5e1',
                  background: isSaved ? '#fff1f2' : 'white'
                }}
              >
                <Icon name="Heart" size={16} color={isSaved ? '#e11d48' : '#334155'} fill={isSaved ? '#e11d48' : 'none'} />
                <span>{isSaved ? 'Saved in Profile' : 'Save Scheme'}</span>
              </button>

              <button onClick={handleShare} className="btn btn-outline" title="Copy share link">
                <Icon name="Sparkles" size={15} />
                <span>{copied ? 'Link Copied!' : 'Share'}</span>
              </button>

              <button
                onClick={() => setShowExitModal(true)}
                className="btn btn-primary"
              >
                <span>{t('labels.applyOnline')}</span>
                <Icon name="ExternalLink" size={15} />
              </button>
            </div>
          </div>

          {/* Benefit Callout Highlight Box */}
          <div style={{ background: 'linear-gradient(90deg, #f0fdf4 0%, #e0f2fe 100%)', borderLeft: '4px solid #16a34a', borderRadius: '10px', padding: '16px 20px', marginTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#166534', textTransform: 'uppercase' }}>
                Sanctioned Government Benefits
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
                {scheme.benefits.amount}
              </div>
              <div style={{ fontSize: '0.85rem', color: '#475569' }}>
                Benefit Type: <strong>{scheme.benefits.type}</strong>
              </div>
            </div>
            <div style={{ textAlign: 'right', fontSize: '0.8rem', color: '#64748b' }}>
              <div>Status: <strong style={{ color: '#16a34a' }}>● {scheme.status}</strong></div>
              <div>Last Verified: <strong>{scheme.lastVerifiedDate}</strong></div>
            </div>
          </div>
        </div>

        {/* 2-Column Content Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {/* Left Column: Description & Eligibility & Benefits */}
          <div>
            {/* Description Card */}
            <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px', boxShadow: 'var(--shadow-sm)', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '12px' }}>
                Scheme Overview
              </h3>
              <p style={{ color: '#334155', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {scheme.description}
              </p>
              <div style={{ marginTop: '16px', padding: '10px 14px', background: '#f8fafc', borderRadius: '8px', fontSize: '0.85rem', color: '#475569' }}>
                <strong>Target Citizen Group: </strong> {scheme.targetGroup}
              </div>
            </div>

            {/* Eligibility Criteria Breakdown */}
            <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px', boxShadow: 'var(--shadow-sm)', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '16px' }}>
                {t('labels.eligibility')}
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px', marginBottom: '18px' }}>
                <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>AGE RANGE</div>
                  <div style={{ fontWeight: 800, color: 'var(--primary-navy)' }}>{scheme.eligibility.minAge} to {scheme.eligibility.maxAge} Yrs</div>
                </div>
                <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>GENDER</div>
                  <div style={{ fontWeight: 800, color: 'var(--primary-navy)' }}>{scheme.eligibility.gender}</div>
                </div>
                <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>INCOME CEILING</div>
                  <div style={{ fontWeight: 800, color: 'var(--primary-navy)' }}>
                    {scheme.eligibility.maxAnnualIncome ? `₹${scheme.eligibility.maxAnnualIncome.toLocaleString('en-IN')}` : 'No Ceiling / Universal'}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '8px' }}>
                Mandatory Eligibility Conditions:
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {scheme.eligibility.criteriaList.map((crit, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.9rem', color: '#334155', lineHeight: 1.5 }}>
                    <Icon name="CheckCircle2" size={16} color="#16a34a" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{crit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits Breakdown */}
            <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '14px' }}>
                Disbursement & Entitlements
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {scheme.benefits.details.map((b, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.9rem', color: '#334155', lineHeight: 1.5 }}>
                    <Icon name="Sparkles" size={16} color="#e67e22" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Documents Checklist & Application Steps */}
          <div>
            {/* Interactive Document Checklist Component */}
            <DocumentChecklist schemeName={scheme.name} documents={scheme.requiredDocuments} />

            {/* Application Procedure Guide */}
            <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px', boxShadow: 'var(--shadow-sm)', marginTop: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '16px' }}>
                {t('labels.procedure')} (Step-by-Step)
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {scheme.applicationProcedure.map((step, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#0a3d62', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 }}>
                      {idx + 1}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.5 }}>
                      {step}
                    </div>
                  </div>
                ))}
              </div>

              {/* Apply Button Action */}
              <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #e2e8f0' }} className="no-print">
                <button
                  onClick={() => setShowExitModal(true)}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '12px' }}
                >
                  <Icon name="ExternalLink" size={16} />
                  <span>Proceed to Official Government Portal</span>
                </button>
                <div style={{ textAlign: 'center', fontSize: '0.75rem', color: '#64748b', marginTop: '8px' }}>
                  Direct link: {scheme.officialWebsite}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Official Website Confirmation Modal */}
      {showExitModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '20px' }}>
          <div style={{ background: 'white', borderRadius: '16px', maxWidth: '520px', width: '100%', padding: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="ExternalLink" size={20} color="#b45309" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
                  Redirecting to Official Government Portal
                </h4>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>External Government Service Gateway</div>
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.6, marginBottom: '16px' }}>
              You are leaving <strong>JanaSahay</strong> and opening the official departmental website:
              <br />
              <span style={{ color: '#0369a1', fontWeight: 700, wordBreak: 'break-all' }}>
                {scheme.officialWebsite}
              </span>
            </p>

            <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', fontSize: '0.8rem', color: '#475569', marginBottom: '20px', borderLeft: '3px solid #ff9933' }}>
              <strong>Notice: </strong> Applications, biometric authentication, and document submissions must be performed exclusively on the designated Government portal. Keep your reference number ready to track your status on JanaSahay!
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setShowExitModal(false)} className="btn btn-outline btn-sm">
                Cancel
              </button>
              <a
                href={scheme.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowExitModal(false)}
                className="btn btn-primary btn-sm"
              >
                Continue to Official Portal ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchemeDetailsPage;
