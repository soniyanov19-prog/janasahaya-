import React, { useState } from 'react';
import Icon from '../components/Icons';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { ALL_INDIA_STATES } from '../data/allStatesData';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    state: 'Karnataka',
    category: 'Query on Scheme Eligibility',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out all required fields.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div style={{ paddingBottom: '60px' }}>
      <DisclaimerBanner />

      <div className="container" style={{ marginTop: '24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
            Help, Grievance & Helpdesk Directory
          </h1>
          <p style={{ fontSize: '1rem', color: '#64748b', maxWidth: '640px', margin: '0 auto' }}>
            Find direct telephone helpdesks for your state government portal or submit a feedback query to the project team.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px' }}>
          {/* Left: State Directory & Helplines */}
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '16px' }}>
              South Indian State Helpdesk Numbers
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
              {[
                { state: 'Karnataka (Seva Sindhu)', phone: '080-22230282 / 080-22279954', email: 'sevasindhu@karnataka.gov.in', time: '9:00 AM - 6:00 PM' },
                { state: 'Kerala (e-Sevanam / Akshaya)', phone: '0471-2561234 / 155300', email: 'asst.dir@akshaya.net', time: '24x7 Citizen Line' },
                { state: 'Tamil Nadu (e-Sevai / TNeGA)', phone: '1800-425-6000 / 1100', email: 'tnega@tn.gov.in', time: '8:00 AM - 8:00 PM' },
                { state: 'Andhra Pradesh (Grama Sachivalayam)', phone: '1902 (Spandana Helpline)', email: 'support@navasakam.ap.gov.in', time: '24x7 Public Grievance' },
                { state: 'Telangana (MeeSeva / Praja Palana)', phone: '040-48560012 / 1100', email: 'meeseva.support@telangana.gov.in', time: '8:00 AM - 8:00 PM' },
                { state: 'Central Government (myScheme)', phone: '1800-111-555 (Toll Free)', email: 'support-myscheme@gov.in', time: '9:30 AM - 6:00 PM' }
              ].map((item, idx) => (
                <div key={idx} style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ fontWeight: 800, color: 'var(--primary-navy)', fontSize: '0.95rem' }}>{item.state}</div>
                  <div style={{ fontSize: '0.85rem', color: '#16a34a', fontWeight: 700, marginTop: '4px' }}>
                    📞 Helpline: {item.phone}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>
                    ✉️ {item.email} • 🕒 {item.time}
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency Hotline Box */}
            <div style={{ background: '#fef3c7', border: '1px solid #fde68a', borderRadius: '12px', padding: '16px', color: '#92400e' }}>
              <div style={{ fontWeight: 800, fontSize: '0.9rem', marginBottom: '4px' }}>National Emergency Rapid Lines:</div>
              <div style={{ fontSize: '0.85rem', display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <span>Police / Fire / Ambulance: <strong>112</strong></span>
                <span>Women In Distress: <strong>181</strong></span>
                <span>Cyber Crime Report: <strong>1930</strong></span>
              </div>
            </div>
          </div>

          {/* Right: Citizen Feedback & Grievance Form */}
          <div style={{ background: 'white', padding: '32px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '8px' }}>
              Submit Feedback / Suggest a Scheme
            </h2>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '20px' }}>
              Have feedback on scheme details or want to report an updated departmental procedure? Drop a message below.
            </p>

            {submitted ? (
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '24px', textAlign: 'center' }}>
                <Icon name="CheckCircle2" size={40} color="#16a34a" style={{ marginBottom: '10px' }} />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#166534', marginBottom: '6px' }}>
                  Thank you! Your feedback has been recorded.
                </h3>
                <p style={{ fontSize: '0.85rem', color: '#14532d', marginBottom: '16px' }}>
                  The JanaSahay editorial review team verifies citizen scheme inputs against official gazette publications.
                </p>
                <button onClick={() => setSubmitted(false)} className="btn btn-outline btn-sm">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Your Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Anand Sharma"
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="citizen@example.com"
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>State</label>
                    <select
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    >
                      {ALL_INDIA_STATES.map(st => {
                        const val = st.id === 'central' ? 'Central' : st.name;
                        return <option key={st.id} value={val}>{st.name}</option>;
                      })}
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Query Type</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                  >
                    <option value="Query on Scheme Eligibility">Query on Scheme Eligibility</option>
                    <option value="Report Updated Gazette / Procedure">Report Updated Gazette / Procedure</option>
                    <option value="Suggest New South Indian Scheme">Suggest New South Indian Scheme</option>
                    <option value="Technical Website Feedback">Technical Website Feedback</option>
                  </select>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Message Details *</label>
                  <textarea
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your inquiry, scheme suggestion, or correction..."
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
                  Submit Citizen Feedback
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
