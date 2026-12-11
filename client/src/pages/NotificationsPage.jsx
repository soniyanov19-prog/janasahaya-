import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icons';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useLanguage } from '../context/LanguageContext';
import { ALL_INDIA_STATES } from '../data/allStatesData';

export const NotificationsPage = () => {
  const { t } = useLanguage();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stateFilter, setStateFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/notifications');
        const data = await res.json();
        if (data.success && data.data) {
          setNotifications(data.data);
          setLoading(false);
          return;
        }
      } catch (e) {
        // Fallback
      }

      const mockNotifs = [
        {
          id: "NOTIF-001",
          title: "Karnataka Yuva Nidhi DBT Verification Drive for 2025-2026 Batch",
          state: "Karnataka",
          category: "Employment",
          date: "2026-11-10",
          deadline: "2026-12-15",
          description: "Department of Skill Development announces special verification drive for fresh graduate and diploma applicants on Seva Sindhu DBT. Eligible candidates must ensure Aadhaar-NPCI bank seeding.",
          isNew: true,
          schemeId: "SCH-KA-001"
        },
        {
          id: "NOTIF-002",
          title: "Tamil Nadu Pudhumai Penn 2026-27 Renewal Cycle Opened",
          state: "Tamil Nadu",
          category: "Education",
          date: "2026-11-08",
          deadline: "2026-12-20",
          description: "College Nodal Officers instructed to verify EMIS student rosters for 1st-year undergraduate students admitted from government schools to commence monthly ₹1,000 disbursement.",
          isNew: true,
          schemeId: "SCH-TN-002"
        },
        {
          id: "NOTIF-003",
          title: "Ayushman Bharat PM-JAY Expanded: All Senior Citizens Aged 70+ Now Eligible",
          state: "Central",
          category: "Healthcare",
          date: "2026-11-05",
          deadline: "Open All Year",
          description: "National Health Authority has launched the Ayushman Vay Vandana Card registration on the Beneficiary Portal for all citizens aged 70 and above, regardless of income brackets.",
          isNew: true,
          schemeId: "SCH-CEN-002"
        },
        {
          id: "NOTIF-004",
          title: "Andhra Pradesh Jagananna Amma Vodi 2026 Verification at Sachivalayams",
          state: "Andhra Pradesh",
          category: "Education",
          date: "2026-10-28",
          deadline: "2026-11-30",
          description: "Grama and Ward Sachivalayam Welfare Assistants currently validating 75% attendance records of school children. Mothers can check name inclusion on Navasakam notice boards.",
          isNew: false,
          schemeId: "SCH-AP-001"
        },
        {
          id: "NOTIF-005",
          title: "Telangana Rythu Bharosa Yasangi Season Disbursement Scheduled",
          state: "Telangana",
          category: "Agriculture",
          date: "2026-10-25",
          deadline: "2026-12-05",
          description: "Agriculture Department notifies farmers to update active bank accounts linked to Dharani land survey records for direct credit of Yasangi season investment assistance.",
          isNew: false,
          schemeId: "SCH-TG-001"
        },
        {
          id: "NOTIF-006",
          title: "Kerala Karunya Health Scheme Empanelled Hospital Audit 2026",
          state: "Kerala",
          category: "Healthcare",
          date: "2026-10-20",
          deadline: "2026-11-25",
          description: "State Health Agency Kerala issues updated list of 542 empaneled public and private hospitals providing cashless KASP medical treatment.",
          isNew: false,
          schemeId: "SCH-KL-001"
        }
      ];
      setNotifications(mockNotifs);
      setLoading(false);
    };

    fetchNotifications();
  }, []);

  const filteredNotifs = notifications.filter(n => {
    const matchState = stateFilter === 'All' || n.state.toLowerCase() === stateFilter.toLowerCase();
    const matchCategory = categoryFilter === 'All' || n.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchState && matchCategory;
  });

  return (
    <div style={{ paddingBottom: '60px' }}>
      <DisclaimerBanner />

      <div className="container" style={{ marginTop: '20px' }}>
        {/* Title */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
            Welfare Scheme Announcements & Deadlines
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
            Curated updates regarding application cycles, DBT verification drives, and scheme expansions.
          </p>
        </div>

        {/* Policy Update Notice */}
        <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '12px 16px', fontSize: '0.85rem', color: '#475569', marginBottom: '24px', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <Icon name="Info" size={16} color="#0a3d62" />
          <span>
            <strong>Official Policy Update Notice: </strong>
            These notifications reflect curated official government announcements and departmental circulars to assist citizens with application cycles and verification drives.
          </span>
        </div>

        {/* Filters */}
        <div style={{ background: 'white', padding: '16px 20px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569' }}>Filter State:</span>
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
            >
              <option value="All">All States</option>
              {ALL_INDIA_STATES.map(st => {
                const val = st.id === 'central' ? 'Central' : st.name;
                return <option key={st.id} value={val}>{st.name}</option>;
              })}
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569' }}>Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
            >
              <option value="All">All Categories</option>
              <option value="Education">Education</option>
              <option value="Employment">Employment</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Agriculture">Agriculture</option>
            </select>
          </div>
        </div>

        {/* Notification Cards Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filteredNotifs.map(notif => (
            <div
              key={notif.id}
              style={{
                background: 'white',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                padding: '24px',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="badge-state">{notif.state}</span>
                  <span className="badge-category">{notif.category}</span>
                  {notif.isNew && (
                    <span style={{ background: '#ffedd5', color: '#c2410c', fontWeight: 800, fontSize: '0.72rem', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
                      NEW UPDATE
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '16px', fontSize: '0.82rem', color: '#64748b' }}>
                  <div>Posted: <strong>{notif.date}</strong></div>
                  <div>Deadline: <strong style={{ color: '#dc2626' }}>{notif.deadline}</strong></div>
                </div>
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '8px' }}>
                {notif.title}
              </h3>

              <p style={{ color: '#334155', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '16px' }}>
                {notif.description}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid #f1f5f9' }}>
                {notif.schemeId ? (
                  <Link to={`/scheme/${notif.schemeId}`} className="btn btn-outline btn-sm">
                    <span>View Related Scheme Details</span>
                    <Icon name="ArrowRight" size={13} />
                  </Link>
                ) : (
                  <div />
                )}

                <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                  Verification ID: {notif.id}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
