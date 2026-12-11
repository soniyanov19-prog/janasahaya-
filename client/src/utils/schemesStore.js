import { SCHEMES_DATA } from '../data/schemesData';

export function getLocalSchemes() {
  try {
    const saved = localStorage.getItem('janasahay_admin_schemes');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {}
  return SCHEMES_DATA;
}

export async function fetchLiveSchemes() {
  try {
    const res = await fetch('http://localhost:5000/api/schemes');
    const data = await res.json();
    if (data.success && Array.isArray(data.data) && data.data.length > 0) {
      return data.data;
    }
  } catch (e) {}
  return getLocalSchemes();
}
