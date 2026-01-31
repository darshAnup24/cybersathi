import Constants from 'expo-constants';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL || '';

export const API = {
  BASE_URL: `${BACKEND_URL}/api`,
  
  // Scam endpoints
  SCAMS: '/scams',
  SCAM_TYPES: '/scam-types',
  SCAM_BY_ID: (id: string) => `/scams/${id}`,
  SCAM_BY_CATEGORY: (category: string) => `/scams/category/${category}`,
  
  // Message analysis
  ANALYZE_MESSAGE: '/analyze-message',
  
  // Share content
  GENERATE_SHARE: '/generate-share',
  
  // Helplines
  HELPLINES: '/helplines',
  
  // Users
  USERS: '/users',
  USER_BY_DEVICE: (deviceId: string) => `/users/${deviceId}`,
};
