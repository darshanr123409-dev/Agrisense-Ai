import { create } from 'zustand';

const storedToken = localStorage.getItem('token');
if (storedToken?.startsWith('token-')) {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

const safeJsonParse = (key, fallback) => {
  try {
    const val = localStorage.getItem(key);
    if (!val || val === 'undefined' || val === 'null') return fallback;
    return JSON.parse(val);
  } catch (e) {
    console.warn(`[AgriSense] Failed to parse localStorage key "${key}", falling back:`, e);
    return fallback;
  }
};

export const useAuthStore = create((set, get) => ({
  token: storedToken?.startsWith('token-') ? null : storedToken || null,
  user: safeJsonParse('user', null),
  isAuthenticated: (!!storedToken && !storedToken.startsWith('token-')) || localStorage.getItem('guestMode') === 'true',
  isGuest: localStorage.getItem('guestMode') === 'true',
  language: localStorage.getItem('language') || 'en',
  cart: safeJsonParse('agrisense_cart', []),
  isCartOpen: false,

  setAuth: (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.removeItem('guestMode');
    set({ token, user, isAuthenticated: true, isGuest: false });
  },

  setGuestMode: () => {
    localStorage.setItem('guestMode', 'true');
    const guestUser = {
      id: 'guest-farmer',
      name: 'Farmer Guest',
      email: 'farmer@agrisense.ai',
      farmName: 'Green Valley Farm',
      phone: '+91 98765 43210'
    };
    localStorage.setItem('user', JSON.stringify(guestUser));
    set({ token: 'guest-token', user: guestUser, isAuthenticated: true, isGuest: true });
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('guestMode');
    set({ token: null, user: null, isAuthenticated: false, isGuest: false });
  },

  setLanguage: (language) => {
    localStorage.setItem('language', language);
    set({ language });
  },

  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
    set({ user });
  },

  toggleCart: (open) => {
    set((state) => ({ isCartOpen: open !== undefined ? open : !state.isCartOpen }));
  },

  addToCart: (product, qty = 1) => {
    const { cart } = get();
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    let newCart;
    if (existingIndex > -1) {
      newCart = cart.map((item, idx) =>
        idx === existingIndex ? { ...item, quantity: item.quantity + qty } : item
      );
    } else {
      newCart = [...cart, { product, quantity: qty }];
    }
    localStorage.setItem('agrisense_cart', JSON.stringify(newCart));
    set({ cart: newCart, isCartOpen: true });
  },

  addBundleToCart: (bundle) => {
    const { cart } = get();
    let newCart = [...cart];
    bundle.items.forEach((product) => {
      const existingIndex = newCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: newCart[existingIndex].quantity + 1
        };
      } else {
        newCart.push({ product, quantity: 1 });
      }
    });
    localStorage.setItem('agrisense_cart', JSON.stringify(newCart));
    set({ cart: newCart, isCartOpen: true });
  },

  removeFromCart: (productId) => {
    const { cart } = get();
    const newCart = cart.filter((item) => item.product.id !== productId);
    localStorage.setItem('agrisense_cart', JSON.stringify(newCart));
    set({ cart: newCart });
  },

  updateQuantity: (productId, delta) => {
    const { cart } = get();
    const newCart = cart
      .map((item) => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter(Boolean);
    localStorage.setItem('agrisense_cart', JSON.stringify(newCart));
    set({ cart: newCart });
  },

  clearCart: () => {
    localStorage.removeItem('agrisense_cart');
    set({ cart: [] });
  }
}));
