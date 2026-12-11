import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { ALL_INDIA_STATES } from '../data/allStatesData';

export const SchemeCard = ({ scheme, isComparing, onToggleCompare }) => {
  const { t } = useLanguage();
  const { savedSchemes, toggleSaveScheme } = useAuth();

  const isSaved = savedSchemes.includes(scheme.id);

  const getStateColor = (state) => {
    const found = ALL_INDIA_STATES.find(
      st => st.name.toLowerCase() === state.toLowerCase() || (state === 'Central' && st.id === 'central')
    );
    return found ? found.color : '#0a3d62';
  };

  return (
    <div className="scheme-card">
      {/* Top Badges */}
      <div className="scheme-card-badges">
        <span
          className="badge-state"
          style={{
            backgroundColor: `${getStateColor(scheme.state)}15`,
            color: getStateColor(scheme.state)
          }}
        >
          {scheme.state}
        </span>
        <span className="badge-category">{scheme.category}</span>
        <span className="badge-verified" title={`Verified with official sources on ${scheme.lastVerifiedDate}`}>
          <Icon name="CheckCircle2" size={13} />
          <span>Verified</span>
        </span>
      </div>

      {/* Scheme Title & Department */}
      <h3 className="scheme-card-title">
        <Link to={`/scheme/${scheme.id}`} style={{ color: 'inherit' }}>
          {scheme.name}
        </Link>
      </h3>
      {scheme.nativeName && scheme.nativeName !== scheme.name && (
        <div className="scheme-card-native">{scheme.nativeName}</div>
      )}
      <div className="scheme-card-dept">
        <Icon name="Landmark" size={14} color="#64748b" />
        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {scheme.department}
        </span>
      </div>

      {/* Benefits Highlight Box */}
      <div className="scheme-benefits-box">
        <div className="benefit-title-tiny">{t('labels.benefits')}</div>
        <div className="benefit-amount-text">{scheme.benefits.amount}</div>
      </div>

      {/* Short Description */}
      <p className="scheme-card-desc">
        {scheme.description.length > 140
          ? `${scheme.description.substring(0, 140)}...`
          : scheme.description}
      </p>

      {/* Action Footer */}
      <div className="scheme-card-actions">
        <Link to={`/scheme/${scheme.id}`} className="btn btn-outline btn-sm">
          <span>{t('labels.viewDetails')}</span>
          <Icon name="ArrowRight" size={14} />
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Compare Toggle */}
          {onToggleCompare && (
            <button
              onClick={() => onToggleCompare(scheme.id)}
              className={`btn btn-sm ${isComparing ? 'btn-saffron' : 'btn-outline'}`}
              title={isComparing ? 'Remove from comparison' : 'Add to compare'}
              style={{ padding: '6px 10px' }}
            >
              <Icon name="Scale" size={14} />
              <span>{isComparing ? 'Compared' : 'Compare'}</span>
            </button>
          )}

          {/* Bookmark / Save */}
          <button
            onClick={() => toggleSaveScheme(scheme.id)}
            className="btn btn-outline btn-sm"
            style={{
              padding: '6px 10px',
              color: isSaved ? '#e11d48' : '#64748b',
              borderColor: isSaved ? '#fecdd3' : 'var(--border-light)',
              background: isSaved ? '#fff1f2' : 'transparent'
            }}
            title={isSaved ? 'Saved in profile' : 'Save to my profile'}
          >
            <Icon name="Heart" size={15} color={isSaved ? '#e11d48' : '#64748b'} fill={isSaved ? '#e11d48' : 'none'} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SchemeCard;
