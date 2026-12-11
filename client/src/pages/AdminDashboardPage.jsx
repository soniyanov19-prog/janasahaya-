import React, { useState, useEffect } from 'react';
import Icon from '../components/Icons';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useAuth } from '../context/AuthContext';
import { SCHEMES_DATA } from '../data/schemesData';
import { ALL_INDIA_STATES } from '../data/allStatesData';

const ALL_STATE_NAMES = ALL_INDIA_STATES.map(s =>
  s.id === 'central' ? 'Central' : s.name
);

const STATE_PREFIX_MAP = {
  'Karnataka': 'KA', 'Kerala': 'KL', 'Tamil Nadu': 'TN', 'Andhra Pradesh': 'AP',
  'Telangana': 'TG', 'Puducherry': 'PY', 'Central': 'CEN'
};

const OCCUPATION_OPTIONS = ['student', 'farmer', 'unemployed', 'employed', 'business', 'senior'];

const DEFAULT_FORM = {
  name: '',
  nativeName: '',
  state: 'Karnataka',
  department: '',
  category: 'Education',
  benefitsAmount: '',
  benefitType: 'Direct Cash Transfer',
  benefitDetails: '',
  description: '',
  targetGroup: '',
  minAge: 18,
  maxAge: 65,
  gender: 'All',
  caste: 'All',
  maxAnnualIncome: '',
  occupations: ['student', 'farmer', 'unemployed', 'employed'],
  officialWebsite: '',
  requiredDocs: 'Aadhaar Card, Ration Card, Bank Passbook',
  criteria: 'Permanent resident of the state',
  applicationProcedure: 'Visit designated official departmental portal; Complete online application & Aadhaar e-KYC; Submit documents for verification',
  tags: ''
};

