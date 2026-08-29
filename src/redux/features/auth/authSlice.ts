import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { UserProfile } from '../../../types/auth';
import type { RootState } from '../../store';

export interface AuthState {
  venue: Record<string, Record<string, unknown>>;
  supplier: Record<string, Record<string, unknown>>;
  role: 'venue' | 'supplier' | null;
  pricingTier: string | null;
  signupData: Record<string, unknown> | null;
  currentStepIndex: number;
  loginData: Record<string, string>;
  user: UserProfile | null;
  accessToken: string | null;
  token: string | null; // Alias for compatibility
  email: string | null;
  isAuthenticated: boolean;
}

const initialToken = typeof window !== 'undefined' ? localStorage.getItem('veneta_access_token') : null;

const initialState: AuthState = {
  venue: {},
  supplier: {},
  role: null,
  pricingTier: null,
  signupData: null,
  currentStepIndex: 0,
  loginData: {},
  user: null,
  accessToken: initialToken,
  token: initialToken,
  email: null,
  isAuthenticated: Boolean(initialToken),
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateVenueData: (state, action: PayloadAction<{ step: string; data: Record<string, unknown> }>) => {
      state.venue[action.payload.step] = { ...state.venue[action.payload.step], ...action.payload.data };
    },
    updateSupplierData: (state, action: PayloadAction<{ step: string; data: Record<string, unknown> }>) => {
      state.supplier[action.payload.step] = { ...state.supplier[action.payload.step], ...action.payload.data };
    },
    setRole: (state, action: PayloadAction<'venue' | 'supplier' | null>) => {
      state.role = action.payload;
      state.currentStepIndex = 0; // Reset step index when role changes
    },
    setPricingTier: (state, action: PayloadAction<string | null>) => {
      state.pricingTier = action.payload;
    },
    setSignupData: (state, action: PayloadAction<Record<string, unknown> | null>) => {
      state.signupData = action.payload;
    },
    setCurrentStepIndex: (state, action: PayloadAction<number>) => {
      state.currentStepIndex = action.payload;
    },
    setLoginData: (state, action: PayloadAction<Record<string, string>>) => {
      state.loginData = action.payload;
    },
    setCredentials: (
      state,
      action: PayloadAction<{ user: UserProfile; accessToken: string }>
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.token = action.payload.accessToken;
      state.isAuthenticated = true;
      state.role = action.payload.user.role === 'VENUE' ? 'venue' : 'supplier';
      if (typeof window !== 'undefined' && action.payload.accessToken) {
        localStorage.setItem('veneta_access_token', action.payload.accessToken);
      }
    },
    setUser: (state, action: PayloadAction<{ user: UserProfile | null; token?: string | null } | UserProfile | null>) => {
      if (action.payload && 'user' in action.payload) {
        state.user = action.payload.user;
        if (action.payload.token !== undefined) {
          state.accessToken = action.payload.token;
          state.token = action.payload.token;
        }
        state.isAuthenticated = Boolean(action.payload.user);
        if (action.payload.user?.role) {
          state.role = action.payload.user.role === 'VENUE' ? 'venue' : 'supplier';
        }
      } else {
        const user = action.payload as UserProfile | null;
        state.user = user;
        if (user) {
          state.isAuthenticated = true;
          state.role = user.role === 'VENUE' ? 'venue' : 'supplier';
        } else {
          state.isAuthenticated = false;
          state.accessToken = null;
          state.token = null;
          if (typeof window !== 'undefined') {
            localStorage.removeItem('veneta_access_token');
          }
        }
      }
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.token = null;
      state.email = null;
      state.role = null;
      state.isAuthenticated = false;
      state.venue = {};
      state.supplier = {};
      state.signupData = null;
      state.loginData = {};
      state.currentStepIndex = 0;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('veneta_access_token');
        localStorage.removeItem('veneta_user_role');
        localStorage.removeItem('persist:auth');
      }
    },
    logOut: (state) => {
      state.user = null;
      state.accessToken = null;
      state.token = null;
      state.email = null;
      state.role = null;
      state.isAuthenticated = false;
      state.venue = {};
      state.supplier = {};
      state.signupData = null;
      state.loginData = {};
      state.currentStepIndex = 0;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('veneta_access_token');
        localStorage.removeItem('veneta_user_role');
        localStorage.removeItem('persist:auth');
      }
    },
    resetAccountEmail: (state, action: PayloadAction<{ email: string } | string>) => {
      state.email = typeof action.payload === 'string' ? action.payload : action.payload.email;
    },
    removeAccountEmail: (state) => {
      state.email = null;
    },
    clearAuthData: (state) => {
      state.venue = {};
      state.supplier = {};
      state.signupData = null;
      state.loginData = {};
      state.currentStepIndex = 0;
    },
    clearLoginData: (state) => {
      state.loginData = {};
    },
  },
});

export const {
  updateVenueData,
  updateSupplierData,
  setRole,
  setPricingTier,
  setSignupData,
  setCurrentStepIndex,
  setLoginData,
  setCredentials,
  setUser,
  logout,
  logOut,
  resetAccountEmail,
  removeAccountEmail,
  clearLoginData,
  clearAuthData,
} = authSlice.actions;

// Selectors matching reference repository conventions
export const useCurrentToken = (state: RootState) => state.auth.accessToken || state.auth.token;
export const useCurrentUser = (state: RootState) => state.auth.user;
export const useGetEmail = (state: RootState) => state.auth.email;
export const selectCurrentUser = (state: RootState) => state.auth.user;
export const selectCurrentToken = (state: RootState) => state.auth.accessToken;

export default authSlice.reducer;
