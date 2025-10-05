// JWT Authentication Service - Updated to work with backend tokens
const JWT_SECRET = 'hospice-connect-admin-secret-key-2024';

// Simple JWT implementation for client-side verification
export const generateToken = (payload) => {
  const header = {
    alg: 'HS256',
    typ: 'JWT'
  };
  
  const encodedHeader = btoa(JSON.stringify(header));
  const encodedPayload = btoa(JSON.stringify(payload));
  
  // Simple signature (in production, use proper crypto)
  const signature = btoa(`${encodedHeader}.${encodedPayload}.${JWT_SECRET}`);
  
  return `${encodedHeader}.${encodedPayload}.${signature}`;
};

export const verifyToken = (token) => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const [header, payload, signature] = parts;
    const decodedPayload = JSON.parse(atob(payload));
    
    // Check if token is expired
    if (decodedPayload.exp && Date.now() > decodedPayload.exp * 1000) {
      return null;
    }
    
    return decodedPayload;
  } catch (error) {
    return null;
  }
};

// Verify backend JWT token (without signature verification for client-side)
export const verifyBackendToken = (token) => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const [header, payload, signature] = parts;
    const decodedPayload = JSON.parse(atob(payload));
    
    // Check if token is expired
    if (decodedPayload.exp && Date.now() > decodedPayload.exp * 1000) {
      return null;
    }
    
    return decodedPayload;
  } catch (error) {
    return null;
  }
};

// This function is no longer used since we're using backend authentication
export const authenticateAdmin = async (email, password) => {
  // This function is deprecated - use backend API instead
  return { success: false, message: 'Use backend API for authentication' };
};

export const getStoredToken = () => {
  return localStorage.getItem('hospice_admin_token');
};

export const setStoredToken = (token) => {
  localStorage.setItem('hospice_admin_token', token);
};

export const removeStoredToken = () => {
  localStorage.removeItem('hospice_admin_token');
};

export const isAuthenticated = () => {
  const token = getStoredToken();
  if (!token) return false;
  
  // Try backend token verification first, fallback to client-side verification
  const payload = verifyBackendToken(token) || verifyToken(token);
  return payload !== null;
};

export const getCurrentUser = () => {
  const token = getStoredToken();
  if (!token) return null;
  
  // Try backend token verification first, fallback to client-side verification
  return verifyBackendToken(token) || verifyToken(token);
};
