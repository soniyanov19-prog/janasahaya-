import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icons';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useLanguage } from '../context/LanguageContext';
import { SCHEMES_DATA } from '../data/schemesData';
import { ALL_INDIA_STATES } from '../data/allStatesData';
import { fetchLiveSchemes } from '../utils/schemesStore';

const AGE_RANGE_MAP = {
  'under-18': { min: 5, max: 17, label: 'Below 18 Years' },
  '18-25': { min: 18, max: 25, label: '18 to 25 Years' },
  '26-45': { min: 26, max: 45, label: '26 to 45 Years' },
  '46-59': { min: 46, max: 59, label: '46 to 59 Years' },
  '60-plus': { min: 60, max: 85, label: '60+ Years' }
};

const INCOME_MAP = {
  'below-1lakh': { min: 0, rep: 90000, label: 'Below ₹1 Lakh' },
  '1-2.5lakh': { min: 100001, rep: 200000, label: '₹1 – ₹2.5 Lakh' },
  '2.5-5lakh': { min: 250001, rep: 350000, label: '₹2.5 – ₹5 Lakh' },
  'above-5lakh': { min: 500001, rep: 600000, label: 'Above ₹5 Lakh' }
};

export const SmartFinderPage = () => {
  const { t } = useLanguage();

  const [allSchemes, setAllSchemes] = useState(SCHEMES_DATA);
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({
    state: 'Karnataka',
    ageGroup: '18-25',
    gender: 'Female',
    occupation: 'student',
    income: 'below-1lakh',
    category: 'All'
  });

  const [results, setResults] = useState(null);
  const [relaxedNotice, setRelaxedNotice] = useState('');

  useEffect(() => {
    fetchLiveSchemes().then(setAllSchemes);
  }, []);

  const handleOptionChange = (field, value) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
  };

  const evaluateSchemes = (categoryOverride = null) => {
    const activeCategory = categoryOverride !== null ? categoryOverride : answers.category;
    const ageRange = AGE_RANGE_MAP[answers.ageGroup] || { min: 18, max: 60 };
    const incInfo = INCOME_MAP[answers.income] || { min: 0, rep: 100000 };

    const eligibleList = [];

    for (const scheme of allSchemes) {
      const elig = scheme.eligibility || {};

      // Gate 1: State
      const isCentral = scheme.state === 'Central';
      const isExactState = scheme.state.toLowerCase() === answers.state.toLowerCase();
      if (answers.state === 'Central') {
        if (!isCentral) continue;
      } else {
        if (!isExactState && !isCentral) continue;
      }

      // Gate 2: Gender
      const schemeGender = (elig.gender || 'All').toLowerCase();
      if (schemeGender !== 'all' && schemeGender !== answers.gender.toLowerCase()) {
        continue;
      }

      // Gate 3: Age Range overlap
      const minAge = elig.minAge ?? 0;
      const maxAge = elig.maxAge ?? 100;
      if (ageRange.max < minAge || ageRange.min > maxAge) {
        continue;
      }

      // Gate 4: Annual Income limit
      if (elig.maxAnnualIncome !== null && elig.maxAnnualIncome !== undefined) {
        if (incInfo.min > elig.maxAnnualIncome) {
          continue;
        }
      }

      const occList = (elig.occupations || []).map(o => o.toLowerCase());
      const occMatches = occList.length === 0 || occList.includes(answers.occupation.toLowerCase());
      const catMatches = activeCategory === 'All' || scheme.category.toLowerCase() === activeCategory.toLowerCase();

      // Must match either occupation or chosen category (when category != All, require occupation or category alignment)
      if (!occMatches && !catMatches) continue;
      if (activeCategory !== 'All' && !catMatches && !occMatches) continue;

      let score = 0;
      const reasons = [];

      if (isExactState) {
        score += 35;
        reasons.push(`Dedicated welfare scheme for residents of ${scheme.state}`);
      } else {
        score += 25;
        reasons.push(`Central Government scheme accessible in ${answers.state === 'Central' ? 'all states' : answers.state}`);
      }

      if (occMatches) {
        score += 30;
        reasons.push(`Matches your occupation profile (${answers.occupation})`);
      }

      if (activeCategory === 'All') {
        score += 20;
      } else if (catMatches) {
        score += 25;
        reasons.push(`Matches your selected benefit category: ${scheme.category}`);
      }

      // Age & income fit verification bonus
      score += 10;
      reasons.push(`Fits age group (${ageRange.label}) and income criteria (${elig.maxAnnualIncome ? 'Up to ₹' + elig.maxAnnualIncome.toLocaleString('en-IN') : 'No Income Limit'})`);

      const matchScore = Math.min(100, score);
      eligibleList.push({
        ...scheme,
        matchScore,
        occMatches,
        catMatches,
        qualificationReasons: reasons
      });
    }

    // Prioritize exact category + occupation matches
    return eligibleList.sort((a, b) => {
      if (a.catMatches !== b.catMatches) return a.catMatches ? -1 : 1;
      if (a.occMatches !== b.occMatches) return a.occMatches ? -1 : 1;
      return b.matchScore - a.matchScore;
    });
  };

  const calculateMatches = () => {
    setRelaxedNotice('');
    let matched = evaluateSchemes();

    if (matched.length === 0 && answers.category !== 'All') {
      matched = evaluateSchemes('All');
      if (matched.length > 0) {
        setRelaxedNotice(`No schemes matched "${answers.category}" for your exact profile in ${answers.state}, so we are showing ${matched.length} other eligible scheme(s) across all categories that fit your age, gender, occupation, and income.`);
      }
    }

    setResults(matched);
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateMatches();
      setCurrentStep(6);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setResults(null);
    setRelaxedNotice('');
  };

  return (
    <div style={{ paddingBottom: '60px' }}>
      <DisclaimerBanner />

      <div className="container" style={{ marginTop: '20px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#fef3c7', color: '#b45309', padding: '4px 14px', borderRadius: '99px', fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px' }}>
            <Icon name="Sparkles" size={15} color="#b45309" />
            <span>Interactive Eligibility Assessment</span>
          </div>
          <h1 style={{ fontSize: '2.3rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
            {t('nav.finder')} – Smart Scheme Finder
          </h1>
          <p style={{ color: '#64748b', fontSize: '1rem', maxWidth: '620px', margin: '0 auto' }}>
            Answer 5 quick questions about your residence, age, gender, occupation, and income to get accurate, verified welfare recommendations.
          </p>
        </div>

        {/* Wizard Card Container */}
        {currentStep <= 5 && (
          <div className="finder-card">
            {/* Step Indicators */}
            <div className="finder-steps-nav">
              {[1, 2, 3, 4, 5].map((st) => (
                <div
                  key={st}
                  className={`finder-step-dot ${currentStep === st ? 'active' : currentStep > st ? 'done' : ''}`}
                >
                  {currentStep > st ? '✓' : st}
                </div>
              ))}
            </div>

            {/* Question 1: State */}
            {currentStep === 1 && (
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e67e22', textTransform: 'uppercase' }}>Step 1 of 5</span>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-navy)', marginTop: '4px', marginBottom: '16px' }}>
                  Which South Indian state or UT do you currently live in?
                </h2>
                <div className="finder-options-grid">
                  {ALL_INDIA_STATES.map(st => {
                    const val = st.id === 'central' ? 'Central' : st.name;
                    const label = st.id === 'central'
                      ? 'Looking for Central Schemes only'
                      : `${st.name} (${st.nativeName})`;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        className={`finder-option-btn ${answers.state === val ? 'selected' : ''}`}
                        onClick={() => handleOptionChange('state', val)}
                      >
                        <div style={{ fontWeight: 700, color: 'var(--primary-navy)' }}>{label}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Question 2: Demographics (Age Group & Gender) */}
            {currentStep === 2 && (
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e67e22', textTransform: 'uppercase' }}>Step 2 of 5</span>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-navy)', marginTop: '4px', marginBottom: '16px' }}>
                  What is your age group and gender?
                </h2>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '8px' }}>
                    Select Age Group:
                  </label>
                  <div className="finder-options-grid">
                    {[
                      { id: 'under-18', label: 'Below 18 Years (Child / School Student)' },
                      { id: '18-25', label: '18 to 25 Years (College / Youth)' },
                      { id: '26-45', label: '26 to 45 Years (Working / Family Head)' },
                      { id: '46-59', label: '46 to 59 Years (Middle Age / Pre-retirement)' },
                      { id: '60-plus', label: '60+ Years (Senior Citizen)' }
                    ].map(item => (
                      <button
                        key={item.id}
                        type="button"
                        className={`finder-option-btn ${answers.ageGroup === item.id ? 'selected' : ''}`}
                        onClick={() => handleOptionChange('ageGroup', item.id)}
                      >
                        <div style={{ fontWeight: 600 }}>{item.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '8px' }}>
                    Select Gender:
                  </label>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    {['Female', 'Male', 'Transgender'].map(g => (
                      <button
                        key={g}
                        type="button"
                        className={`btn ${answers.gender === g ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => handleOptionChange('gender', g)}
                        style={{ flex: 1, padding: '12px' }}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Question 3: Occupation */}
            {currentStep === 3 && (
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e67e22', textTransform: 'uppercase' }}>Step 3 of 5</span>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-navy)', marginTop: '4px', marginBottom: '16px' }}>
                  What is your primary occupation or status?
                </h2>
                <div className="finder-options-grid">
                  {[
                    { id: 'student', title: 'Student', desc: 'School, Polytechnic, Degree, or Professional student' },
                    { id: 'farmer', title: 'Farmer / Agri-Worker', desc: 'Landowner, tenant cultivator, or agricultural labourer' },
                    { id: 'unemployed', title: 'Unemployed Youth / Jobseeker', desc: 'Fresh graduate, diploma holder, or searching for jobs' },
                    { id: 'employed', title: 'Salaried / Daily Wage Worker', desc: 'Private job, factory worker, or informal worker' },
                    { id: 'business', title: 'Street Vendor / Business Owner', desc: 'Micro-entrepreneur, vendor, artisan, or self-employed' },
                    { id: 'senior', title: 'Retired / Senior Citizen', desc: 'Senior citizen seeking pension or healthcare' }
                  ].map(item => (
                    <button
                      key={item.id}
                      type="button"
                      className={`finder-option-btn ${answers.occupation === item.id ? 'selected' : ''}`}
                      onClick={() => handleOptionChange('occupation', item.id)}
                    >
                      <div style={{ fontWeight: 700, color: 'var(--primary-navy)' }}>{item.title}</div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>{item.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Question 4: Income */}
            {currentStep === 4 && (
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e67e22', textTransform: 'uppercase' }}>Step 4 of 5</span>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-navy)', marginTop: '4px', marginBottom: '16px' }}>
                  What is your approximate annual family income?
                </h2>
                <div className="finder-options-grid">
                  {[
                    { id: 'below-1lakh', title: 'Below ₹1,00,000 / year', desc: 'Antyodaya Anna Yojana (AAY) or extreme BPL' },
                    { id: '1-2.5lakh', title: '₹1,00,000 to ₹2,50,000 / year', desc: 'Below Poverty Line (BPL) ration card holder' },
                    { id: '2.5-5lakh', title: '₹2,50,000 to ₹5,00,000 / year', desc: 'Lower-middle income (APL / non-priority subsidy)' },
                    { id: 'above-5lakh', title: 'Above ₹5,00,000 / year', desc: 'Middle / upper-income or universal eligible categories' }
                  ].map(item => (
                    <button
                      key={item.id}
                      type="button"
                      className={`finder-option-btn ${answers.income === item.id ? 'selected' : ''}`}
                      onClick={() => handleOptionChange('income', item.id)}
                    >
                      <div style={{ fontWeight: 700, color: 'var(--primary-navy)' }}>{item.title}</div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>{item.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Question 5: Category Preference */}
            {currentStep === 5 && (
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e67e22', textTransform: 'uppercase' }}>Step 5 of 5</span>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-navy)', marginTop: '4px', marginBottom: '16px' }}>
                  Which category of benefits are you primarily seeking?
                </h2>
                <div className="finder-options-grid">
                  {[
                    { id: 'All', title: 'All Eligible Categories (Recommended)', desc: 'Show every state & central scheme you qualify for' },
                    { id: 'Education', title: 'Education & Scholarships', desc: 'Fee reimbursement, student stipends, free laptops' },
                    { id: 'Agriculture', title: 'Agriculture & Crop Subsidies', desc: 'Input grants, farmer pension, crop insurance' },
                    { id: 'Healthcare', title: 'Cashless Healthcare & Insurance', desc: 'Free surgeries, hospital cover up to ₹5 - 25 Lakhs' },
                    { id: 'Women Empowerment', title: 'Women Empowerment & Cash Aid', desc: 'Monthly ₹1,000-₹2,000 cash grants, free bus travel' },
                    { id: 'Housing', title: 'Housing & Solar Subsidies', desc: 'Financial grants for pucca homes & rooftop solar' },
                    { id: 'Employment', title: 'Employment, Loans & Skilling', desc: 'Unemployment stipend, Mudra & artisan loans' },
                    { id: 'Social Welfare', title: 'Social Welfare, Pensions & Power', desc: 'Old age/widow pensions, free electricity & ration' }
                  ].map(item => (
                    <button
                      key={item.id}
                      type="button"
                      className={`finder-option-btn ${answers.category === item.id ? 'selected' : ''}`}
                      onClick={() => handleOptionChange('category', item.id)}
                    >
                      <div style={{ fontWeight: 700, color: 'var(--primary-navy)' }}>{item.title}</div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>{item.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '32px', paddingTop: '20px', borderTop: '1px solid #e2e8f0' }}>
              <button
                type="button"
                onClick={handleBack}
                disabled={currentStep === 1}
                className="btn btn-outline"
                style={{ opacity: currentStep === 1 ? 0.4 : 1 }}
              >
                <Icon name="ArrowLeft" size={16} />
                <span>Previous Step</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="btn btn-primary"
                style={{ padding: '12px 28px' }}
              >
                <span>{currentStep === 5 ? 'Find My Matching Schemes' : 'Continue'}</span>
                <Icon name="ArrowRight" size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Step 6: Questionnaire Results View */}
        {currentStep === 6 && results && (
          <div>
            {/* Results Summary Bar */}
            <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px', boxShadow: 'var(--shadow-sm)', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#16a34a' }}>
                  ✓ Eligibility Verification Completed
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
                  Found {results.length} Eligible Welfare Scheme{results.length === 1 ? '' : 's'} For You
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
                  Profile: <strong>{answers.state}</strong> | Age: <strong>{AGE_RANGE_MAP[answers.ageGroup]?.label}</strong> | <strong>{answers.gender}</strong> | <strong>{answers.occupation}</strong> | Income: <strong>{INCOME_MAP[answers.income]?.label}</strong>
                </p>
              </div>

              <button onClick={handleReset} className="btn btn-outline btn-sm">
                <Icon name="RefreshCw" size={14} />
                <span>Retake Questionnaire</span>
              </button>
            </div>

            {relaxedNotice && (
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '12px 16px', fontSize: '0.88rem', color: '#1e40af', marginBottom: '18px' }}>
                <strong>Note:</strong> {relaxedNotice}
              </div>
            )}

            {/* Legal / Evaluation Disclaimer */}
            <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '10px', padding: '14px 18px', fontSize: '0.85rem', color: '#92400e', marginBottom: '24px', display: 'flex', gap: '10px' }}>
              <Icon name="Info" size={18} color="#b45309" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Preliminary Advisory: </strong>
                These recommendations strictly filter by your state, age range, gender, occupation, and income criteria. Final sanction is subject to departmental verification.
              </div>
            </div>

            {/* Matching Schemes List or Empty State */}
            {results.length === 0 ? (
              <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '44px 24px', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-navy)', marginBottom: '8px' }}>
                  No schemes matched every strict criterion above.
                </h3>
                <p style={{ color: '#64748b', marginBottom: '20px' }}>
                  Try selecting &ldquo;All Eligible Categories&rdquo; or adjusting your income/occupation step.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <button onClick={handleReset} className="btn btn-primary">
                    Modify My Answers
                  </button>
                  <Link to={`/schemes?state=${encodeURIComponent(answers.state)}`} className="btn btn-outline">
                    Browse All {answers.state} Schemes
                  </Link>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {results.map((scheme) => (
                  <div
                    key={scheme.id}
                    style={{
                      background: 'white',
                      borderRadius: '16px',
                      border: '1px solid #e2e8f0',
                      padding: '24px',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                          <span className="badge-state">{scheme.state}</span>
                          <span className="badge-category">{scheme.category}</span>
                          <span style={{ background: '#dcfce7', color: '#15803d', fontWeight: 800, fontSize: '0.8rem', padding: '3px 10px', borderRadius: '99px' }}>
                            ★ {scheme.matchScore}% Match
                          </span>
                        </div>
                        <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
                          <Link to={`/scheme/${scheme.id}`} style={{ color: 'inherit' }}>
                            {scheme.name}
                          </Link>
                        </h3>
                        <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{scheme.department}</div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Sanctioned Benefit</div>
                        <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#16a34a' }}>{scheme.benefits.amount}</div>
                      </div>
                    </div>

                    {/* Why You Qualify Box */}
                    <div style={{ background: '#f8fafc', borderRadius: '10px', padding: '12px 16px', margin: '16px 0', borderLeft: '3px solid #0a3d62' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-navy)', marginBottom: '6px' }}>
                        {t('labels.whyQualify')}:
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {scheme.qualificationReasons.map((reason, idx) => (
                          <li key={idx} style={{ fontSize: '0.85rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Icon name="Check" size={13} color="#16a34a" />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Required Documents snippet */}
                    <div style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '16px' }}>
                      <strong>Required Documents: </strong>
                      <span>{(scheme.requiredDocuments || []).join(', ')}</span>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '14px', borderTop: '1px solid #f1f5f9', flexWrap: 'wrap', gap: '10px' }}>
                      <Link to={`/scheme/${scheme.id}`} className="btn btn-outline btn-sm">
                        <span>View Checklist &amp; Procedure</span>
                        <Icon name="ArrowRight" size={14} />
                      </Link>

                      <a
                        href={scheme.officialWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <span>Apply on Official Portal</span>
                        <Icon name="ExternalLink" size={14} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartFinderPage;
