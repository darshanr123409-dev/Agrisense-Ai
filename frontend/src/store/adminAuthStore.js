import { create } from 'zustand';

const storedAdminToken = localStorage.getItem('adminToken');
if (storedAdminToken?.startsWith('admin-fallback-token-')) {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminUser');
}

const safeJsonParse = (key, fallback) => {
  try {
    const val = localStorage.getItem(key);
    if (!val || val === 'undefined' || val === 'null') return fallback;
    return JSON.parse(val);
  } catch (e) {
    console.warn(`[AgriSense Admin] Failed to parse localStorage key "${key}":`, e);
    return fallback;
  }
};

export const useAdminAuthStore = create((set) => ({
  adminToken: storedAdminToken?.startsWith('admin-fallback-token-') ? null : storedAdminToken || null,
  adminUser: safeJsonParse('adminUser', null),
  isAdminAuthenticated: !!storedAdminToken && !storedAdminToken.startsWith('admin-fallback-token-'),
  activeAdminTab: 'overview', // 'overview', 'vegetables', 'users', 'scans', 'logins'

  setAdminAuth: (token, adminUser) => {
    localStorage.setItem('adminToken', token);
    localStorage.setItem('adminUser', JSON.stringify(adminUser));
    set({
      adminToken: token,
      adminUser,
      isAdminAuthenticated: true
    });
  },

  adminLogout: () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    set({
      adminToken: null,
      adminUser: null,
      isAdminAuthenticated: false
    });
  },

  setActiveAdminTab: (tab) => {
    set({ activeAdminTab: tab });
  }
}));
