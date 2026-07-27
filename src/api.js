const API_BASE = 'http://localhost:5000/api';

export function getAuthToken() {
  return localStorage.getItem('cab_token');
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('cab_token', token);
  } else {
    localStorage.removeItem('cab_token');
  }
}

export async function fetchApi(endpoint, options = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers
    });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || 'API Request failed');
    }
    return data;
  } catch (err) {
    console.error(`API Error on ${endpoint}:`, err);
    throw err;
  }
}

// Helper Endpoints
export const api = {
  // Public
  getStats: () => fetchApi('/stats'),
  getHospitals: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchApi(`/hospitals?${query}`);
  },
  getHospitalById: (id) => fetchApi(`/hospitals/${id}`),
  bookScreening: (data) => fetchApi('/bookings', { method: 'POST', body: JSON.stringify(data) }),
  registerHospital: (data) => fetchApi('/hospitals/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (credentials) => fetchApi('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),

  // Admin
  getAdminHospitals: () => fetchApi('/admin/hospitals'),
  verifyHospital: (id, payload) => fetchApi(`/admin/hospitals/${id}/verify`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteHospital: (id) => fetchApi(`/admin/hospitals/${id}`, { method: 'DELETE' }),
  getAdminLeads: () => fetchApi('/admin/leads'),
  updateAdminLead: (id, payload) => fetchApi(`/admin/leads/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),

  // Hospital Dashboard
  getHospitalProfile: () => fetchApi('/hospital/profile'),
  updateHospitalProfile: (data) => fetchApi('/hospital/profile', { method: 'PUT', body: JSON.stringify(data) }),
  updateHospitalLead: (id, payload) => fetchApi(`/hospital/leads/${id}`, { method: 'PUT', body: JSON.stringify(payload) })
};
