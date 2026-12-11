import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icons';
import SchemeCard from '../components/SchemeCard';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useLanguage } from '../context/LanguageContext';
import { SCHEMES_DATA } from '../data/schemesData';
import { ALL_INDIA_STATES } from '../data/allStatesData';

export const HomePage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('All');
  const [compareList, setCompareList] = useState([]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/schemes?search=${encodeURIComponent(searchTerm)}&state=${encodeURIComponent(selectedState)}`);
  };

  const handleToggleCompare = (schemeId) => {
    if (compareList.includes(schemeId)) {
      setCompareList(compareList.filter(id => id !== schemeId));
    } else {
      if (compareList.length >= 3) {
        alert('You can compare a maximum of 3 schemes simultaneously.');
        return;
      }
      setCompareList([...compareList, schemeId]);
    }
  };

  // 6 Featured Schemes across South India + Central
  const featuredSchemes = [
    SCHEMES_DATA.find(s => s.id === 'SCH-KA-001'), // Yuva Nidhi (KA)
    SCHEMES_DATA.find(s => s.id === 'SCH-TN-001'), // KMUT (TN)
    SCHEMES_DATA.find(s => s.id === 'SCH-KL-001'), // Karunya (KL)
    SCHEMES_DATA.find(s => s.id === 'SCH-AP-001'), // Amma Vodi (AP)
    SCHEMES_DATA.find(s => s.id === 'SCH-TG-001'), // Rythu Bharosa (TG)
    SCHEMES_DATA.find(s => s.id === 'SCH-CEN-002'), // Ayushman Bharat (CEN)
  ].filter(Boolean);

  const countByCat = (cat) => `${SCHEMES_DATA.filter(s => s.category === cat).length} Schemes`;

  const popularCategories = [
    { id: 'Education', name: 'Education & Scholarships', icon: 'BookOpen', count: countByCat('Education') },
    { id: 'Agriculture', name: 'Agriculture & Farmers', icon: 'Sparkles', count: countByCat('Agriculture') },
    { id: 'Healthcare', name: 'Healthcare & Insurance', icon: 'Heart', count: countByCat('Healthcare') },
    { id: 'Women Empowerment', name: 'Women Empowerment', icon: 'Award', count: countByCat('Women Empowerment') },
    { id: 'Housing', name: 'Housing & Shelter', icon: 'Landmark', count: countByCat('Housing') },
    { id: 'Employment', name: 'Employment & Skilling', icon: 'Users', count: countByCat('Employment') },
  ];

  return (
    <div>
      {/* Top Disclaimer Banner */}
      <DisclaimerBanner />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-badge">
            <Icon name="Landmark" size={15} color="#b45309" />
            <span>South India &amp; Central Unified Welfare Gateway</span>
          </div>

          <h1 className="hero-title">
            Discover Government Schemes <span>You Deserve.</span>
          </h1>

          <p className="hero-subtitle">
            {t('heroSubheading')}
          </p>

          {/* Interactive Hero Search Card */}
          <div className="hero-search-card">
            <form onSubmit={handleSearchSubmit} className="hero-search-inputs">
              <div className="search-input-field">
                <Icon name="Search" size={18} color="#64748b" />
                <input
                  type="text"
                  placeholder={t('searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="state-select-field">
                <Icon name="MapPin" size={16} color="#0a3d62" style={{ marginRight: '8px' }} />
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  aria-label="Select State"
                >
                  <option value="All">{t('allStates')}</option>
                  {ALL_INDIA_STATES.map(st => {
                    const val = st.id === 'central' ? 'Central' : st.name;
                    return (
                      <option key={st.id} value={val}>
                        {st.name} ({st.nativeName})
                      </option>
                    );
                  })}
                </select>
              </div>

              <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px' }}>
                <Icon name="Search" size={16} />
                <span>{t('exploreBtn')}</span>
              </button>
            </form>

            {/* Quick State Pills */}
            <div className="hero-quick-states">
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>
                Quick Filter:
              </span>
              {['Karnataka', 'Kerala', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'Puducherry', 'Central'].map(st => (
                <button
                  key={st}
                  type="button"
                  className={`quick-state-btn ${selectedState === st ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedState(st);
                    navigate(`/schemes?state=${encodeURIComponent(st)}`);
                  }}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/finder" className="btn btn-saffron" style={{ padding: '12px 24px' }}>
              <Icon name="Sparkles" size={18} />
              <span>Smart Scheme Finder (Questionnaire)</span>
            </Link>
            <Link to="/compare" className="btn btn-outline" style={{ padding: '12px 20px', background: 'white' }}>
              <Icon name="Scale" size={16} />
              <span>Compare Welfare Schemes</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Transparent Statistics Strip */}
      <section className="stats-strip">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#e0f2fe', color: '#0369a1' }}>
                <Icon name="Landmark" size={26} />
              </div>
              <div>
                <div className="stat-value">{SCHEMES_DATA.length}+</div>
                <div className="stat-label">Verified Welfare Schemes</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#fef3c7', color: '#b45309' }}>
                <Icon name="MapPin" size={26} />
              </div>
              <div>
                <div className="stat-value">South India + Central</div>
                <div className="stat-label">6 States/UT &amp; Central Coverage</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#dcfce7', color: '#15803d' }}>
                <Icon name="Users" size={26} />
              </div>
              <div>
                <div className="stat-value">4.8 Crore+</div>
                <div className="stat-label">Potential Citizen Beneficiaries</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#f1f5f9', color: '#334155' }}>
                <Icon name="CheckCircle2" size={26} />
              </div>
              <div>
                <div className="stat-value">100% Verified</div>
                <div className="stat-label">Direct Government Portal Links</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* South India & Central Cards Section */}
      <section className="states-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Welfare Schemes Across South India &amp; Central</h2>
            <p className="section-desc">
              Explore state-specific guarantees, direct benefit cash transfers (DBT), health insurance, and student support across South India and Central Government.
            </p>
          </div>

          <div className="states-grid">
            {ALL_INDIA_STATES.map((state) => (
              <div key={state.id} className="state-spotlight-card">
                <div className="state-card-header">
                  <div className="state-name-wrap">
                    <h3>{state.name}</h3>
                    <span className="state-native-name">{state.nativeName}</span>
                  </div>
                  <span className="state-badge-count">{state.schemeCount} Schemes</span>
                </div>

                <p className="state-card-desc">{state.description}</p>

                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '8px', textTransform: 'uppercase' }}>
                  Key Flagship Programs:
                </div>
                <ul className="state-highlights-list">
                  {state.keyHighlights.map((hl, idx) => (
                    <li key={idx} className="state-highlight-item">
                      <Icon name="Check" size={13} color="#138808" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="state-card-footer">
                  <Link
                    to={`/schemes?state=${encodeURIComponent(state.name === 'Central Schemes' ? 'Central' : state.name)}`}
                    className="btn btn-primary btn-sm"
                  >
                    <span>View All {state.name} Schemes</span>
                    <Icon name="ArrowRight" size={13} />
                  </Link>
                  <a
                    href={state.officialPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}
                    title={`Visit official ${state.portalName}`}
                  >
                    <span>{state.portalName}</span>
                    <Icon name="ExternalLink" size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Schemes Section */}
      <section style={{ padding: '48px 0', background: '#f8fafc' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h2 className="section-title">{t('featuredSchemes')}</h2>
              <p className="section-desc" style={{ margin: 0 }}>
                High-impact welfare schemes providing direct cash transfers, tuition waivers, and health coverage.
              </p>
            </div>
            <Link to="/schemes" className="btn btn-outline">
              <span>View All {SCHEMES_DATA.length} Schemes</span>
              <Icon name="ArrowRight" size={15} />
            </Link>
          </div>

          <div className="schemes-grid">
            {featuredSchemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                isComparing={compareList.includes(scheme.id)}
                onToggleCompare={handleToggleCompare}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories Grid */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('popularCategories')}</h2>
            <p className="section-desc">
              Browse welfare benefits structured by citizen need and demographic sector.
            </p>
          </div>

          <div className="categories-grid">
            {popularCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/schemes?category=${encodeURIComponent(cat.id)}`}
                className="category-btn-card"
              >
                <div className="category-icon-circle">
                  <Icon name={cat.icon} size={22} />
                </div>
                <div>
                  <div className="category-btn-name">{cat.name}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>{cat.count}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('howItWorks')}</h2>
            <p className="section-desc">
              Empowering citizens to navigate complex welfare rules in four simple steps.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3 className="step-title">Answer Simple Questions</h3>
              <p className="step-desc">
                Fill the 2-minute Smart Finder questionnaire with your state, occupation, age, and approximate household income.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">2</div>
              <h3 className="step-title">Get Matched Schemes</h3>
              <p className="step-desc">
                Our eligibility algorithm filters {SCHEMES_DATA.length}+ verified schemes to show exact programs you qualify for with match scores.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">3</div>
              <h3 className="step-title">Prepare Your Documents</h3>
              <p className="step-desc">
                Use the interactive checklist to mark off Aadhaar, income certificate, or ration card, and print your checklist.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">4</div>
              <h3 className="step-title">Apply & Track Records</h3>
              <p className="step-desc">
                Launch the official state portal to apply, then save your application reference number on your JanaSahay tracker.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Scheme Finder Banner */}
      <section style={{ padding: '48px 0', background: 'linear-gradient(135deg, #0a3d62 0%, #1e3799 100%)', color: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span style={{ background: 'rgba(255, 153, 51, 0.2)', color: '#ffb74d', padding: '6px 14px', borderRadius: '99px', fontSize: '0.85rem', fontWeight: 700 }}>
            Interactive AI Finder
          </span>
          <h2 style={{ fontSize: '2.4rem', fontWeight: 800, marginTop: '16px', marginBottom: '12px' }}>
            Not sure which scheme fits you?
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#e2e8f0', maxWidth: '640px', margin: '0 auto 28px auto', lineHeight: 1.6 }}>
            Take our 5-question questionnaire to discover eligible student scholarships, farmer subsidies, and women’s welfare guarantees.
          </p>
          <Link to="/finder" className="btn btn-saffron" style={{ padding: '14px 32px', fontSize: '1rem', fontWeight: 700 }}>
            <Icon name="Sparkles" size={20} />
            <span>Launch Smart Scheme Finder Now</span>
          </Link>
        </div>
      </section>

      {/* Floating Compare Bar if any selected */}
      {compareList.length > 0 && (
        <div className="compare-floating-bar no-print">
          <div>
            <span>Comparing: </span>
            <span className="compare-badge-pill">{compareList.length} of 3 Schemes</span>
          </div>
          <Link
            to={`/compare?ids=${compareList.join(',')}`}
            className="btn btn-saffron btn-sm"
          >
            <span>Compare Now</span>
            <Icon name="ArrowRight" size={14} />
          </Link>
          <button
            onClick={() => setCompareList([])}
            style={{ color: '#cbd5e1', fontSize: '0.85rem', textDecoration: 'underline' }}
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
};

export default HomePage;
