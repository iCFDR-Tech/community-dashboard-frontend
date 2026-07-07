import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const SERVER_BASE_URL = API_BASE_URL.replace('/api', '');

// Helper function to get full image URL
export const getImageUrl = (relativePath) => {
  if (!relativePath) return null;
  if (relativePath.startsWith('http')) return relativePath;
  return `${SERVER_BASE_URL}${relativePath}`;
};

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Important for cookies
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const message = error.response?.data?.message || 'An error occurred';
    return Promise.reject(new Error(message));
  }
);

// Auth API
export const authAPI = {
  signUp: (data) => api.post('/auth/signup', data),
  signIn: (data) => api.post('/auth/signin', data),
  signOut: () => api.post('/auth/signout'),
  getMe: () => api.get('/auth/me')
};

// Devotee API
export const devoteeAPI = {
  getProfile: () => api.get('/devotee/profile'),
  upsertProfile: (formData) => {
    return axios.post(`${API_BASE_URL}/devotee/profile`, formData, {
      withCredentials: true,
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }).then(res => res.data);
  },
  getDikshaGurus: () => api.get('/devotee/diksha-gurus'),
  getCenters: () => api.get('/devotee/centers')
};

// Mentor API
export const mentorAPI = {
  getMentees: () => api.get('/mentor/mentees'),
  getMenteeDetails: (id) => api.get(`/mentor/mentees/${id}`),
  updateMentee: (id, formData) => {
    return axios.put(`${API_BASE_URL}/mentor/mentees/${id}`, formData, {
      withCredentials: true,
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }).then(res => res.data);
  },
  updateMenteeBasics: (id, data) => api.put(`/mentor/mentees/${id}/basics`, data),
  addMentee: (data) => api.post('/mentor/mentees', data),
  getUnassignedDevotees: () => api.get('/mentor/unassigned-devotees'),
  assignDevoteeToSelf: (devoteeId) => api.put(`/mentor/assign-devotee/${devoteeId}`)
};

// Admin API
export const adminAPI = {
  // Dashboard stats
  getStats: () => api.get('/admin/stats'),
  
  // Mentor management
  getAllMentors: () => api.get('/admin/mentors'),
  getMentorMentees: (mentorId) => api.get(`/admin/mentors/${mentorId}/mentees`),
  
  // User management
  getAllUsers: (params) => api.get('/admin/users', { params }),
  getUserDetails: (userId) => api.get(`/admin/users/${userId}`),
  updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
  assignMentor: (devoteeId, mentorId) => api.put(`/admin/users/${devoteeId}/assign-mentor`, { mentorId }),
  
  // Unassigned devotees
  getUnassignedDevotees: () => api.get('/admin/unassigned-devotees')
};

// Contact API
export const contactAPI = {
  submitContact: (data) => api.post('/contact', data)
};

export default api;