export const AdminDashboardPage = () => {
  const { isAdmin, demoLogin } = useAuth();

  const [schemes, setSchemes] = useState(SCHEMES_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [stateFilter, setStateFilter] = useState('All');
  const [activeTab, setActiveTab] = useState('schemes'); // 'schemes' | 'notifications'
  const [statusBanner, setStatusBanner] = useState('');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingScheme, setEditingScheme] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Form State
  const [formData, setFormData] = useState(DEFAULT_FORM);

  const [notifications, setNotifications] = useState([]);
  const [newNotif, setNewNotif] = useState({
    title: '',
    state: 'Karnataka',
    category: 'Employment',
    deadline: '',
    description: ''
  });

  const showStatus = (msg) => {
    setStatusBanner(msg);
    setTimeout(() => setStatusBanner(''), 4000);
  };

  // Fetch schemes from backend (merge with any localStorage admin overrides if offline)
  const fetchSchemes = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/schemes');
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setSchemes(data.data);
        return;
      }
    } catch (e) {
      // Backend offline fallback
    }
    try {
      const saved = localStorage.getItem('janasahay_admin_schemes');
      if (saved) {
        setSchemes(JSON.parse(saved));
      }
    } catch (e) {}
  };

  const fetchNotifs = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/notifications');
      const data = await res.json();
      if (data.success && data.data) {
        setNotifications(data.data);
      }
    } catch (e) {}
  };

  useEffect(() => {
    fetchSchemes();
    fetchNotifs();
  }, []);

  const persistLocal = (updatedList) => {
    try {
      localStorage.setItem('janasahay_admin_schemes', JSON.stringify(updatedList));
    } catch (e) {}
  };

  const toggleOccupation = (occ) => {
    setFormData(prev => {
      const exists = prev.occupations.includes(occ);
      return {
        ...prev,
        occupations: exists
          ? prev.occupations.filter(o => o !== occ)
          : [...prev.occupations, occ]
      };
    });
  };

  const handleSaveScheme = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.department || !formData.description || !formData.officialWebsite) {
      alert('Please fill out all required fields (Name, Department, Description, Official Website).');
      return;
    }

    const benefitDetailsArr = formData.benefitDetails
      ? formData.benefitDetails.split(';').map(d => d.trim()).filter(Boolean)
      : [formData.benefitsAmount || 'Direct financial transfer according to norms.'];

    const procedureArr = formData.applicationProcedure
      ? formData.applicationProcedure.split(';').map(p => p.trim()).filter(Boolean)
      : ['Visit designated official departmental portal', 'Complete online application & verification'];

    const tagsArr = formData.tags
      ? formData.tags.split(',').map(t => t.trim().toLowerCase()).filter(Boolean)
      : [formData.state.toLowerCase(), formData.category.toLowerCase(), 'welfare'];

    const payload = {
      name: formData.name,
      nativeName: formData.nativeName || formData.name,
      state: formData.state,
      department: formData.department,
      category: formData.category,
      description: formData.description,
      targetGroup: formData.targetGroup || `Citizens of ${formData.state}`,
      benefits: {
        amount: formData.benefitsAmount || 'Financial Support',
        type: formData.benefitType || 'Direct Cash Transfer',
        details: benefitDetailsArr
      },
      requiredDocuments: formData.requiredDocs.split(',').map(d => d.trim()).filter(Boolean),
      eligibility: {
        minAge: Number(formData.minAge) || 0,
        maxAge: Number(formData.maxAge) || 100,
        occupations: formData.occupations.length > 0 ? formData.occupations : ['employed', 'unemployed'],
        gender: formData.gender || 'All',
        caste: formData.caste || 'All',
        maxAnnualIncome: formData.maxAnnualIncome ? Number(formData.maxAnnualIncome) : null,
        criteriaList: formData.criteria.split(';').map(c => c.trim()).filter(Boolean)
      },
      applicationProcedure: procedureArr,
      officialWebsite: formData.officialWebsite,
      tags: tagsArr
    };

    if (editingScheme) {
      let updatedRecord = { ...editingScheme, ...payload, lastVerifiedDate: new Date().toISOString().split('T')[0] };
      let savedToServer = false;
      try {
        const res = await fetch(`http://localhost:5000/api/schemes/${editingScheme.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (data.success && data.data) {
          updatedRecord = data.data;
          savedToServer = true;
        }
      } catch (err) {}

      const updatedList = schemes.map(s => s.id === editingScheme.id ? updatedRecord : s);
      setSchemes(updatedList);
      persistLocal(updatedList);
      setEditingScheme(null);
      showStatus(`Updated "${updatedRecord.name}"${savedToServer ? ' (saved to server)' : ' (saved locally)'}.`);
    } else {
      const prefix = STATE_PREFIX_MAP[formData.state] || formData.state.substring(0, 2).toUpperCase();
      const newId = `SCH-${prefix}-${String(Date.now()).slice(-4)}`;
      let newObj = {
        id: newId,
        ...payload,
        lastVerifiedDate: new Date().toISOString().split('T')[0],
        status: 'Active'
      };
      let savedToServer = false;

      try {
        const res = await fetch('http://localhost:5000/api/schemes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (data.success && data.data) {
          newObj = data.data;
          savedToServer = true;
        }
      } catch (err) {}

      const updatedList = [newObj, ...schemes];
      setSchemes(updatedList);
      persistLocal(updatedList);
      showStatus(`Added "${newObj.name}" (${newObj.state})${savedToServer ? ' to server database' : ' to local database'}.`);
    }

    setShowAddModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData(DEFAULT_FORM);
  };

  const handleEditClick = (scheme) => {
    setEditingScheme(scheme);
    setFormData({
      name: scheme.name || '',
      nativeName: scheme.nativeName || '',
      state: scheme.state || 'Karnataka',
      department: scheme.department || '',
      category: scheme.category || 'Education',
      benefitsAmount: scheme.benefits?.amount || '',
      benefitType: scheme.benefits?.type || 'Direct Cash Transfer',
      benefitDetails: (scheme.benefits?.details || []).join('; '),
      description: scheme.description || '',
      targetGroup: scheme.targetGroup || '',
      minAge: scheme.eligibility?.minAge ?? 18,
      maxAge: scheme.eligibility?.maxAge ?? 65,
      gender: scheme.eligibility?.gender || 'All',
      caste: scheme.eligibility?.caste || 'All',
      maxAnnualIncome: scheme.eligibility?.maxAnnualIncome ?? '',
      occupations: scheme.eligibility?.occupations || ['student', 'farmer', 'unemployed', 'employed'],
      officialWebsite: scheme.officialWebsite || '',
      requiredDocs: (scheme.requiredDocuments || []).join(', '),
      criteria: (scheme.eligibility?.criteriaList || []).join('; '),
      applicationProcedure: (scheme.applicationProcedure || []).join('; '),
      tags: (scheme.tags || []).join(', ')
    });
    setShowAddModal(true);
  };

  const handleDeleteScheme = async (schemeId) => {
    try {
      await fetch(`http://localhost:5000/api/schemes/${schemeId}`, { method: 'DELETE' });
    } catch (e) {}

    const updatedList = schemes.filter(s => s.id !== schemeId);
    setSchemes(updatedList);
    persistLocal(updatedList);
    setDeleteConfirmId(null);
    showStatus(`Deleted scheme ${schemeId}.`);
  };

  const handleAddNotification = async (e) => {
    e.preventDefault();
    if (!newNotif.title || !newNotif.description) {
      alert('Notification title and description are required.');
      return;
    }

    const payload = {
      ...newNotif,
      date: new Date().toISOString().split('T')[0],
      isNew: true
    };

    try {
      await fetch('http://localhost:5000/api/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (e) {}

    const newObj = {
      id: `NOTIF-${Date.now().toString().slice(-4)}`,
      ...payload
    };
    setNotifications([newObj, ...notifications]);
    setNewNotif({
      title: '',
      state: 'Karnataka',
      category: 'Employment',
      deadline: '',
      description: ''
    });
    showStatus(`Published notification "${newObj.title}".`);
  };

  const filteredSchemes = schemes.filter(s => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = stateFilter === 'All' || s.state === stateFilter;
    return matchesSearch && matchesState;
  });

  // Dynamic state counts across ALL states
  const stateCounts = {};
  schemes.forEach(s => {
    stateCounts[s.state] = (stateCounts[s.state] || 0) + 1;
  });
  const totalStatesCovered = Object.keys(stateCounts).length;

  return (
    <div style={{ paddingBottom: '60px' }}>
      <DisclaimerBanner />

      <div className="container" style={{ marginTop: '20px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{ background: '#0a3d62', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800 }}>
                ADMIN CONTROL
              </span>
              <span style={{ fontSize: '0.85rem', color: '#64748b' }}>South India &amp; Central Welfare Database Administration</span>
            </div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
              JanaSahay Administrator Dashboard
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {!isAdmin && (
              <button onClick={() => demoLogin('admin')} className="btn btn-outline btn-sm">
                <Icon name="Lock" size={14} />
                <span>Simulate Admin Mode</span>
              </button>
            )}
            <button
              onClick={() => {
                resetForm();
                setEditingScheme(null);
                setShowAddModal(true);
              }}
              className="btn btn-primary"
            >
              <Icon name="Plus" size={16} />
              <span>Add New Scheme</span>
            </button>
          </div>
        </div>

        {statusBanner && (
          <div style={{ background: '#ecfdf5', border: '1px solid #6ee7b7', color: '#065f46', padding: '12px 16px', borderRadius: '10px', marginBottom: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Icon name="CheckCircle2" size={18} color="#059669" />
            <span>{statusBanner}</span>
          </div>
        )}

        {/* Dynamic Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginBottom: '28px' }}>
          <div style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-navy)' }}>{schemes.length}</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>TOTAL SCHEMES</div>
          </div>
          <div style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0284c7' }}>{totalStatesCovered}</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>STATES &amp; CENTRAL</div>
          </div>
          <div style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#16a34a' }}>{stateCounts['Central'] || 0}</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>CENTRAL SCHEMES</div>
          </div>
          <div style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#e67e22' }}>{schemes.length - (stateCounts['Central'] || 0)}</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>STATE SCHEMES</div>
          </div>
          <div style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#8e44ad' }}>{notifications.length}</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>ANNOUNCEMENTS</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('schemes')}
            className={`btn ${activeTab === 'schemes' ? 'btn-primary' : 'btn-outline'}`}
          >
            <span>Manage Schemes Database ({schemes.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`btn ${activeTab === 'notifications' ? 'btn-primary' : 'btn-outline'}`}
          >
            <span>Manage Announcements ({notifications.length})</span>
          </button>
        </div>

        {/* Tab 1: Schemes Management Table */}
        {activeTab === 'schemes' && (
          <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)', padding: '20px', overflowX: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '240px', flex: 1, maxWidth: '380px', background: '#f8fafc', padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                  <Icon name="Search" size={16} color="#64748b" />
                  <input
                    type="text"
                    placeholder="Search by scheme name, state, or department..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.85rem' }}
                  />
                </div>
                <select
                  value={stateFilter}
                  onChange={(e) => setStateFilter(e.target.value)}
                  style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontSize: '0.85rem' }}
                >
                  <option value="All">All States ({schemes.length})</option>
                  {ALL_STATE_NAMES.map(st => (
                    <option key={st} value={st}>
                      {st} ({stateCounts[st] || 0})
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
                Showing {filteredSchemes.length} of {schemes.length} records
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                  <th style={{ padding: '12px 14px' }}>Scheme ID</th>
                  <th style={{ padding: '12px 14px' }}>Scheme Name</th>
                  <th style={{ padding: '12px 14px' }}>State</th>
                  <th style={{ padding: '12px 14px' }}>Category</th>
                  <th style={{ padding: '12px 14px' }}>Benefits</th>
                  <th style={{ padding: '12px 14px' }}>Last Verified</th>
                  <th style={{ padding: '12px 14px', textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSchemes.map((s) => (
                  <tr key={s.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '12px 14px', fontFamily: 'monospace', fontWeight: 700, color: '#0a3d62' }}>
                      {s.id}
                    </td>
                    <td style={{ padding: '12px 14px', fontWeight: 600 }}>
                      <div>{s.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{s.department}</div>
                    </td>
                    <td style={{ padding: '12px 14px' }}>
                      <span className="badge-state">{s.state}</span>
                    </td>
                    <td style={{ padding: '12px 14px' }}>
                      <span className="badge-category">{s.category}</span>
                    </td>
                    <td style={{ padding: '12px 14px', color: '#16a34a', fontWeight: 700 }}>
                      {s.benefits?.amount}
                    </td>
                    <td style={{ padding: '12px 14px', color: '#64748b', fontSize: '0.8rem' }}>
                      {s.lastVerifiedDate}
                    </td>
                    <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button
                          onClick={() => handleEditClick(s)}
                          className="btn btn-outline btn-sm"
                          style={{ padding: '4px 8px' }}
                          title="Edit Scheme Details"
                        >
                          <Icon name="Edit" size={14} />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(s.id)}
                          className="btn btn-outline btn-sm"
                          style={{ padding: '4px 8px', color: '#dc2626' }}
                          title="Delete Scheme"
                        >
                          <Icon name="Trash" size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Manage Announcements */}
        {activeTab === 'notifications' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {/* Create Announcement Form */}
            <div style={{ background: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '16px' }}>
                Publish New Notification
              </h3>
              <form onSubmit={handleAddNotification}>
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Karnataka Yuva Nidhi 2026 Verification Drive"
                    value={newNotif.title}
                    onChange={(e) => setNewNotif({ ...newNotif, title: e.target.value })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>State</label>
                    <select
                      value={newNotif.state}
                      onChange={(e) => setNewNotif({ ...newNotif, state: e.target.value })}
                      style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    >
                      {ALL_STATE_NAMES.map(st => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>Category</label>
                    <select
                      value={newNotif.category}
                      onChange={(e) => setNewNotif({ ...newNotif, category: e.target.value })}
                      style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    >
                      <option value="Education">Education</option>
                      <option value="Employment">Employment</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Agriculture">Agriculture</option>
                      <option value="Women Empowerment">Women Empowerment</option>
                      <option value="Housing">Housing</option>
                      <option value="Social Welfare">Social Welfare</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>Deadline / Closing Date</label>
                  <input
                    type="text"
                    placeholder="e.g. 2026-12-15 or Open All Year"
                    value={newNotif.deadline}
                    onChange={(e) => setNewNotif({ ...newNotif, deadline: e.target.value })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                  />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>Description</label>
                  <textarea
                    rows="3"
                    placeholder="Notification content regarding verification or opening of applications..."
                    value={newNotif.description}
                    onChange={(e) => setNewNotif({ ...newNotif, description: e.target.value })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Publish Notification
                </button>
              </form>
            </div>

            {/* List Existing Announcements */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {notifications.map(n => (
                <div key={n.id} style={{ background: 'white', padding: '16px 20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <span className="badge-state">{n.state}</span>
                      <span className="badge-category">{n.category}</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{n.date}</span>
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary-navy)' }}>{n.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: '#475569', margin: '6px 0' }}>{n.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Scheme Modal (Expanded Full-Schema Form) */}
      {showAddModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '20px' }}>
          <div style={{ background: 'white', borderRadius: '16px', maxWidth: '760px', width: '100%', maxHeight: '92vh', overflowY: 'auto', padding: '28px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
                {editingScheme ? `Edit Scheme: ${editingScheme.name}` : 'Add New Welfare Scheme (South India & Central)'}
              </h3>
              <button onClick={() => setShowAddModal(false)} style={{ color: '#64748b' }}>
                <Icon name="X" size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveScheme}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Scheme English Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Karnataka Yuva Nidhi"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Regional Native Title</label>
                  <input
                    type="text"
                    value={formData.nativeName}
                    onChange={(e) => setFormData({ ...formData, nativeName: e.target.value })}
                    placeholder="e.g. मुख्यमंत्री लाड़ली बहना योजना"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>State / UT / Central *</label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    {ALL_STATE_NAMES.map(st => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="Education">Education</option>
                    <option value="Agriculture">Agriculture</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Women Empowerment">Women Empowerment</option>
                    <option value="Housing">Housing</option>
                    <option value="Employment">Employment</option>
                    <option value="Social Welfare">Social Welfare</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Department *</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    placeholder="e.g. Dept of Women & Child Development"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Target Group</label>
                  <input
                    type="text"
                    value={formData.targetGroup}
                    onChange={(e) => setFormData({ ...formData, targetGroup: e.target.value })}
                    placeholder="e.g. Women aged 21-60 in low-income households"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Benefit Amount *</label>
                  <input
                    type="text"
                    value={formData.benefitsAmount}
                    onChange={(e) => setFormData({ ...formData, benefitsAmount: e.target.value })}
                    placeholder="e.g. ₹1,500 / month"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Benefit Type</label>
                  <select
                    value={formData.benefitType}
                    onChange={(e) => setFormData({ ...formData, benefitType: e.target.value })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="Direct Cash Transfer">Direct Cash Transfer</option>
                    <option value="Health Insurance">Health Insurance</option>
                    <option value="Scholarship / Fee Waiver">Scholarship / Fee Waiver</option>
                    <option value="Subsidy / Loan">Subsidy / Loan</option>
                    <option value="Housing Grant">Housing Grant</option>
                    <option value="Pension">Pension</option>
                    <option value="Skill Training">Skill Training</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Benefit Details (semicolon separated)</label>
                <input
                  type="text"
                  value={formData.benefitDetails}
                  onChange={(e) => setFormData({ ...formData, benefitDetails: e.target.value })}
                  placeholder="Monthly DBT into Aadhaar-linked bank account; Free accidental cover"
                  style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Min Age</label>
                  <input
                    type="number"
                    value={formData.minAge}
                    onChange={(e) => setFormData({ ...formData, minAge: e.target.value })}
                    style={{ width: '100%', padding: '7px 8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Max Age</label>
                  <input
                    type="number"
                    value={formData.maxAge}
                    onChange={(e) => setFormData({ ...formData, maxAge: e.target.value })}
                    style={{ width: '100%', padding: '7px 8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    style={{ width: '100%', padding: '7px 8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="All">All</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Max Income (₹)</label>
                  <input
                    type="number"
                    value={formData.maxAnnualIncome}
                    onChange={(e) => setFormData({ ...formData, maxAnnualIncome: e.target.value })}
                    placeholder="No limit"
                    style={{ width: '100%', padding: '7px 8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>Eligible Occupations</label>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {OCCUPATION_OPTIONS.map(occ => (
                    <label key={occ} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.82rem', background: '#f8fafc', padding: '4px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={formData.occupations.includes(occ)}
                        onChange={() => toggleOccupation(occ)}
                      />
                      <span style={{ textTransform: 'capitalize' }}>{occ}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Official Website URL *</label>
                <input
                  type="url"
                  value={formData.officialWebsite}
                  onChange={(e) => setFormData({ ...formData, officialWebsite: e.target.value })}
                  placeholder="https://www.india.gov.in"
                  style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  required
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Description *</label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Detailed summary of scheme benefits and objectives..."
                  style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  required
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Required Documents (comma separated)</label>
                <input
                  type="text"
                  value={formData.requiredDocs}
                  onChange={(e) => setFormData({ ...formData, requiredDocs: e.target.value })}
                  placeholder="Aadhaar Card, Domicile Certificate, Bank Passbook"
                  style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Eligibility Rules (semicolon separated)</label>
                <input
                  type="text"
                  value={formData.criteria}
                  onChange={(e) => setFormData({ ...formData, criteria: e.target.value })}
                  placeholder="Must be domicile resident; Family income below ₹2.5 lakh"
                  style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Application Procedure Steps (semicolon separated)</label>
                <textarea
                  rows="2"
                  value={formData.applicationProcedure}
                  onChange={(e) => setFormData({ ...formData, applicationProcedure: e.target.value })}
                  placeholder="Visit portal; Register with Aadhaar; Upload documents; Submit"
                  style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Search Tags (comma separated)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="women, cash transfer, monthly, dbt"
                  style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-outline">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingScheme ? 'Update Scheme' : 'Add Scheme to Database'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 220, padding: '20px' }}>
          <div style={{ background: 'white', borderRadius: '16px', maxWidth: '440px', width: '100%', padding: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#dc2626', marginBottom: '8px' }}>
              Confirm Record Deletion
            </h3>
            <p style={{ color: '#475569', fontSize: '0.9rem', marginBottom: '20px' }}>
              Are you sure you want to permanently delete scheme <strong>{deleteConfirmId}</strong> from the database? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setDeleteConfirmId(null)} className="btn btn-outline btn-sm">
                Cancel
              </button>
              <button onClick={() => handleDeleteScheme(deleteConfirmId)} className="btn btn-sm" style={{ background: '#dc2626', color: 'white' }}>
                Yes, Delete Scheme
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
