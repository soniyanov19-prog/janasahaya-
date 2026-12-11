import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Icon from '../components/Icons';
import SchemeCard from '../components/SchemeCard';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useLanguage } from '../context/LanguageContext';
import { SCHEMES_DATA } from '../data/schemesData';
import { ALL_INDIA_STATES } from '../data/allStatesData';
import { getLocalSchemes } from '../utils/schemesStore';

export const ExploreSchemesPage = () => {
  const { t } = useLanguage();
  const location = useLocation();

  // Parse initial query params from URL
  const queryParams = new URLSearchParams(location.search);
  const initialSearch = queryParams.get('search') || '';
  const initialState = queryParams.get('state') || 'All';
  const initialCategory = queryParams.get('category') || 'All';

  const [schemes, setSchemes] = useState(SCHEMES_DATA);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [stateFilter, setStateFilter] = useState(initialState);
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [occupationFilter, setOccupationFilter] = useState('All');
  const [genderFilter, setGenderFilter] = useState('All');
  const [sortBy, setSortBy] = useState('verified');
  const [compareList, setCompareList] = useState([]);

  // Fetch schemes from backend API if available, else fallback to SCHEMES_DATA
  useEffect(() => {
    const fetchSchemes = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (searchTerm) params.append('search', searchTerm);
        if (stateFilter !== 'All') params.append('state', stateFilter);
        if (categoryFilter !== 'All') params.append('category', categoryFilter);
        if (occupationFilter !== 'All') params.append('occupation', occupationFilter);
        if (genderFilter !== 'All') params.append('gender', genderFilter);
        if (sortBy) params.append('sort', sortBy);

        const res = await fetch(`http://localhost:5000/api/schemes?${params.toString()}`);
        const data = await res.json();
        if (data.success && data.data) {
          setSchemes(data.data);
          setLoading(false);
          return;
        }
      } catch (err) {
        // Backend offline: run local filter
      }

      // Local client filtering fallback (uses any admin-saved updates if backend offline)
      let filtered = [...getLocalSchemes()];

      if (searchTerm) {
        const q = searchTerm.toLowerCase().trim();
        filtered = filtered.filter(s =>
          s.name.toLowerCase().includes(q) ||
          (s.nativeName && s.nativeName.toLowerCase().includes(q)) ||
          s.description.toLowerCase().includes(q) ||
          s.department.toLowerCase().includes(q) ||
          (s.tags && s.tags.some(t => t.toLowerCase().includes(q)))
        );
      }

      if (stateFilter !== 'All') {
        filtered = filtered.filter(s => s.state.toLowerCase() === stateFilter.toLowerCase());
      }

      if (categoryFilter !== 'All') {
        filtered = filtered.filter(s => s.category.toLowerCase() === categoryFilter.toLowerCase());
      }

      if (occupationFilter !== 'All') {
        filtered = filtered.filter(s =>
          s.eligibility?.occupations?.includes(occupationFilter.toLowerCase())
        );
      }

      if (genderFilter !== 'All') {
        filtered = filtered.filter(s =>
          s.eligibility?.gender === 'All' || s.eligibility?.gender?.toLowerCase() === genderFilter.toLowerCase()
        );
      }

      if (sortBy === 'name-asc') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortBy === 'name-desc') {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
      } else if (sortBy === 'verified') {
        filtered.sort((a, b) => new Date(b.lastVerifiedDate) - new Date(a.lastVerifiedDate));
      }

      setSchemes(filtered);
      setLoading(false);
    };

    fetchSchemes();
  }, [searchTerm, stateFilter, categoryFilter, occupationFilter, genderFilter, sortBy]);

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

  const handleClearFilters = () => {
    setSearchTerm('');
    setStateFilter('All');
    setCategoryFilter('All');
    setOccupationFilter('All');
    setGenderFilter('All');
    setSortBy('verified');
  };

  const hasActiveFilters =
    searchTerm !== '' ||
    stateFilter !== 'All' ||
    categoryFilter !== 'All' ||
    occupationFilter !== 'All' ||
    genderFilter !== 'All';

  return (
    <div style={{ paddingBottom: '60px' }}>
      <DisclaimerBanner />

      <div className="container" style={{ marginTop: '20px' }}>
        {/* Page Title */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
            {t('nav.explore')}
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
            Browse through {SCHEMES_DATA.length}+ verified government welfare initiatives across South India and Central Government.
          </p>
        </div>

        {/* Filter and Search Bar Container */}
        <div style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)', marginBottom: '28px' }}>
          {/* Top Search Input */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '280px', display: 'flex', alignItems: 'center', gap: '10px', background: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
              <Icon name="Search" size={18} color="#64748b" />
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.92rem' }}
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} style={{ color: '#94a3b8' }}>
                  <Icon name="X" size={16} />
                </button>
              )}
            </div>

            <div style={{ minWidth: '180px' }}>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="btn btn-outline"
                style={{ width: '100%', padding: '10px 14px', background: '#f8fafc', borderRadius: '8px', fontSize: '0.88rem', fontWeight: 600 }}
                aria-label="Sort Schemes"
              >
                <option value="verified">Recently Verified</option>
                <option value="name-asc">Scheme Name (A - Z)</option>
                <option value="name-desc">Scheme Name (Z - A)</option>
              </select>
            </div>
          </div>

          {/* Multi-Filters Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
            {/* State Filter */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase' }}>
                {t('labels.filterByState')}
              </label>
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.85rem' }}
              >
                <option value="All">{t('allStates')}</option>
                {ALL_INDIA_STATES.map(st => {
                  const val = st.id === 'central' ? 'Central' : st.name;
                  const count = SCHEMES_DATA.filter(s => s.state === val).length;
                  return (
                    <option key={st.id} value={val}>
                      {st.name} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase' }}>
                {t('labels.filterByCategory')}
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.85rem' }}
              >
                <option value="All">All Categories</option>
                <option value="Education">Education & Scholarships</option>
                <option value="Agriculture">Agriculture & Farmers</option>
                <option value="Healthcare">Healthcare & Insurance</option>
                <option value="Women Empowerment">Women Empowerment</option>
                <option value="Housing">Housing & Shelter</option>
                <option value="Employment">Employment & Skilling</option>
                <option value="Social Welfare">Social Welfare & Pensions</option>
              </select>
            </div>

            {/* Occupation Filter */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase' }}>
                {t('labels.filterByOccupation')}
              </label>
              <select
                value={occupationFilter}
                onChange={(e) => setOccupationFilter(e.target.value)}
                style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.85rem' }}
              >
                <option value="All">All Occupations</option>
                <option value="student">Student / Youth</option>
                <option value="farmer">Farmer / Agri-worker</option>
                <option value="unemployed">Unemployed / Jobseeker</option>
                <option value="employed">Salaried / Daily Wage</option>
                <option value="business">Business / Street Vendor</option>
                <option value="senior">Senior Citizen</option>
              </select>
            </div>

            {/* Gender Filter */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase' }}>
                Beneficiary Gender
              </label>
              <select
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
                style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.85rem' }}
              >
                <option value="All">All Genders</option>
                <option value="Female">Women Only</option>
                <option value="Male">Men Only</option>
              </select>
            </div>
          </div>

          {/* Active Filter Indicators & Reset */}
          {hasActiveFilters && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f1f5f9' }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Active Filters:</span>
                {stateFilter !== 'All' && <span className="badge-state">{stateFilter}</span>}
                {categoryFilter !== 'All' && <span className="badge-category">{categoryFilter}</span>}
                {occupationFilter !== 'All' && <span className="badge-category">Occupation: {occupationFilter}</span>}
                {genderFilter !== 'All' && <span className="badge-category">Gender: {genderFilter}</span>}
              </div>
              <button
                onClick={handleClearFilters}
                style={{ fontSize: '0.8rem', color: '#e11d48', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Icon name="Trash" size={13} />
                <span>{t('labels.clearAll')}</span>
              </button>
            </div>
          )}
        </div>

        {/* Results Header Count */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary-navy)' }}>
            Showing {schemes.length} Government Schemes
          </div>
          <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
            Data verified from Seva Sindhu, e-Sevai, Akshaya, Navasakam, MeeSeva & myScheme
          </div>
        </div>

        {/* Schemes Grid */}
        {schemes.length > 0 ? (
          <div className="schemes-grid">
            {schemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                isComparing={compareList.includes(scheme.id)}
                onToggleCompare={handleToggleCompare}
              />
            ))}
          </div>
        ) : (
          <div style={{ background: 'white', padding: '48px 24px', textAlign: 'center', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
            <Icon name="Search" size={48} color="#94a3b8" style={{ marginBottom: '16px' }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--primary-navy)', marginBottom: '8px' }}>
              No welfare schemes found matching your criteria.
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.95rem', maxWidth: '480px', margin: '0 auto 20px auto' }}>
              Try adjusting your state filter, widening the category, or clearing keywords to see available schemes.
            </p>
            <button onClick={handleClearFilters} className="btn btn-primary">
              <Icon name="Trash" size={16} />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Floating Compare Bar */}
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

export default ExploreSchemesPage;
